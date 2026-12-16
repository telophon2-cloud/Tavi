#pragma once
namespace Intl {
inline unsigned language=0;
inline void init(){
    PWSTR folder=nullptr;
    if(FAILED(SHGetKnownFolderPath(FOLDERID_LocalAppData,0,nullptr,&folder)))return;
    auto file=wstring(folder)+L"\\Tavi\\Tavi3\\language.txt";
    CoTaskMemFree(folder);
    HANDLE f=CreateFileW(file.c_str(),GENERIC_READ,FILE_SHARE_READ|FILE_SHARE_WRITE|FILE_SHARE_DELETE,nullptr,OPEN_EXISTING,FILE_ATTRIBUTE_NORMAL,nullptr);
    if(f==INVALID_HANDLE_VALUE)return;
    char buf[8]={}; DWORD n=0;
    bool ok=ReadFile(f,buf,sizeof(buf),&n,nullptr);CloseHandle(f);
    if(!ok)return;
    const char* codes[]={"en","ru","es","de","fr","pt-BR","it","tr","zh-CN","ja"};
    for(unsigned i=0;i<10;i++)if(string(buf,n)==codes[i]){language=i;break;}
}
inline const wchar_t* profile(){static const wchar_t* const words[]={L"Cannot open the Tavi profile.",L"Не удалось открыть профиль Tavi.",L"No se puede abrir el perfil de Tavi.",L"Tavi-Profil lässt sich nicht öffnen.",L"Impossible d’ouvrir le profil Tavi.",L"Não foi possível abrir o perfil do Tavi.",L"Impossibile aprire il profilo Tavi.",L"Tavi profili açılamadı.",L"无法打开 Tavi 配置文件。",L"Tavi のプロファイルを開けません。"};return words[language];}
inline const wchar_t* install(){static const wchar_t* const words[]={L"Missing components. Reinstall Tavi.",L"Отсутствуют компоненты. Переустановите Tavi.",L"Faltan componentes. Reinstala Tavi.",L"Komponenten fehlen. Tavi neu installieren.",L"Composants manquants. Réinstallez Tavi.",L"Faltam componentes. Reinstale o Tavi.",L"Componenti mancanti. Reinstalla Tavi.",L"Bileşenler eksik. Tavi’yi yeniden yükleyin.",L"缺少组件。请重新安装 Tavi。",L"コンポーネントがありません。Tavi を再インストールしてください。"};return words[language];}
inline const wchar_t* gecko(){static const wchar_t* const words[]={L"Cannot start Gecko. Windows error",L"Не удалось запустить Gecko. Код Windows",L"No se puede iniciar Gecko. Error de Windows",L"Gecko kann nicht starten. Windows-Fehler",L"Impossible de lancer Gecko. Erreur Windows",L"Falha ao iniciar o Gecko. Erro do Windows",L"Impossibile avviare Gecko. Errore Windows",L"Gecko başlatılamadı. Windows hatası",L"无法启动 Gecko。Windows 错误",L"Gecko を起動できません。Windows エラー"};return words[language];}
inline const wchar_t* file(){static const wchar_t* const words[]={L"Cannot open this file or link.",L"Не удалось открыть файл или ссылку.",L"No se puede abrir el archivo o enlace.",L"Datei oder Link lässt sich nicht öffnen.",L"Impossible d’ouvrir ce fichier ou ce lien.",L"Não foi possível abrir o arquivo ou link.",L"Impossibile aprire il file o il link.",L"Dosya veya bağlantı açılamadı.",L"无法打开文件或链接。",L"ファイルまたはリンクを開けません。"};return words[language];}
inline const wchar_t* unsupported(){static const wchar_t* const words[]={L"Unsupported file type.",L"Этот тип файла не поддерживается.",L"Tipo de archivo no compatible.",L"Dateityp nicht unterstützt.",L"Type de fichier non pris en charge.",L"Tipo de arquivo incompatível.",L"Tipo di file non supportato.",L"Desteklenmeyen dosya türü.",L"不支持此文件类型。",L"この形式には対応していません。"};return words[language];}
inline const wchar_t* video(){static const wchar_t* const words[]={L"Cannot play this video.",L"Не удалось воспроизвести видео.",L"No se puede reproducir el vídeo.",L"Video lässt sich nicht abspielen.",L"Impossible de lire cette vidéo.",L"Não foi possível reproduzir o vídeo.",L"Impossibile riprodurre il video.",L"Video oynatılamadı.",L"无法播放视频。",L"動画を再生できません。"};return words[language];}
inline const wchar_t* fit(){static const wchar_t* const words[]={L"Fit",L"Вписать",L"Ajustar",L"Einpassen",L"Ajuster",L"Ajustar",L"Adatta",L"Sığdır",L"适应",L"合わせる"};return words[language];}
inline const wchar_t* zoom(){static const wchar_t* const words[]={L"Fit to window",L"Масштаб по окну",L"Ajustar a la ventana",L"An Fenster anpassen",L"Adapter à la fenêtre",L"Ajustar à janela",L"Adatta alla finestra",L"Pencereye sığdır",L"适应窗口",L"ウィンドウに合わせる"};return words[language];}
inline const wchar_t* pause(){static const wchar_t* const words[]={L"Pause",L"Пауза",L"Pausa",L"Pause",L"Pause",L"Pausa",L"Pausa",L"Duraklat",L"暂停",L"一時停止"};return words[language];}
inline const wchar_t* play(){static const wchar_t* const words[]={L"Play",L"Играть",L"Iniciar",L"Start",L"Lire",L"Iniciar",L"Avvia",L"Oynat",L"播放",L"再生"};return words[language];}
inline const wchar_t* windowed(){static const wchar_t* const words[]={L"Window",L"Окно",L"Ventana",L"Fenster",L"Fenêtre",L"Janela",L"Finestra",L"Pencere",L"窗口",L"ウィンドウ"};return words[language];}
inline const wchar_t* full(){static const wchar_t* const words[]={L"Full",L"Экран",L"Ampliar",L"Vollbild",L"Agrandir",L"Ampliar",L"Espandi",L"Tam ekran",L"全屏",L"全画面"};return words[language];}
inline const wchar_t* photo(){static const wchar_t* const words[]={L"Cannot open image. HEIC may require a Windows codec.",L"Не удалось открыть фото. Для HEIC может понадобиться кодек Windows.",L"No se puede abrir la imagen. HEIC puede requerir un códec de Windows.",L"Bild kann nicht geöffnet werden. HEIC benötigt ggf. einen Windows-Codec.",L"Image illisible. HEIC peut nécessiter un codec Windows.",L"Não foi possível abrir a imagem. HEIC pode exigir um codec do Windows.",L"Impossibile aprire l’immagine. HEIC può richiedere un codec Windows.",L"Resim açılamadı. HEIC için Windows codec’i gerekebilir.",L"无法打开图片。HEIC 可能需要 Windows 编解码器。",L"画像を開けません。HEIC には Windows コーデックが必要な場合があります。"};return words[language];}
}
