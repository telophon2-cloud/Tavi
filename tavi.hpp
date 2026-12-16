#pragma once
#define NOMINMAX
#define _WIN32_WINNT 0x0a00
#include <windows.h>
#include <shellapi.h>
#include <shlobj.h>
#include <shlwapi.h>
#include <string>
#include <algorithm>
#include <vector>
#include <cwctype>
using std::wstring;
using std::string;
#include "native.inc"
enum class Kind {Unknown,HTML,Image,Photo,Video};
inline Kind kindOf(wstring path){
    static const struct {const wchar_t* ext; Kind kind;} formats[]={
#include "formats.inc"
    };
    auto dot=path.rfind(L'.');
    if(dot==wstring::npos)return Kind::Unknown;
    auto ext=path.substr(dot);
    for(auto& c:ext)c=std::towlower(c);
    for(const auto& f:formats)if(ext==f.ext)return f.kind;
    return Kind::Unknown;
}
extern wstring appDir;
inline int errorBox(const wstring& message){
    MessageBoxW(nullptr,message.c_str(),L"Tavi",MB_OK|MB_ICONWARNING);
    return 1;
}
inline string utf8(const wstring& w){
    int n=WideCharToMultiByte(CP_UTF8,WC_ERR_INVALID_CHARS,w.c_str(),(int)w.size(),nullptr,0,nullptr,nullptr);
    string s(n,0);if(n)WideCharToMultiByte(CP_UTF8,0,w.c_str(),(int)w.size(),s.data(),n,nullptr,nullptr);
    return s;
}
int mediaWindow(const wstring& path,bool video);
