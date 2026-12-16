import os,json
from pathlib import Path
src=Path(__file__).resolve().parent
app=src.parent/'app'
inst=src/'installer'
formats=json.loads((src/'formats.json').read_text())
def ns(filename,lines):
    (inst/filename).write_text('\n'.join(lines)+'\n',encoding='utf-8-sig')
def registration():
    extensions=[e for group in formats.values() for e in group]
    assert len(set(extensions))==len(extensions)
    header=''.join('    {L".%s", Kind::%s},\n'%(e,kind) for kind,exts in formats.items() for e in exts)
    (src/'formats.inc').write_text(header)
    reg=[];un=[]
    cap=r'Software\Clients\StartMenuInternet\Tavi\Capabilities'
    browser=cap.rsplit('\\',1)[0]
    cls=r'Software\Classes'
    exe=r'$INSTDIR\Tavi.exe'
    icon=exe+',0'
    quoted=r'$\"'+exe+r'$\"'
    openCmd=quoted+r' $\"%1$\"'
    def add(key,name,value):
        reg.append(f'WriteRegStr HKLM "{key}" "{name}" "{value}"')
    def delkey(key):
        un.append(f'DeleteRegKey HKLM "{key}"')
    def delvalue(key,val):
        un.append(f'DeleteRegValue HKLM "{key}" "{val}"')
    add(browser,'','Tavi')
    add(browser+r'\DefaultIcon','',icon)
    add(browser+r'\shell\open\command','',quoted)
    add(cap,'ApplicationName','Tavi')
    add(cap,'ApplicationDescription','Браузер Tavi на Gecko для веб-страниц, фотографий и видео')
    add(cap,'ApplicationIcon',icon)
    add(cap+r'\StartMenu','StartMenuInternet','Tavi')
    delkey(browser)
    add(r'Software\RegisteredApplications','Tavi',cap)
    delvalue(r'Software\RegisteredApplications','Tavi')
    appKey=cls+r'\Applications\Tavi.exe'
    add(appKey,'FriendlyAppName','Tavi')
    add(appKey+r'\DefaultIcon','',icon)
    add(appKey+r'\shell\open\command','',openCmd)
    delkey(appKey)
    for k,n in [('URL','Веб-ссылка'),('HTML','Веб-страница'),('Image','Изображение'),('Photo','Фотография'),('Video','Видео')]:
        prog='Tavi.'+k
        key=cls+'\\'+prog
        add(key,'',n+' — Tavi')
        add(key,'FriendlyTypeName',n+' — Tavi')
        add(key+r'\Application','ApplicationName','Tavi')
        add(key+r'\Application','ApplicationIcon',icon)
        add(key+r'\DefaultIcon','',icon)
        add(key+r'\shell\open\command','',openCmd)
        delkey(key)
        if k=='URL':
            add(key,'URL Protocol','')
            for protocol in ['http','https']:add(cap+r'\URLAssociations',protocol,prog)
        else:
            for ext in formats[k]:
                add(cap+r'\FileAssociations','.'+ext,prog)
                add(appKey+r'\SupportedTypes','.'+ext,'')
                key2=cls+'\\.'+ext+r'\OpenWithProgids'
                add(key2,prog,'')
                delvalue(key2,prog)
    for typ,kind in [('text/html','HTML'),('application/xhtml+xml','HTML'),('image/jpeg','Image'),('image/png','Image'),('video/mp4','Video'),('video/webm','Video')]:
        add(cap+r'\MIMEAssociations',typ,'Tavi.'+kind)
    for lines in (reg,un):lines.append("System::Call 'shell32::SHChangeNotify(i 0x08000000,i 0,p 0,p 0)'")
    ns('register.nsh',reg);ns('unregister.nsh',un)
    print('Extensions:',len(extensions))
def payload():
    files=sorted(p for p in app.rglob('*') if p.is_file())
    for name in ['Tavi.exe','Gecko/TaviEngine.exe','Gecko/xul.dll']:
        assert (app/name).is_file()
    size=sum(p.stat().st_size for p in files)
    lines=['!define SIZEKIB '+str(size//1024+1600)]
    delete=[];last=None
    for p in files:
        dest=str(p.relative_to(app)).replace('/','\\')
        part=dest.rpartition('\\')[0]
        if part!=last:
            lines.append('SetOutPath "$INSTDIR'+(('\\'+part) if part else '')+'"')
            last=part
        assert '$' not in dest and '"' not in dest
        lines.append('File "'+str(p)+'"')
        delete.append('Delete "$INSTDIR\\'+dest+'"')
    for p in sorted((p for p in app.rglob('*') if p.is_dir()),reverse=True):
        delete.append('RMDir "$INSTDIR\\'+str(p.relative_to(app)).replace('/','\\')+'"')
    ns('install.nsh',lines);ns('remove.nsh',delete)
    print('Files:',len(files),'Bytes:',size)
if __name__=='__main__':
    import sys
    registration()
    if 'payload' in sys.argv:payload()
