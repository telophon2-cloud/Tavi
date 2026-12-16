#include "tavi.hpp"
wstring appDir;
static bool fileExists(const wstring& p){
    DWORD attr=GetFileAttributesW(p.c_str());return attr!=INVALID_FILE_ATTRIBUTES&&!(attr&FILE_ATTRIBUTE_DIRECTORY);
}
static wstring fileURL(const wstring& path){
    const wchar_t* hex=L"0123456789ABCDEF";
    auto bytes=utf8(path);
    wstring out=path.rfind(L"\\\\",0)==0?L"file:":L"file:///";
    for(unsigned char c:bytes){
        if(c=='\\')out+=L'/';
        else if((c>='0'&&c<='9')||(c>='a'&&c<='z')||(c>='A'&&c<='Z')||c==':'||c=='-'||c=='_'||c=='.'||c=='~'||c=='/')out+=c;
        else {out+=L'%';out+=hex[c>>4];out+=hex[c&15];}
    }
    return out;
}
static bool web(const wstring& u){
    if(u.find_first_of(L"\r\n\t\"\\")!=wstring::npos)return false;
    size_t off=!_wcsnicmp(u.c_str(),L"https://",8)?8:!_wcsnicmp(u.c_str(),L"http://",7)?7:0;
    return off&&u.size()>off&&u.find_first_of(L"/ #?",off)!=off;
}
static int browse(wstring url){
    PWSTR local=nullptr;
    if(FAILED(SHGetKnownFolderPath(FOLDERID_LocalAppData,0,nullptr,&local)))return errorBox(Intl::profile());
    wstring profile=wstring(local)+L"\\Tavi\\Tavi3";CoTaskMemFree(local);
    int status=SHCreateDirectoryExW(nullptr,profile.c_str(),nullptr);
    if(status!=ERROR_SUCCESS&&status!=ERROR_ALREADY_EXISTS&&status!=ERROR_FILE_EXISTS)return errorBox(Intl::profile());
    auto engine=appDir+L"\\Gecko\\TaviEngine.exe";
    auto app=appDir+L"\\Gecko\\browser\\application.ini";
    if(!fileExists(engine)||!fileExists(app)||!fileExists(appDir+L"\\Gecko\\xul.dll"))
        return errorBox(Intl::install());
    if(url.empty())url=L"about:blank";
    wstring cmd=L"\""+engine+L"\" -app \""+app+L"\" -profile \""+profile+L"\" -url \""+url+L"\"";
    STARTUPINFOW si{};si.cb=sizeof(si);PROCESS_INFORMATION pi{};
    if(!CreateProcessW(engine.c_str(),cmd.data(),nullptr,nullptr,FALSE,0,nullptr,(appDir+L"\\Gecko").c_str(),&si,&pi))
        return errorBox(wstring(Intl::gecko())+L" "+std::to_wstring(GetLastError()));
    CloseHandle(pi.hThread);CloseHandle(pi.hProcess);
    return 0;
}
static int run(int argc,wchar_t** argv){
    SetDefaultDllDirectories(LOAD_LIBRARY_SEARCH_SYSTEM32|LOAD_LIBRARY_SEARCH_APPLICATION_DIR|LOAD_LIBRARY_SEARCH_USER_DIRS);
    wchar_t exe[32768];DWORD n=GetModuleFileNameW(nullptr,exe,32768);
    if(!n||n>=32768)return 1;
    appDir=wstring(exe,n);appDir.resize(appDir.find_last_of(L'\\'));
    Intl::init();
    if(argc==1)return browse(L"");
    for(int i=1;i<argc;++i){
        wstring s=argv[i];
        if(s==L"--defaults"&&argc==2){
            auto code=(INT_PTR)ShellExecuteW(nullptr,L"open",L"ms-settings:defaultapps?registeredAppMachine=Tavi",nullptr,nullptr,SW_SHOW);
            if(code<=32)ShellExecuteW(nullptr,L"open",L"ms-settings:defaultapps",nullptr,nullptr,SW_SHOW);
            return 0;
        }
        if(web(s)){if(browse(s))return 1;continue;}
        if(s.rfind(L"file://",0)==0){
            DWORD len=32768;wchar_t file[32768];
            if(FAILED(PathCreateFromUrlW(s.c_str(),file,&len,0)))return errorBox(Intl::file());
            s=file;
        }
        wchar_t full[32768];
        if(s.empty()||s[0]==L'-'||s.find_first_of(L"\"\r\n")!=wstring::npos||s.find(L"://")!=wstring::npos)
            return errorBox(Intl::file());
        n=GetFullPathNameW(s.c_str(),32768,full,nullptr);
        if(!n||n>=32768||!fileExists(full))return errorBox(Intl::file());
        auto k=kindOf(full);
        if(k==Kind::Video||k==Kind::Photo){if(browse(fileURL(full)))return 1;}
        else if(k==Kind::HTML||k==Kind::Image){if(browse(fileURL(full)))return 1;}
        else return errorBox(Intl::unsupported());
    }
    return 0;
}
int WINAPI wWinMain(HINSTANCE,HINSTANCE,LPWSTR,int){
    SetProcessDpiAwarenessContext(DPI_AWARENESS_CONTEXT_PER_MONITOR_AWARE_V2);
    CoInitializeEx(nullptr,COINIT_APARTMENTTHREADED);
    int argc=0;auto args=CommandLineToArgvW(GetCommandLineW(),&argc);
    int result=args?run(argc,args):1;
    if(args)LocalFree(args);
    CoUninitialize();return result;
}
