Target x86-unicode
Unicode true
RequestExecutionLevel admin
ManifestSupportedOS all
ManifestDPIAware true
SetCompressor zlib
CRCCheck force
!include "MUI2.nsh"
!include "WinVer.nsh"
!include "LogicLib.nsh"
!define APPKEY "Software\Microsoft\Windows\CurrentVersion\Uninstall\TaviBrowser"
Name "Tavi"
OutFile "../../Tavi-3.5.1-Setup-x86.exe"
InstallDir "$PROGRAMFILES32\Tavi"
BrandingText "Tavi 3.5.1   •   Windows x86 / x64"
VIProductVersion "3.5.1.0"
VIAddVersionKey /LANG=1049 "ProductName" "Tavi"
VIAddVersionKey /LANG=1049 "FileDescription" "Установка браузера Tavi"
VIAddVersionKey /LANG=1049 "ProductVersion" "3.5.1"
VIAddVersionKey /LANG=1049 "FileVersion" "3.5.1.0"
VIAddVersionKey /LANG=1049 "LegalCopyright" "Tavi 2026"
!define MUI_ICON "tavi.ico"
!define MUI_UNICON "tavi.ico"
!define MUI_WELCOMEFINISHPAGE_BITMAP "shore.bmp"
!define MUI_UNWELCOMEFINISHPAGE_BITMAP "shore.bmp"
!define MUI_ABORTWARNING
!define MUI_WELCOMEPAGE_TITLE "Установка браузера Tavi"
!define MUI_WELCOMEPAGE_TEXT "Мастер установит Tavi 3.5.1 в папку $INSTDIR и создаст ярлыки на рабочем столе и в меню «Пуск» для всех пользователей.$\r$\n$\r$\nВ комплекте браузер LibreWolf на движке Gecko и проигрыватель. Для установки нужен 1 ГБ места.$\r$\n$\r$\nПеред установкой закройте все окна Tavi."
!define MUI_WELCOMEPAGE_BUTTON "Установить"
!insertmacro MUI_PAGE_WELCOME
!insertmacro MUI_PAGE_INSTFILES
!define MUI_FINISHPAGE_TITLE "Tavi установлен"
!define MUI_FINISHPAGE_TEXT "Запустите браузер с рабочего стола или из меню «Пуск».$\r$\n$\r$\nЧтобы открывать ссылки в Tavi, выберите его в параметрах Windows. Назначьте нужные типы фото и видео отдельно."
!define MUI_FINISHPAGE_RUN
!define MUI_FINISHPAGE_RUN_TEXT "Открыть приложения по умолчанию"
!define MUI_FINISHPAGE_RUN_FUNCTION OpenSettings
!insertmacro MUI_PAGE_FINISH
!define MUI_UNCONFIRMPAGE_TEXT_TOP "Закройте все окна Tavi. Мастер удалит браузер, компоненты Gecko и проигрывателя и ярлыки. История, настройки и файлы cookie останутся в профиле пользователя."
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE "Russian"

Function OpenSettings
  ClearErrors
  ExecShell "open" "ms-settings:defaultapps?registeredAppMachine=Tavi"
  IfErrors 0 +2
  ExecShell "open" "ms-settings:defaultapps"
FunctionEnd

!macro Init prefix
Function ${prefix}.onInit
  SetRegView 32
  SetShellVarContext all
  StrCpy $INSTDIR "$PROGRAMFILES32\Tavi"
  ${IfNot} ${AtLeastWin10}
    MessageBox MB_OK|MB_ICONSTOP "Нужна Windows 10 или 11 x64." /SD IDOK
    Abort
  ${EndIf}
  System::Call 'kernel32::CreateMutexW(p0,i0,w "Global\TaviInstall-1145A910-69C9-49A5-981B-EFAB16F0D45B")p.r0 ?e'
  Pop $1
  ${If} $1 = 183
    MessageBox MB_OK|MB_ICONSTOP "Установка или удаление Tavi уже выполняется." /SD IDOK
    Abort
  ${EndIf}
  check_open:
  FindWindow $0 "TaviMain"
  ${If} $0 == 0
    FindWindow $0 "TaviMedia"
  ${EndIf}
  ${If} $0 == 0
  ${AndIf} ${FileExists} "$INSTDIR\Gecko\xul.dll"
    System::Call 'kernel32::CreateFileW(w "$INSTDIR\Gecko\xul.dll", i 0x40000000, i 7, p 0, i 3, i 128, p 0)p.r1'
    ${If} $1 == -1
      StrCpy $0 1
    ${Else}
      System::Call 'kernel32::CloseHandle(p r1)'
    ${EndIf}
  ${EndIf}
  ${If} $0 != 0
    MessageBox MB_RETRYCANCEL|MB_ICONEXCLAMATION "Закройте Tavi и нажмите «Повторить»." /SD IDCANCEL IDRETRY check_open
    Abort
  ${EndIf}
FunctionEnd
!macroend
!insertmacro Init ""
!insertmacro Init "un"

Section "Tavi" InstallMain
  SetOverwrite on
  DetailPrint "Распаковка Tavi, Gecko и медиакомпонентов…"
  ClearErrors
  !include "install.nsh"
  IfErrors failed
  SetOutPath "$INSTDIR"
  ReadRegStr $0 HKLM "${APPKEY}" "DisplayVersion"
  ${If} $0 == "1.2"
  ${EndIf}
  ClearErrors
  WriteUninstaller "$INSTDIR\Uninstall.exe"
  IfErrors failed
  WriteRegStr HKLM "${APPKEY}" "DisplayName" "Tavi"
  WriteRegStr HKLM "${APPKEY}" "DisplayVersion" "3.5.1"
  WriteRegStr HKLM "${APPKEY}" "DisplayIcon" "$INSTDIR\Tavi.exe,0"
  WriteRegStr HKLM "${APPKEY}" "InstallLocation" "$INSTDIR"
  WriteRegStr HKLM "${APPKEY}" "UninstallString" '"$INSTDIR\Uninstall.exe"'
  WriteRegDWORD HKLM "${APPKEY}" "EstimatedSize" ${SIZEKIB}
  WriteRegDWORD HKLM "${APPKEY}" "NoModify" 1
  WriteRegDWORD HKLM "${APPKEY}" "NoRepair" 1
  IfErrors failed
  !include "register.nsh"
  IfErrors failed
  CreateShortCut "$SMPROGRAMS\Tavi — приложения по умолчанию.lnk" "$INSTDIR\Tavi.exe" "--defaults" "$INSTDIR\Tavi.exe" 0
  CreateShortCut "$SMPROGRAMS\Tavi.lnk" "$INSTDIR\Tavi.exe" "" "$INSTDIR\Tavi.exe" 0 SW_SHOWNORMAL "" "Браузер Tavi"
  CreateShortCut "$DESKTOP\Tavi.lnk" "$INSTDIR\Tavi.exe" "" "$INSTDIR\Tavi.exe" 0 SW_SHOWNORMAL "" "Браузер Tavi"
  IfErrors failed
  Goto done
  failed:
    MessageBox MB_OK|MB_ICONSTOP "Не удалось завершить установку. Проверьте свободное место и доступ к папке $INSTDIR, закройте окна Tavi и повторите установку." /SD IDOK
    SetErrorLevel 1
    Abort
  done:
SectionEnd

Section "Uninstall"
  SetOutPath "$TEMP"
  ClearErrors
  !include "remove.nsh"
  IfFileExists "$INSTDIR\Tavi.exe" busy
  IfFileExists "$INSTDIR\Gecko\xul.dll" busy
  IfFileExists "$INSTDIR\Video\libvlc.dll" busy
  !include "unregister.nsh"
  Delete "$SMPROGRAMS\Tavi — приложения по умолчанию.lnk"
  Delete "$SMPROGRAMS\Tavi.lnk"
  Delete "$DESKTOP\Tavi.lnk"
  DeleteRegKey HKLM "${APPKEY}"
  Delete "$INSTDIR\Uninstall.exe"
  RMDir "$INSTDIR"
  Goto done
  busy:
    MessageBox MB_OK|MB_ICONSTOP "Закройте Tavi и повторите удаление." /SD IDOK
    SetErrorLevel 1
    Abort
  done:
SectionEnd
