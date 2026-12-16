'use strict';
const translations={
 "lang": [
  "Language",
  "Язык",
  "Idioma",
  "Sprache",
  "Langue",
  "Idioma",
  "Lingua",
  "Dil",
  "语言",
  "言語"
 ],
 "menu": [
  "Menu",
  "Меню",
  "Menú",
  "Menü",
  "Menu",
  "Menu",
  "Menu",
  "Menü",
  "菜单",
  "メニュー"
 ],
 "settings": [
  "Settings",
  "Настройки",
  "Configuración",
  "Einstellungen",
  "Paramètres",
  "Configurações",
  "Impostazioni",
  "Ayarlar",
  "设置",
  "設定"
 ],
 "home": [
  "Home",
  "На главную",
  "Inicio",
  "Startseite",
  "Accueil",
  "Início",
  "Pagina iniziale",
  "Ana sayfa",
  "主页",
  "ホーム"
 ],
 "back": [
  "Back",
  "Назад",
  "Atrás",
  "Zurück",
  "Retour",
  "Voltar",
  "Indietro",
  "Geri",
  "后退",
  "戻る"
 ],
 "forward": [
  "Forward",
  "Вперёд",
  "Adelante",
  "Vorwärts",
  "Suivant",
  "Avançar",
  "Avanti",
  "İleri",
  "前进",
  "進む"
 ],
 "reload": [
  "Reload",
  "Обновить",
  "Recargar",
  "Neu laden",
  "Actualiser",
  "Recarregar",
  "Ricarica",
  "Yenile",
  "刷新",
  "再読み込み"
 ],
 "stop": [
  "Stop",
  "Остановить",
  "Detener",
  "Stopp",
  "Arrêter",
  "Parar",
  "Interrompi",
  "Durdur",
  "停止",
  "停止"
 ],
 "url": [
  "Search or enter address",
  "Поиск или адрес",
  "Buscar o escribir dirección",
  "Suchen oder Adresse eingeben",
  "Rechercher ou saisir une adresse",
  "Pesquisar ou digitar endereço",
  "Cerca o inserisci indirizzo",
  "Ara veya adres gir",
  "搜索或输入网址",
  "検索またはアドレスを入力"
 ],
 "star": [
  "Bookmark this page",
  "В закладки",
  "Añadir marcador",
  "Lesezeichen setzen",
  "Ajouter aux marque-pages",
  "Adicionar aos favoritos",
  "Aggiungi ai preferiti",
  "Yer imi ekle",
  "添加书签",
  "ブックマークに追加"
 ],
 "stars": [
  "Bookmarks",
  "Закладки",
  "Marcadores",
  "Lesezeichen",
  "Marque-pages",
  "Favoritos",
  "Preferiti",
  "Yer imleri",
  "书签",
  "ブックマーク"
 ],
 "history": [
  "History",
  "История",
  "Historial",
  "Chronik",
  "Historique",
  "Histórico",
  "Cronologia",
  "Geçmiş",
  "历史记录",
  "履歴"
 ],
 "tabs": [
  "Tabs",
  "Вкладки",
  "Pestañas",
  "Tabs",
  "Onglets",
  "Abas",
  "Schede",
  "Sekmeler",
  "标签页",
  "タブ"
 ],
 "new": [
  "New tab",
  "Новая вкладка",
  "Nueva pestaña",
  "Neuer Tab",
  "Nouvel onglet",
  "Nova aba",
  "Nuova scheda",
  "Yeni sekme",
  "新建标签页",
  "新しいタブ"
 ],
 "close": [
  "Close",
  "Закрыть",
  "Cerrar",
  "Schließen",
  "Fermer",
  "Fechar",
  "Chiudi",
  "Kapat",
  "关闭",
  "閉じる"
 ],
 "theme": [
  "Switch theme",
  "Сменить тему",
  "Cambiar tema",
  "Design wechseln",
  "Changer de thème",
  "Mudar tema",
  "Cambia tema",
  "Temayı değiştir",
  "切换主题",
  "テーマ切り替え"
 ],
 "go": [
  "Go",
  "Перейти",
  "Ir",
  "Öffnen",
  "Aller",
  "Ir",
  "Vai",
  "Git",
  "前往",
  "移動"
 ],
 "retry": [
  "Try again",
  "Повторить",
  "Reintentar",
  "Erneut versuchen",
  "Réessayer",
  "Tentar de novo",
  "Riprova",
  "Tekrar dene",
  "重试",
  "再試行"
 ],
 "search": [
  "Search",
  "Поиск",
  "Buscar",
  "Suchen",
  "Rechercher",
  "Pesquisar",
  "Cerca",
  "Ara",
  "搜索",
  "検索"
 ],
 "engine": [
  "Search engine",
  "Поисковая система",
  "Buscador",
  "Suchmaschine",
  "Moteur de recherche",
  "Buscador",
  "Motore di ricerca",
  "Arama motoru",
  "搜索引擎",
  "検索エンジン"
 ],
 "links": [
  "Shortcuts",
  "Быстрые ссылки",
  "Accesos directos",
  "Verknüpfungen",
  "Raccourcis",
  "Atalhos",
  "Scorciatoie",
  "Kısayollar",
  "快捷方式",
  "ショートカット"
 ],
 "add": [
  "Add a site",
  "Добавить сайт",
  "Añadir sitio",
  "Seite hinzufügen",
  "Ajouter un site",
  "Adicionar site",
  "Aggiungi sito",
  "Site ekle",
  "添加网站",
  "サイトを追加"
 ],
 "plus": [
  "Add",
  "Добавить",
  "Añadir",
  "Hinzufügen",
  "Ajouter",
  "Adicionar",
  "Aggiungi",
  "Ekle",
  "添加",
  "追加"
 ],
 "remove": [
  "Remove",
  "Убрать",
  "Quitar",
  "Entfernen",
  "Retirer",
  "Remover",
  "Rimuovi",
  "Kaldır",
  "移除",
  "削除"
 ],
 "name": [
  "Name",
  "Название",
  "Nombre",
  "Name",
  "Nom",
  "Nome",
  "Nome",
  "Ad",
  "名称",
  "名前"
 ],
 "site": [
  "Website address",
  "Адрес сайта",
  "Dirección web",
  "Webadresse",
  "Adresse du site",
  "Endereço do site",
  "Indirizzo web",
  "Site adresi",
  "网址",
  "サイトのアドレス"
 ],
 "badSite": [
  "Check the website address.",
  "Проверьте адрес сайта",
  "Revisa la dirección.",
  "Adresse prüfen.",
  "Vérifiez l’adresse.",
  "Verifique o endereço.",
  "Controlla l’indirizzo.",
  "Adresi kontrol edin.",
  "请检查网址。",
  "アドレスを確認してください。"
 ],
 "empty": [
  "Nothing here yet.",
  "Список пока пуст.",
  "La lista está vacía.",
  "Noch keine Einträge.",
  "La liste est vide.",
  "A lista está vazia.",
  "Elenco vuoto.",
  "Liste boş.",
  "列表为空。",
  "まだ項目はありません。"
 ],
 "emptyStars": [
  "Use the star in the address bar to bookmark a page.",
  "Нажмите звёздочку в адресной строке, чтобы сохранить страницу.",
  "Pulsa la estrella para guardar una página.",
  "Mit dem Stern in der Adressleiste setzt du ein Lesezeichen.",
  "Cliquez sur l’étoile pour enregistrer une page.",
  "Use a estrela para salvar uma página.",
  "Usa la stella per salvare una pagina.",
  "Sayfayı kaydetmek için yıldıza basın.",
  "点击地址栏中的星标添加书签。",
  "アドレスバーの星でページを保存できます。"
 ],
 "about": [
  "About Tavi",
  "О приложении",
  "Acerca de Tavi",
  "Über Tavi",
  "À propos de Tavi",
  "Sobre o Tavi",
  "Informazioni su Tavi",
  "Tavi hakkında",
  "关于 Tavi",
  "Tavi について"
 ],
 "version": [
  "Tavi version",
  "Версия Tavi",
  "Versión de Tavi",
  "Tavi-Version",
  "Version de Tavi",
  "Versão do Tavi",
  "Versione di Tavi",
  "Tavi sürümü",
  "Tavi 版本",
  "Tavi バージョン"
 ],
 "gecko": [
  "Gecko engine",
  "Движок Gecko",
  "Motor Gecko",
  "Gecko-Engine",
  "Moteur Gecko",
  "Motor Gecko",
  "Motore Gecko",
  "Gecko motoru",
  "Gecko 引擎",
  "Gecko エンジン"
 ],
 "wiki": [
  "Tavi on GitHub Wiki",
  "Tavi на GitHub Wiki",
  "Tavi en GitHub Wiki",
  "Tavi im GitHub-Wiki",
  "Tavi sur GitHub Wiki",
  "Tavi no GitHub Wiki",
  "Tavi su GitHub Wiki",
  "GitHub Wiki’de Tavi",
  "Tavi 的 GitHub Wiki",
  "Tavi の GitHub Wiki"
 ],
 "appearance": [
  "Appearance",
  "Оформление",
  "Apariencia",
  "Darstellung",
  "Apparence",
  "Aparência",
  "Aspetto",
  "Görünüm",
  "外观",
  "外観"
 ],
 "light": [
  "Light",
  "Светлая",
  "Claro",
  "Hell",
  "Clair",
  "Claro",
  "Chiaro",
  "Açık",
  "浅色",
  "ライト"
 ],
 "dark": [
  "Dark",
  "Тёмная",
  "Oscuro",
  "Dunkel",
  "Sombre",
  "Escuro",
  "Scuro",
  "Koyu",
  "深色",
  "ダーク"
 ],
 "system": [
  "System",
  "Системная",
  "Sistema",
  "System",
  "Système",
  "Sistema",
  "Sistema",
  "Sistem",
  "系统",
  "システム"
 ],
 "zoom": [
  "Page zoom",
  "Масштаб сайтов",
  "Zoom de página",
  "Seitenzoom",
  "Zoom des pages",
  "Zoom da página",
  "Zoom pagina",
  "Sayfa yakınlaştırma",
  "页面缩放",
  "ページのズーム"
 ],
 "start": [
  "On the home page",
  "На стартовой странице",
  "En la página de inicio",
  "Auf der Startseite",
  "Sur la page d’accueil",
  "Na página inicial",
  "Nella pagina iniziale",
  "Ana sayfada",
  "在主页上",
  "ホーム画面"
 ],
 "clock": [
  "Show clock",
  "Показывать часы",
  "Mostrar reloj",
  "Uhr anzeigen",
  "Afficher l’heure",
  "Mostrar relógio",
  "Mostra orologio",
  "Saati göster",
  "显示时钟",
  "時計を表示"
 ],
 "privacy": [
  "History and data",
  "История и данные",
  "Historial y datos",
  "Chronik und Daten",
  "Historique et données",
  "Histórico e dados",
  "Cronologia e dati",
  "Geçmiş ve veriler",
  "历史记录与数据",
  "履歴とデータ"
 ],
 "record": [
  "Save history",
  "Сохранять историю",
  "Guardar historial",
  "Chronik speichern",
  "Conserver l’historique",
  "Salvar histórico",
  "Salva cronologia",
  "Geçmişi kaydet",
  "保存历史记录",
  "履歴を保存"
 ],
 "historyInfo": [
  "Tavi stores up to 500 recent visits locally. Turning this off keeps existing history and cookies.",
  "Tavi хранит до 500 последних адресов на устройстве. Отключение записи не удалит старые посещения и файлы cookie.",
  "Se guardan hasta 500 visitas en el dispositivo. Desactivar esta opción conserva el historial y las cookies.",
  "Tavi speichert bis zu 500 Besuche lokal. Beim Deaktivieren bleiben Chronik und Cookies erhalten.",
  "Tavi conserve 500 visites au maximum. Désactiver cette option ne supprime ni l’historique ni les cookies.",
  "O Tavi guarda até 500 visitas no dispositivo. Desativar mantém o histórico e os cookies.",
  "Tavi salva fino a 500 visite sul dispositivo. Disattivando l’opzione, cronologia e cookie restano.",
  "Tavi son 500 ziyareti cihazda tutar. Bu ayarı kapatmak geçmişi ve çerezleri silmez.",
  "最多在本机保存 500 条访问记录。关闭此选项不会删除已有记录和 Cookie。",
  "最大500件の履歴を端末に保存します。オフにしても既存の履歴と Cookie は残ります。"
 ],
 "openHistory": [
  "View history",
  "Открыть историю",
  "Ver historial",
  "Chronik anzeigen",
  "Voir l’historique",
  "Ver histórico",
  "Apri cronologia",
  "Geçmişi aç",
  "查看历史记录",
  "履歴を表示"
 ],
 "clear": [
  "Clear history",
  "Удалить историю",
  "Borrar historial",
  "Chronik löschen",
  "Effacer l’historique",
  "Limpar histórico",
  "Cancella cronologia",
  "Geçmişi temizle",
  "清除历史记录",
  "履歴を消去"
 ],
 "wipe": [
  "Clear browsing data",
  "Очистить данные",
  "Borrar datos",
  "Browserdaten löschen",
  "Effacer les données",
  "Limpar dados",
  "Cancella dati",
  "Verileri temizle",
  "清除浏览数据",
  "データを消去"
 ],
 "wipeHint": [
  "Sign out and clear visits and searches",
  "Выйти с сайтов, стереть историю и запросы",
  "Cerrar sesiones y borrar visitas y búsquedas",
  "Abmelden, Chronik und Suchanfragen löschen",
  "Se déconnecter et effacer les visites et recherches",
  "Sair dos sites e limpar visitas e buscas",
  "Esci dai siti e cancella visite e ricerche",
  "Oturumları kapat, geçmişi ve aramaları sil",
  "退出网站并清除访问及搜索记录",
  "ログアウトし、閲覧・検索履歴を消去"
 ],
 "google": [
  "Google Account",
  "Аккаунт Google",
  "Cuenta de Google",
  "Google-Konto",
  "Compte Google",
  "Conta do Google",
  "Account Google",
  "Google Hesabı",
  "Google 账号",
  "Google アカウント"
 ],
 "services": [
  "Services",
  "Сервисы",
  "Servicios",
  "Dienste",
  "Services",
  "Serviços",
  "Servizi",
  "Hizmetler",
  "服务",
  "サービス"
 ],
 "googleApps": [
  "Sign in and open Google apps",
  "Вход и приложения Google",
  "Acceso y aplicaciones de Google",
  "Anmeldung und Google-Apps",
  "Connexion et applications Google",
  "Login e apps do Google",
  "Accesso e app Google",
  "Giriş ve Google uygulamaları",
  "登录与 Google 应用",
  "ログインと Google アプリ"
 ],
 "googleLogin": [
  "Sign in to Google",
  "Войти в Google",
  "Iniciar sesión en Google",
  "Bei Google anmelden",
  "Se connecter à Google",
  "Entrar no Google",
  "Accedi a Google",
  "Google’da oturum aç",
  "登录 Google",
  "Google にログイン"
 ],
 "googleInfo": [
  "Sign in on Google’s website in Tavi.",
  "Вход выполняется на сайте Google внутри Tavi.",
  "Inicia sesión en la página de Google en Tavi.",
  "Melde dich in Tavi auf der Google-Website an.",
  "Connectez-vous sur le site de Google dans Tavi.",
  "Entre no site do Google pelo Tavi.",
  "Accedi sul sito Google in Tavi.",
  "Tavi içinde Google sitesinde oturum açın.",
  "在 Tavi 中通过 Google 网站登录。",
  "Tavi で Google のサイトからログインします。"
 ],
 "googleServices": [
  "Google services",
  "Сервисы Google",
  "Servicios de Google",
  "Google-Dienste",
  "Services Google",
  "Serviços do Google",
  "Servizi Google",
  "Google hizmetleri",
  "Google 服务",
  "Google サービス"
 ],
 "profile": [
  "Profile",
  "Профиль",
  "Perfil",
  "Profil",
  "Profil",
  "Perfil",
  "Profilo",
  "Profil",
  "个人资料",
  "プロフィール"
 ],
 "drive": [
  "Drive",
  "Диск",
  "Drive",
  "Drive",
  "Drive",
  "Drive",
  "Drive",
  "Drive",
  "云端硬盘",
  "ドライブ"
 ],
 "calendar": [
  "Calendar",
  "Календарь",
  "Calendario",
  "Kalender",
  "Agenda",
  "Agenda",
  "Calendario",
  "Takvim",
  "日历",
  "カレンダー"
 ],
 "googleLogout": [
  "Clearing browsing data signs you out in Tavi.",
  "Кнопка «Очистить данные» завершит сеанс в Tavi.",
  "Borrar los datos cierra la sesión en Tavi.",
  "Beim Löschen der Browserdaten wirst du in Tavi abgemeldet.",
  "Effacer les données vous déconnecte dans Tavi.",
  "Limpar dados encerra a sessão no Tavi.",
  "Cancellando i dati esci dagli account in Tavi.",
  "Verileri temizlemek Tavi’deki oturumları kapatır.",
  "清除数据将退出 Tavi 中的账号。",
  "データを消去すると Tavi からログアウトします。"
 ],
 "earlier": [
  "Earlier",
  "Ранее · дата неизвестна",
  "Anteriores",
  "Früher",
  "Plus tôt",
  "Anteriormente",
  "In precedenza",
  "Önceki",
  "更早",
  "以前"
 ],
 "today": [
  "Today",
  "Сегодня",
  "Hoy",
  "Heute",
  "Aujourd’hui",
  "Hoje",
  "Oggi",
  "Bugün",
  "今天",
  "今日"
 ],
 "yesterday": [
  "Yesterday",
  "Вчера",
  "Ayer",
  "Gestern",
  "Hier",
  "Ontem",
  "Ieri",
  "Dün",
  "昨天",
  "昨日"
 ],
 "filter": [
  "Search history",
  "Поиск по истории",
  "Buscar en el historial",
  "Chronik durchsuchen",
  "Rechercher dans l’historique",
  "Pesquisar histórico",
  "Cerca nella cronologia",
  "Geçmişte ara",
  "搜索历史记录",
  "履歴を検索"
 ],
 "disabled": [
  "History is off.",
  "Запись истории отключена.",
  "Historial desactivado.",
  "Chronik deaktiviert.",
  "Historique désactivé.",
  "Histórico desativado.",
  "Cronologia disattivata.",
  "Geçmiş kapalı.",
  "历史记录已关闭。",
  "履歴はオフです。"
 ],
 "delete": [
  "Delete entry",
  "Удалить запись",
  "Eliminar entrada",
  "Eintrag löschen",
  "Supprimer cette entrée",
  "Excluir registro",
  "Elimina voce",
  "Kaydı sil",
  "删除记录",
  "項目を削除"
 ],
 "nothing": [
  "No results.",
  "По этому запросу ничего не найдено.",
  "Sin resultados.",
  "Keine Treffer.",
  "Aucun résultat.",
  "Nenhum resultado.",
  "Nessun risultato.",
  "Sonuç yok.",
  "无结果。",
  "該当なし"
 ],
 "visits": [
  "Visited pages will appear here.",
  "Здесь появятся посещённые страницы.",
  "Aquí aparecerán las páginas visitadas.",
  "Hier erscheinen besuchte Seiten.",
  "Les pages visitées apparaîtront ici.",
  "As páginas visitadas aparecerão aqui.",
  "Qui vedrai le pagine visitate.",
  "Ziyaret edilen sayfalar burada görünür.",
  "此处将显示访问过的网页。",
  "閲覧したページがここに表示されます。"
 ],
 "range": [
  "Time range",
  "За какой период?",
  "Intervalo",
  "Zeitraum",
  "Période",
  "Período",
  "Intervallo",
  "Zaman aralığı",
  "时间范围",
  "期間"
 ],
 "count": [
  "Entries to remove — {0}. Bookmarks and cookies stay.",
  "Будет удалено записей — {0}. Закладки и cookie останутся.",
  "Se borrarán {0} entradas. Se conservan marcadores y cookies.",
  "{0} Einträge löschen. Lesezeichen und Cookies bleiben.",
  "{0} entrées à supprimer. Les favoris et les cookies restent.",
  "{0} registros serão removidos. Favoritos e cookies permanecem.",
  "Voci da eliminare — {0}. Preferiti e cookie restano.",
  "{0} kayıt silinecek. Yer imleri ve çerezler kalır.",
  "将删除 {0} 条记录。保留书签和 Cookie。",
  "{0} 件を削除します。ブックマークと Cookie は残ります。"
 ],
 "hour": [
  "1 hour",
  "Час",
  "1 hora",
  "1 Std.",
  "1 h",
  "1 hora",
  "1 ora",
  "1 saat",
  "1小时",
  "1時間"
 ],
 "day": [
  "24 hours",
  "Сутки",
  "24 h",
  "24 Std.",
  "24 h",
  "24 h",
  "24 ore",
  "24 saat",
  "24小时",
  "24時間"
 ],
 "week": [
  "7 days",
  "7 дней",
  "7 días",
  "7 Tage",
  "7 jours",
  "7 dias",
  "7 giorni",
  "7 gün",
  "7天",
  "7日"
 ],
 "all": [
  "All time",
  "Всё время",
  "Todo",
  "Alles",
  "Tout",
  "Tudo",
  "Sempre",
  "Tümü",
  "全部",
  "すべて"
 ],
 "saveError": [
  "Could not save profile.",
  "Не удалось сохранить данные профиля.",
  "No se pudo guardar el perfil.",
  "Profil nicht gespeichert.",
  "Impossible d’enregistrer le profil.",
  "Erro ao salvar perfil.",
  "Impossibile salvare il profilo.",
  "Profil kaydedilemedi.",
  "无法保存配置。",
  "プロファイルを保存できません。"
 ],
 "loadError": [
  "Could not read Tavi settings.",
  "Не удалось прочитать настройки Tavi.",
  "No se pudo leer la configuración.",
  "Einstellungen nicht lesbar.",
  "Impossible de lire les paramètres.",
  "Erro ao ler configurações.",
  "Impossibile leggere le impostazioni.",
  "Ayarlar okunamadı.",
  "无法读取设置。",
  "設定を読み込めません。"
 ],
 "wipeConfirm": [
  "Clear browsing data?",
  "Очистить данные?",
  "¿Borrar datos?",
  "Browserdaten löschen?",
  "Effacer les données ?",
  "Limpar dados?",
  "Cancellare i dati?",
  "Veriler temizlensin mi?",
  "清除浏览数据？",
  "データを消去しますか？"
 ],
 "wipeText": [
  "Tavi will close all tabs and clear history, searches, cache, cookies and site data. You’ll be signed out of Google and other sites in Tavi.",
  "Все вкладки закроются. Tavi удалит историю, запросы, кэш, cookie и данные сайтов. Ты выйдешь из Google и других аккаунтов в этом браузере.",
  "Tavi cerrará las pestañas y borrará el historial, búsquedas, caché, cookies y datos de sitios. Se cerrará tu sesión en Google y otros sitios.",
  "Tavi schließt alle Tabs und löscht Chronik, Suchanfragen, Cache, Cookies und Website-Daten. Du wirst bei Google und anderen Websites abgemeldet.",
  "Tavi fermera les onglets et effacera historique, recherches, cache, cookies et données des sites. Vous serez déconnecté de Google et des autres sites.",
  "O Tavi fechará as abas e limpará histórico, pesquisas, cache, cookies e dados dos sites. Você sairá do Google e dos outros sites.",
  "Tavi chiuderà le schede ed eliminerà cronologia, ricerche, cache, cookie e dati dei siti. Uscirai da Google e dagli altri siti.",
  "Tavi tüm sekmeleri kapatıp geçmişi, aramaları, önbelleği, çerezleri ve site verilerini siler. Google ve diğer sitelerden çıkış yapılır.",
  "Tavi 将关闭全部标签页并清除历史、搜索、缓存、Cookie 和网站数据。你将退出 Google 和其他网站。",
  "すべてのタブを閉じ、履歴、検索、キャッシュ、Cookie、サイトデータを消去します。Google などのサイトからログアウトします。"
 ],
 "keep": [
  "Bookmarks, settings and Google Account history stay.",
  "Закладки и настройки останутся. История в самом аккаунте Google не изменится.",
  "Se conservan marcadores, ajustes e historial de la cuenta de Google.",
  "Lesezeichen, Einstellungen und der Verlauf im Google-Konto bleiben erhalten.",
  "Les favoris, paramètres et l’historique du compte Google restent.",
  "Favoritos, configurações e histórico da Conta do Google permanecem.",
  "Preferiti, impostazioni e cronologia dell’account Google restano.",
  "Yer imleri, ayarlar ve Google Hesabı geçmişi korunur.",
  "书签、设置和 Google 账号中的历史记录会保留。",
  "ブックマーク、設定、Google アカウントの履歴は残ります。"
 ],
 "erase": [
  "Clear and sign out",
  "Очистить и выйти с сайтов",
  "Borrar y salir",
  "Löschen und abmelden",
  "Effacer et se déconnecter",
  "Limpar e sair",
  "Cancella ed esci",
  "Temizle ve çık",
  "清除并退出",
  "消去してログアウト"
 ],
 "cancel": [
  "Cancel",
  "Отмена",
  "Cancelar",
  "Abbrechen",
  "Annuler",
  "Cancelar",
  "Annulla",
  "İptal",
  "取消",
  "キャンセル"
 ],
 "clearing": [
  "Clearing data…",
  "Очистка данных…",
  "Borrando datos…",
  "Daten werden gelöscht…",
  "Suppression des données…",
  "Limpando dados…",
  "Eliminazione dati…",
  "Veriler temizleniyor…",
  "正在清除…",
  "消去中…"
 ],
 "done": [
  "Data cleared. Signed out of sites.",
  "Данные очищены. Все сеансы завершены.",
  "Datos borrados. Sesiones cerradas.",
  "Daten gelöscht. Von Websites abgemeldet.",
  "Données effacées. Sessions fermées.",
  "Dados apagados. Sessões encerradas.",
  "Dati cancellati. Sessioni chiuse.",
  "Veriler temizlendi. Oturumlar kapatıldı.",
  "数据已清除，已退出网站。",
  "消去してログアウトしました。"
 ],
 "incomplete": [
  "Some data may remain. Try again.",
  "Часть данных могла сохраниться. Повтори очистку.",
  "Pueden quedar datos. Inténtalo de nuevo.",
  "Einige Daten sind noch da. Erneut versuchen.",
  "Des données peuvent subsister. Réessayez.",
  "Alguns dados podem permanecer. Tente novamente.",
  "Alcuni dati potrebbero restare. Riprova.",
  "Bazı veriler kalmış olabilir. Tekrar deneyin.",
  "部分数据可能未清除，请重试。",
  "データが残っている可能性があります。再試行してください。"
 ],
 "cert": [
  "Certificate check failed",
  "Сертификат не прошёл проверку",
  "Certificado no válido",
  "Zertifikat ungültig",
  "Certificat non valide",
  "Certificado inválido",
  "Certificato non valido",
  "Sertifika geçersiz",
  "证书验证失败",
  "証明書の確認に失敗しました"
 ],
 "blocked": [
  "Connection to {0} blocked. Check the address and device date.",
  "Соединение с {0} заблокировано. Проверьте адрес и дату.",
  "Conexión a {0} bloqueada. Verifica dirección y fecha.",
  "{0} blockiert. Adresse und Datum prüfen.",
  "Connexion à {0} bloquée. Vérifiez l’adresse et la date.",
  "Conexão com {0} bloqueada. Verifique o endereço e a data.",
  "Connessione a {0} bloccata. Controlla indirizzo e data.",
  "{0} engellendi. Adresi ve tarihi kontrol edin.",
  "已拦截到 {0} 的连接。请检查网址和日期。",
  "{0} への接続を遮断しました。アドレスと日付を確認してください。"
 ],
 "offline": [
  "Page unavailable",
  "Страница недоступна",
  "Página no disponible",
  "Seite nicht verfügbar",
  "Page indisponible",
  "Página indisponível",
  "Pagina non disponibile",
  "Sayfa kullanılamıyor",
  "页面无法访问",
  "ページを開けません"
 ],
 "network": [
  "Could not open {0}. Check the address and connection.",
  "Не удалось открыть {0}. Проверьте адрес и подключение к сети.",
  "No se pudo abrir {0}. Revisa la dirección y la conexión.",
  "{0} nicht erreichbar. Adresse und Verbindung prüfen.",
  "Impossible d’ouvrir {0}. Vérifiez l’adresse et la connexion.",
  "Não foi possível abrir {0}. Confira o endereço e a conexão.",
  "Impossibile aprire {0}. Controlla indirizzo e connessione.",
  "{0} açılamadı. Adresi ve bağlantıyı kontrol edin.",
  "无法打开 {0}。请检查网址和网络。",
  "{0} を開けません。アドレスと接続を確認してください。"
 ],
 "insecure": [
  "Not secure",
  "Соединение не защищено",
  "No seguro",
  "Nicht sicher",
  "Non sécurisé",
  "Não seguro",
  "Non sicuro",
  "Güvenli değil",
  "不安全",
  "安全ではありません"
 ],
 "offer": [
  "Offer account sign-in (FedCM)",
  "Предлагать вход через аккаунт (FedCM)",
  "Ofrecer acceso con cuenta (FedCM)",
  "Kontoanmeldung anbieten (FedCM)",
  "Proposer la connexion (FedCM)",
  "Sugerir login com conta (FedCM)",
  "Proponi accesso con account (FedCM)",
  "Hesapla giriş öner (FedCM)",
  "提示使用账号登录 (FedCM)",
  "アカウントでのログインを提案 (FedCM)"
 ],
 "provider": [
  "Choose a sign-in provider",
  "Выберите способ входа",
  "Elige un proveedor",
  "Anbieter wählen",
  "Choisir un fournisseur",
  "Escolha um provedor",
  "Scegli un provider",
  "Sağlayıcı seçin",
  "选择登录提供方",
  "ログイン方法を選択"
 ],
 "signWith": [
  "Sign in with {0}?",
  "Войти через {0}?",
  "¿Iniciar sesión con {0}?",
  "Mit {0} anmelden?",
  "Se connecter avec {0} ?",
  "Entrar com {0}?",
  "Accedere con {0}?",
  "{0} ile giriş yapılsın mı?",
  "使用 {0} 登录？",
  "{0} でログインしますか？"
 ],
 "disclose": [
  "{0} may share your name, email and profile picture with this site.",
  "{0} может передать сайту имя, почту и фото профиля.",
  "{0} puede compartir tu nombre, correo y foto con este sitio.",
  "{0} kann Name, E-Mail und Profilbild an diese Website weitergeben.",
  "{0} peut partager votre nom, e-mail et photo avec ce site.",
  "{0} pode compartilhar seu nome, e-mail e foto com o site.",
  "{0} può condividere nome, email e foto con il sito.",
  "{0} adınızı, e-postanızı ve fotoğrafınızı siteyle paylaşabilir.",
  "{0} 可能会与此网站分享你的姓名、邮箱和头像。",
  "{0} は名前、メール、写真をこのサイトと共有する場合があります。"
 ],
 "chooseId": [
  "Choose how to sign in to this site.",
  "Выберите, через кого войти на сайт.",
  "Elige cómo acceder al sitio.",
  "Anmeldemethode für diese Website wählen.",
  "Choisissez comment vous connecter à ce site.",
  "Escolha como entrar no site.",
  "Scegli come accedere al sito.",
  "Siteye nasıl giriş yapacağınızı seçin.",
  "选择此网站的登录方式。",
  "このサイトへのログイン方法を選んでください。"
 ],
 "acceptLogin": [
  "Sign in",
  "Войти",
  "Entrar",
  "Anmelden",
  "Se connecter",
  "Entrar",
  "Accedi",
  "Giriş yap",
  "登录",
  "ログイン"
 ],
 "next": [
  "Continue",
  "Продолжить",
  "Continuar",
  "Weiter",
  "Continuer",
  "Continuar",
  "Continua",
  "Devam",
  "继续",
  "続ける"
 ],
 "notNow": [
  "Not now",
  "Не сейчас",
  "Ahora no",
  "Nicht jetzt",
  "Plus tard",
  "Agora não",
  "Non ora",
  "Şimdi değil",
  "暂不",
  "後で"
 ],
 "wikiName": [
  "Wikipedia",
  "Википедия",
  "Wikipedia",
  "Wikipedia",
  "Wikipédia",
  "Wikipédia",
  "Wikipedia",
  "Vikipedi",
  "维基百科",
  "ウィキペディア"
 ],
 "mailName": [
  "Mail",
  "Почта",
  "Correo",
  "E-Mail",
  "Courrier",
  "E-mail",
  "Posta",
  "Posta",
  "邮件",
  "メール"
 ],
 "maps": [
  "Maps",
  "Карты",
  "Mapas",
  "Karten",
  "Cartes",
  "Mapas",
  "Mappe",
  "Haritalar",
  "地图",
  "地図"
 ]
};
const locales={'en':'English','ru':'Русский','es':'Español','de':'Deutsch','fr':'Français','pt-BR':'Português (Brasil)','it':'Italiano','tr':'Türkçe','zh-CN':'简体中文','ja':'日本語'};
let currentLanguage='en';
function tr(key,param=''){
 const value=translations[key][Object.keys(locales).indexOf(currentLanguage)];
 return value.replace('{0}',()=>String(param))
}
function labelOf(name,url){
 const fixed={'https://ru.wikipedia.org/':['Википедия','wikiName'],'https://mail.ru/':['Почта','mailName'],'https://yandex.ru/maps/':['Карты','maps']}[url];
 if(fixed&&name===fixed[0])return tr(fixed[1]);
 return name==='Яндекс'&&currentLanguage!=='ru'?'Yandex':name
}
function configureLocale(){
 currentLanguage=Object.hasOwn(locales,prefs.lang)?prefs.lang:'en';
 prefs.lang=currentLanguage;
 document.documentElement.lang=currentLanguage;
 const language=currentLanguage==='en'?'en-US':currentLanguage;
 Services.prefs.setCharPref('intl.accept_languages',language==='en-US'?'en-US, en':language+', en-US, en');
 if(Services.locale.requestedLocales[0]!==language)Services.locale.requestedLocales=[language];
 for(const [id,key] of Object.entries({home:'home',back:'back',forward:'forward',reload:'reload',star:'star',count:'tabs',new:'new',wipe:'wipe',menu:'menu',historyBtn:'history',settingsBtn:'settings',toggle:'theme',profile:'google',goBack:'back',dismiss:'close'})){
  const hint={home:'Alt + Home',new:'Ctrl + T',wipe:'Ctrl + Shift + Del',reload:'Ctrl + R',star:'Ctrl + D',historyBtn:'Ctrl + H'}[id];
  $(id).title=tr(key)+(hint?' ('+hint+')':'');
  $(id).setAttribute('aria-label',tr(key))
 }
 $('url').placeholder=tr('url');$('url').setAttribute('aria-label',tr('url'));
 $('query').setAttribute('aria-label',tr('search'));
 document.querySelector('.go').title=tr('go');
 $('retry').textContent=tr('retry');$('errHome').textContent=tr('home');
 tick()
}
function languageMenu(){
 for(const [lang,name] of Object.entries(locales)){
  entry(lang===currentLanguage?'check':'web',name,()=>{
   prefs.lang=lang;configureLocale();save();quick();previous()
  },'',null,lang===currentLanguage);
  const b=$('items').lastElementChild.querySelector('button');
  b.lang=lang;b.dataset.language=lang
 }
}

'use strict';
const $=id=>document.getElementById(id), make=(tag,cls='',txt='')=>{let e=document.createElement(tag);e.className=cls;e.textContent=txt;return e};
const paths={
back:'M20 12H4m7-7-7 7 7 7',forward:'M4 12H20m-7-7 7 7-7 7',plus:'M5 12H19M12 5V19',close:'M6 6L18 18M18 6L6 18',
home:'M3 10L12 3L21 10V20H15V14H9V20H3Z',reload:'M20 5V11H14M20 11A8 8 0 1 0 19 16',
star:'M12 2L15.1 8.5L22 9.4L17 14.4L18.2 21.4L12 18L5.8 21.4L7 14.4L2 9.4L8.9 8.5Z',
menu:'M4 6H20M4 12H20M4 18H20',moon:'M20.7 14A9 9 0 0 1 10 3.4 9 9 0 1 0 20.7 14Z',
sun:'M17 12A5 5 0 1 1 7 12 5 5 0 1 1 17 12M12 1V3M12 21V23M1 12H3M21 12H23M4 4L5.5 5.5M18.5 18.5L20 20M20 4L18.5 5.5M5.5 18.5L4 20',
search:'M17 10.5A6.5 6.5 0 1 1 4 10.5 6.5 6.5 0 1 1 17 10.5M16 16L21 21',
web:'M22 12A10 10 0 1 1 2 12 10 10 0 1 1 22 12M2 12H22M12 2Q3 12 12 22 21 12 12 2Z',
history:'M3 5V10H8M3 10a9 9 0 1 1 1 7M12 7V12L15 14',tabs:'M8 8H21V21H8ZM3 16V3H16',
check:'M4 13L9 18 20 6',warn:'M12 3L22 21H2ZM12 10V14M12 17V17.3',pin:'M6 3H18L17 10L20 14H4L7 10ZM12 14V22',
trash:'M4 6H20M9 3H15M6 6L7 21H17L18 6M10 10V17M14 10V17'};
function icon(k,size=20){return '<svg xmlns="http://www.w3.org/2000/svg" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>'}
const logo='<svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 64 64"><rect width="64" height="64" rx="20" fill="#087663"/><path fill="#fffde9" d="M31 9L29 41H10Q22 33 31 9Z"/><path fill="#ffb66f" d="M35 17L53 41H34Z"/><path fill="#a3f4da" d="M10 45H54L46 53H19Z"/></svg>';
document.querySelectorAll('.brand').forEach(e=>e.innerHTML=logo);
let seed=44;function rand(){seed=(seed*16807)%2147483647;return seed/2147483647}
function trees(id,points,c){let html='';for(let i=1;i<points.length;i++){let [x,y]=points[i-1],[u,v]=points[i];for(let a=x;a<u;a+=2+rand()*7){let t=(a-x)/(u-x),h=(.11+rand()*.94)*c*(.15+Math.abs(a-720)/800);html+='<use href="#fir" fill="var(--'+(id=='grove'?'deep':'pine')+')" transform="translate('+a+' '+(y+t*(v-y)+h*28)+') scale('+h+')"/>'}}$(id).innerHTML=html}
trees('forest',[[0,496],[140,553],[235,597],[342,629],[408,648]],.65);trees('grove',[[0,595],[125,677],[267,727],[424,775],[519,800]],1.85);
for(const id of ['forest','grove'])$(id).innerHTML+='<g transform="translate(1440,2) scale(-.86,1)">'+$(id).innerHTML+'</g>';
for(let i=0,s='';i<120;i++){s+='<path stroke="var(--foam)" stroke-width="'+(rand()*2+1)+'" opacity="'+(.1+rand()*.58)+'" d="M'+(rand()*1440)+' '+(rand()*190+610)+'h'+(rand()*70+3)+'"/>';if(i===119)$('ripples').innerHTML=s}
function tick(){let d=new Date();$('clock').textContent=d.toLocaleTimeString(currentLanguage,{hour:'2-digit',minute:'2-digit'})+'　·　'+d.toLocaleDateString(currentLanguage,{weekday:'short',day:'numeric',month:'long'})}
setInterval(tick,10000);
const engines={Google:'https://www.google.com/search?q=',Яндекс:'https://yandex.ru/search/?text=',DuckDuckGo:'https://duckduckgo.com/?q='};
let prefs={lang:"en",signin:true,dark:false,mode:'system',zoom:100,record:true,clock:true,engine:'Google',stars:[],history:[],links:[['Яндекс','https://ya.ru/'],['YouTube','https://www.youtube.com/'],['Википедия','https://ru.wikipedia.org/'],['Почта','https://mail.ru/'],['Карты','https://yandex.ru/maps/']]};
const tabs=new Map();let next=0,current=0,panel='',ready=false;
function active(){return tabs.get(current)}
function valid(u){try{const x=new URL(u);return ['https:','http:'].includes(x.protocol)&&!x.username&&!x.password&&x.href.length<65000?x.href:''}catch{return ''}}
function target(s,search=true){
 s=s.trim();if(!s)return '';
 if(/^https?:\/\//i.test(s))return valid(s);
 if(/^(?:[^\s\/:?#@]+\.[^\s\/:?#@]+|localhost|\[[\da-f:]+\])(?::\d+)?(?:[\/?#].*)?$/i.test(s))return valid('https://'+s);
 return search?valid(engines[prefs.engine]+encodeURIComponent(s)):'';
}
function host(s){try{return new URL(s).host}catch{return ''}}
function newTab(u=''){document.activeElement?.blur();current=++next;tabs.set(current,{id:current,url:'',title:'',back:false,forward:false});panel='';if(u)go(u);else render()}
function choose(id){if(!tabs.has(id))return;document.activeElement?.blur();current=id;panel='';render()}
function closeTab(id){const ids=[...tabs.keys()],i=ids.indexOf(id);if(i<0)return;drop(id);tabs.delete(id);if(!tabs.size)return newTab();if(current==id)current=ids[i+1]||ids[i-1];render();if(panel==='tabs')show('tabs',false)}

function go(input){
 const u=target(input);
 if(!u||cleaning)return;
 navigate(current,u);
}
function home(){
 if(cleaning)return;
 document.activeElement?.blur();drop(current);tabs.set(current,{id:current,url:'',title:''});panel='';render()
}
function action(op){
 const t=active(),view=views.get(current);panel='';
 if(!t||cleaning)return;
 if(op==='back'&&!t.back&&t.url)return home();
 if(op==='reload'&&t.error)return navigate(current,t.url);
 if(view){
   const b=view.browser;
   if(op==='stop'){b.stop();t.busy=false}
   if(op==='reload')b.reload();
   if(op==='forward'&&b.canGoForward)b.goForward();
   if(op==='back'&&b.canGoBack)b.goBack();
 }
 render();
}
function bookmark(){let t=active();if(!valid(t.url)||t.error)return;let i=prefs.stars.findIndex(x=>x[1]===t.url);if(i>=0)prefs.stars.splice(i,1);else prefs.stars.unshift([t.title||host(t.url),t.url]);save();render()}

function render(){
 let t=active();if(!t)return;
 document.title='Tavi';renderSignIn();
 for(const [id,v] of views){
   const selected=id===current&&!t.error&&!!t.url;
   if(v.visible===selected)continue;
   v.visible=selected;v.browser.hidden=!selected;
   v.browser.toggleAttribute("primary",selected);
   if(selected)v.browser.setAttribute('primary','true');
   v.browser.docShellIsActive=selected;
 }
 $('center').hidden=$('meta').hidden=$('art').hidden=!!t.url;
 $('center').inert=$('meta').inert=$('deck').inert=!!panel;
 $('count').firstChild.textContent=tabs.size;
 $('veil').hidden=!panel;$('site').hidden=!t.url;$('error').hidden=!t.error;
 if(t.error){$('errTitle').textContent=tr(t.error==='tls'?'cert':'offline');$('errText').textContent=tr(t.error==='tls'?'blocked':'network',host(t.url))}
 $('loading').hidden=!t.busy;$('back').disabled=!t.url;$('forward').disabled=!t.forward;$('reload').disabled=!t.url;
 $('reload').setAttribute('aria-label',tr(t.busy?'stop':'reload'));$('reload').innerHTML=icon(t.busy?'close':'reload');$('reload').title=t.busy?tr('stop'):tr('reload');
 if(document.activeElement!==$('url'))$('url').value=t.url;

 const warn=t.url.startsWith('http:')||t.error;
 $('scheme').innerHTML=icon(warn?'warn':t.url?'web':'search',17);
 $('scheme').className=warn?'warn':'';
 $('scheme').title=warn?tr('insecure'):host(t.url);
 $('star').disabled=!valid(t.url)||!!t.error;$('star').className=prefs.stars.some(x=>x[1]===t.url)?'starred':'';
 prefs.dark=prefs.mode==='system'?systemDark.matches:prefs.mode==='dark';
 $('clock').style.visibility=prefs.clock?'visible':'hidden';
 document.body.classList.toggle('dark',prefs.dark);$('toggle').innerHTML=icon(prefs.dark?'sun':'moon');

 $('query').placeholder=tr('search')+' · '+labelOf(prefs.engine)
}
const badges={
'ya.ru':'<span style="color:#f04430;font-size:29px">Я</span>',
'www.youtube.com':'<svg xmlns="http://www.w3.org/2000/svg" width="30" height="24" viewBox="0 0 30 24"><rect y="2" width="30" height="20" rx="6" fill="#ff203e"/><path fill="white" d="M12 7L21 12 12 17Z"/></svg>',
'ru.wikipedia.org':'<span style="font:30px Georgia,serif">W</span>','mail.ru':'<span style="color:#438bf5;font-size:29px">@</span>',
'yandex.ru':'<svg xmlns="http://www.w3.org/2000/svg" width="25" height="30" viewBox="0 0 24 30"><path fill="#f45742" d="M12 29Q11 24 6 21C-6 13 1 1 12 1S30 13 18 21Q13 24 12 29"/><circle cx="12" cy="12" r="5" fill="white"/></svg>'};
function quick(){
 $('quick').replaceChildren();
 for(let [name,url] of [...prefs.links,...(prefs.links.length<6?[[tr('plus'),'']]:[])]){
 let b=make('button','quick'),tile=make('span','tile');if(!url)tile.innerHTML=icon('plus',24);else if(Object.prototype.hasOwnProperty.call(badges,host(url)))tile.innerHTML=badges[host(url)];else tile.textContent=name[0].toUpperCase();
 b.append(tile,make('span','clip',labelOf(name,url)));b.onclick=()=>url?go(url):show('add');$('quick').append(b)}
}
function hide(){if(cleaning)return;panel='';stack=[];$('items').replaceChildren();render()}
function entry(k,label,fn,sub='',del=null,sel=false){
 let row=make('div','row'+(sel?' selected':'')),b=make('button','entry stretch');b.innerHTML=icon(k);let txt=make('div','stretch clip',label);
 if(sub)txt.append(make('small','clip',sub));b.append(txt);b.onclick=fn;row.append(b);
 if(del){let c=make('button','tool');c.innerHTML=icon('close',17);c.title=tr('remove');c.onclick=del;row.append(c)}
 $('items').append(row)
}
const systemDark=matchMedia('(prefers-color-scheme:dark)');
const googleLogo='<svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" class="googleLogo"><path fill="#4285f4" d="M22.6 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.93a5.07 5.07 0 0 1-2.2 3.42v2.76h3.57c2.09-1.92 3.4-4.75 3.4-8.09"/><path fill="#34a853" d="M12 23c2.97 0 5.46-.98 7.3-2.66l-3.57-2.76c-.98.66-2.24 1.05-3.73 1.05-2.87 0-5.31-1.94-6.18-4.55H2.15v2.84A11 11 0 0 0 12 23"/><path fill="#fbbc05" d="M5.82 14.08a6.6 6.6 0 0 1 0-4.16V7.08H2.15a11 11 0 0 0 0 9.84Z"/><path fill="#ea4335" d="M12 5.37c1.62 0 3.06.55 4.2 1.64l3.15-3.15A10.55 10.55 0 0 0 12 1a11 11 0 0 0-9.85 6.08l3.67 2.84A6.58 6.58 0 0 1 12 5.37"/></svg>';
const moreIcons={
 info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11V17M12 7v.25',
 manual:'M12 6C8 3 4 4 2 5V19C5 18 9 18 12 20C15 18 19 18 22 19V5C20 4 16 3 12 6V20',
 external:'M6 18L18 6M7 6H18V17',
 settings:'M3 6H8M12 6H21M3 12H14M18 12H21M3 18H6M10 18H21M12 6a2 2 0 1 1-4 0 2 2 0 1 1 4 0M18 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0M10 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
 account:'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21a8 7 0 0 1 16 0',
 drive:'M8 4H16L22 15L18.5 20H5.5L2 15ZM8 4L18.5 20M16 4L5.5 20M2 15H22',
 calendar:'M4 5H20V21H4ZM4 10H20M8 3V7M16 3V7M9 14H11V18M14 14H16L14 18',
 mail:'M3 5H21V19H3ZM3 6L12 13L21 6',
};
Object.assign(paths,moreIcons);
const sections={};
let stack=[];
function previous(){
 if(!stack.length)return hide();
 let last=stack.pop();show(last,false)
}
function section(s){$('items').append(make('div','section',s))}
function note(text,cls='note'){$('items').append(make('div',cls,text))}
function choice(labels,selected,run){
 const group=make('div','group');
 for(let [value,label] of labels){
  let button=make('button',selected===value?'chosen':'',label);
  button.setAttribute('aria-pressed',String(selected===value));
  button.onclick=()=>{for(let b of group.children){b.classList.toggle('chosen',b===button);b.setAttribute('aria-pressed',String(b===button))}run(value)};
  group.append(button)
 }
 $('items').append(group)
}
function setting(label,key){
 const b=make('button','entry'),sw=make('span','switch');
 function refresh(){sw.classList.toggle('on',!!prefs[key]);b.setAttribute('aria-checked',String(!!prefs[key]))}
 b.setAttribute('role','switch');b.append(make('span','stretch clip',label),sw);refresh();
 b.onclick=()=>{prefs[key]=!prefs[key];if(key==='signin')signInSetting();refresh();save();render()};$('items').append(b)
}
const taviRelease='3.5.1';
const wikiURL='https://github.com/telophon2-cloud/vladisapps/wiki/Tavi';
function aboutEntry(){
 entry('info',tr('about'),()=>show('about'));
 $('items').lastElementChild.querySelector('button').id='openAbout'
}
function aboutPanel(){
 const hero=make('div','aboutHero');
 const mark=make('div','aboutMark');
 mark.innerHTML=logo;
 mark.append(make('strong','','Tavi'));
 hero.append(mark);
 const details=make('dl','aboutVersions');
 for(const [label,value] of [[tr('version'),taviRelease],[tr('gecko'),Services.appinfo.platformVersion]]){
  details.append(make('dt','',label),make('dd','',value))
 }
 const wiki=make('button','aboutWiki');
 wiki.id='taviWiki';wiki.title=wikiURL;
 wiki.setAttribute('aria-label',tr('wiki'));
 wiki.innerHTML=icon('manual',20);
 wiki.append(make('span','stretch',tr('wiki')));
 const arrow=make('span');arrow.innerHTML=icon('external',18);wiki.append(arrow);
 wiki.onclick=()=>newTab(wikiURL);
 $('items').append(hero,details,wiki,make('div','aboutRights','© 2026 VladisApps'))
}
function settings(){
 choice([['system','System animations'],['on','Smooth animations'],['off','No animations']],prefs.motion||'system',value=>{prefs.motion=value;applyMotion();save()});
 entry('web',tr('lang'),()=>show('language'),locales[currentLanguage]);
 $('items').lastElementChild.querySelector('button').id='languageOption';
 section(tr('appearance'));
 choice([['light',tr('light')],['dark',tr('dark')],['system',tr('system')]],prefs.mode,value=>{prefs.mode=value;save();render()});
 section(tr('zoom'));
 choice([85,100,115,130,150].map(z=>[z,z+'%']),prefs.zoom,value=>{prefs.zoom=value;save();zoom(value)});
 entry('search',tr('engine'),()=>show('engine'),labelOf(prefs.engine));
 entry('pin',tr('links'),()=>show('links'),tr('start'));
 setting(tr('clock'),'clock');
 section(tr('privacy'));
 setting(tr('record'),'record');
 note(tr('historyInfo'));
 entry('history',tr('openHistory'),()=>show('history'));
 entry('trash',tr('clear'),()=>show('clear'));

 entry('trash',tr('wipe'),()=>show('wipe'),tr('wipeHint'));
 section(tr('services'));
 setting(tr('offer'),'signin');
 entry('account',tr('google'),()=>show('google'),tr('googleApps'));
 aboutEntry()
}
function google(){
 const button=make('button','goGoogle');button.innerHTML=googleLogo;
 button.append(make('span','',tr('googleLogin')));button.onclick=()=>googleSite(0);
 $('items').append(button);

 note(tr('googleInfo'));
 section(tr('googleServices'));
 const grid=make('div','services');
 for(const [index,name,mark] of [[1,'Gmail','mail'],[2,'YouTube','video'],[3,tr('drive'),'drive'],[4,tr('profile'),'account'],[5,tr('search'),'search'],[6,tr('calendar'),'calendar']]){
  let b=make('button');b.innerHTML=mark==='video'?badges['www.youtube.com']:icon(mark,24);
  b.append(make('span','clip',name));b.onclick=()=>googleSite(index);grid.append(b)
 }
 $('items').append(grid);

 note(tr('googleLogout'),'note subtle');
}
function dayLabel(time){
 if(!time)return tr('earlier');
 const today=new Date(),yesterday=new Date();yesterday.setDate(today.getDate()-1);
 const date=new Date(time);
 if(date.toDateString()===today.toDateString())return tr('today');
 if(date.toDateString()===yesterday.toDateString())return tr('yesterday');
 return date.toLocaleDateString(currentLanguage,{day:'numeric',month:'long',year:'numeric'})
}
function recordVisit(a,title){
 if(!prefs.record||a.length>4095||!valid(a)||host(a)==='accounts.google.com')return;
 const u=new URL(a);
 if([...u.searchParams.keys()].some(k=>/^(access_token|id_token|refresh_token|code|token|password)$/i.test(k))||/(access_token|id_token|refresh_token|code|token)=/i.test(u.hash))return;
 prefs.history=[[title||host(a),a,Date.now()],...prefs.history.filter(x=>x[1]!==a)].slice(0,500);save();
 if(panel==='history')drawHistory()
}
function historyPanel(){
 let line=make('div','row filter'),search=make('input','box stretch'),clear=make('button','tool');
 search.type='search';search.placeholder=tr('filter');search.id='filter';search.autocomplete='off';
 clear.title=tr('clear');clear.innerHTML=icon('trash');clear.onclick=()=>show('clear');
 search.oninput=drawHistory;line.append(search,clear);$('items').append(line);
 if(!prefs.record)note(tr('disabled'));
 const past=make('div');past.id='past';$('items').append(past);drawHistory()
}
function drawHistory(){
 let q=$('filter').value.trim().toLocaleLowerCase(),past=$('past');
 const old=past.scrollTop;past.replaceChildren();
 let last='';
 for(const item of prefs.history){
  const [title,url,time]=item;
  if(q&&!(title+' '+url).toLocaleLowerCase().includes(q))continue;
  const day=dayLabel(time);
  if(day!==last){past.append(make('div','section',day));last=day}
  const row=make('div','row'),b=make('button','entry stretch'),info=make('span','clip stretch',title||host(url));
  let stamp=make('span','stamp',time?new Date(time).toLocaleTimeString(currentLanguage,{hour:'2-digit',minute:'2-digit'}):'—');
  info.append(make('small','clip',url.replace(/^https?:\/\//,'')));
  b.append(info,stamp);b.title=url;b.onclick=()=>go(url);
  let del=make('button','tool');del.innerHTML=icon('close',16);del.title=tr('delete');del.onclick=()=>{prefs.history=prefs.history.filter(v=>v!==item);save();drawHistory()};
  row.append(b,del);past.append(row)
 }
 if(!last)past.append(make('p','',q?tr('nothing'):tr('visits')));
 past.scrollTop=q?0:old
}
function clearPanel(){
 section(tr('range'));let span=0;
 const summary=make('p','note'),confirm=make('button','primary danger',tr('clear'));
 function matches(t){return span===0||t>=Date.now()-span*3600000}
 function count(){let n=prefs.history.filter(x=>matches(x[2])).length;summary.textContent=tr('count',n);confirm.disabled=!n}
 choice([[1,tr('hour')],[24,tr('day')],[168,tr('week')],[0,tr('all')]],span,v=>{span=v;count()});
 count();$('items').append(summary,confirm);
 confirm.onclick=()=>{prefs.history=prefs.history.filter(x=>!matches(x[2]));save();previous()}
}

function show(which,push=true){
 if(which!=='context'){$('panel').style.left='';$('panel').style.top=''}
 if(cleaning)return;
 if(!panel)stack=[];
 else if(push&&which!==panel&&which!=='menu'&&which!=='tabs')stack.push(panel);
 else if(push&&(which==='menu'||which==='tabs'))stack=[];
 panel=which;let box=$('items');box.replaceChildren();box.scrollTop=0;
 $('panel').dataset.page=which;
 $('goBack').hidden=!stack.length;
 $('heading').textContent=(['extensions','permissions','context'].includes(which)?({extensions:'Extensions',permissions:'Site permissions',context:'Page actions'})[which]:tr(({language:'lang',wipe:'wipeConfirm'})[which]||which));
 const line=()=>box.append(make('hr'));
 if(which==='menu'){

 entry('trash',tr('wipe'),()=>show('wipe'),tr('wipeHint'));
 entry('account',tr('google'),()=>show('google'),tr('googleApps'));
 line();entry('plus',tr('new'),()=>newTab());
 if(active().url)entry('home',tr('home'),home);
 if(active().url)entry('back',tr('back'),()=>action('back'));
 if(active().forward)entry('forward',tr('forward'),()=>action('forward'));
 line();entry('settings','Extensions',()=>show('extensions'));entry('account','Site permissions',()=>show('permissions'));
 line();entry('star',tr('stars'),()=>show('stars'));entry('history',tr('history'),()=>show('history'));
 entry('settings',tr('settings'),()=>show('settings'));
 aboutEntry();
 }else if(which==='context'){}else if(which==='extensions'){extensionPanel()
 }else if(which==='permissions'){permissionPanel()
 }else if(which==='about'){aboutPanel()
 }else if(which==='history'){historyPanel()
 }else if(which==='language'){languageMenu()
 }else if(which==='settings'){settings()
 }else if(which==='google'){google()
 }else if(which==='wipe'){wipePanel()
 }else if(which==='tabs'){
 entry('plus',tr('new'),()=>newTab());line();
 for(let a of tabs.values())entry(a.id===current?'check':'web',a.title||host(a.url)||tr('new'),()=>choose(a.id),a.url||'Tavi',()=>closeTab(a.id),a===active())
 }else if(which==='engine'){
 for(let e of Object.keys(engines))entry(e===prefs.engine?'check':'search',labelOf(e),()=>{prefs.engine=e;save();previous()})
 }else if(which==='add'){
 let f=make('form'),n=make('input','box'),u=make('input','box'),b=make('button','primary',tr('plus'));n.placeholder=tr('name');n.maxLength=30;u.placeholder=tr('site');u.required=true;u.autocapitalize='off';f.append(n,u,b);box.append(f);
 f.onsubmit=e=>{e.preventDefault();let url=target(u.value,false);if(!url){u.setCustomValidity(tr('badSite'));u.reportValidity();return}if(prefs.links.length<6)prefs.links.push([n.value.trim()||host(url),url]);save();quick();hide()};u.oninput=()=>u.setCustomValidity('')
 }else if(which==='clear'){
 clearPanel()
 }else{
 let list=prefs[which];if(which==='links'&&list.length<6)entry('plus',tr('add'),()=>show('add'));
 if(!list.length)box.append(make('p','',which==='stars'?tr('emptyStars'):tr('empty')));

 list.forEach(([name,url],i)=>entry('web',labelOf(name,url),()=>go(url),host(url),()=>{list.splice(i,1);save();quick();show(which)}))
 }
 render()
}
function theme(){prefs.mode=prefs.dark?'light':'dark';save();hide()}
function keyboard(key){
 if(key==='escape'){if(panel)previous();else if(document.activeElement===$('url')){$('url').blur();render()}else if(active().busy)action('stop')}
 if(key==='systemback'){if(panel)previous();else if(active().url)action('back');else if(tabs.size>1)closeTab(current);else window.close()}
 if(key==='l'){hide();$('url').focus();$('url').select()}
 if(key==='t')newTab();if(key==='w')closeTab(current);if(key==='d')bookmark();if(key==='h')show('history');if(key==='r'&&active().url)action('reload');if(key==='back'||key==='forward')action(key);
 if(key==='next'){let ids=[...tabs.keys()];choose(ids[(ids.indexOf(current)+1)%ids.length])}
}
for(let [id,k,fn] of [['new','plus',()=>newTab()],['back','back',()=>action('back')],['forward','forward',()=>action('forward')],['reload','reload',()=>action(active().busy?'stop':'reload')],['star','star',bookmark],['menu','menu',()=>panel==='menu'?hide():show('menu')],['dismiss','close',hide],['toggle','moon',theme]]){$(id).innerHTML=icon(k);$(id).onclick=fn}
$('profile').innerHTML=googleLogo+'<span>Google</span>';
$('profile').onclick=()=>show('google');
$('historyBtn').innerHTML=icon('history');$('historyBtn').onclick=()=>show('history');
$('settingsBtn').innerHTML=icon('settings');$('settingsBtn').onclick=()=>show('settings');
$('goBack').innerHTML=icon('back');$('goBack').onclick=previous;
systemDark.addEventListener('change',()=>{if(ready)render()});
$('symbol').innerHTML=icon('warn',42);$('retry').onclick=()=>go(active().url);$('errHome').onclick=home;
$('count').onclick=()=>panel==='tabs'?hide():show('tabs');$('veil').onclick=e=>{if(e.target===$('veil'))hide()};
$('lens').innerHTML=icon('search',22);document.querySelector('.go').innerHTML=icon('forward',22);
$('address').onsubmit=e=>{e.preventDefault();go($('url').value)};$('search').onsubmit=e=>{e.preventDefault();go($('query').value)};
$('url').onfocus=()=>{$('url').select()};$('url').onblur=()=>{$('url').value=active()?.url||''};

let activeSignIn=null;
function signInSetting(){
 if(!prefs.signin)cancelSignIn();
 Services.prefs.setBoolPref('dom.security.credentialmanagement.identity.enabled',!!prefs.signin)
}
function cancelSignIn(browser=null){
 if(activeSignIn&&(!browser||browser===activeSignIn.browser))activeSignIn.finish(-1)
}
function renderSignIn(){
 if(activeSignIn&&!activeSignIn.valid())cancelSignIn()
}
function identityHost(provider){
 const u=new URL(provider.configURL);
 if(u.protocol!=='https:'||u.username||u.password)throw Error('Invalid identity provider');
 return u.host
}
function identityPrompt(ctx,provider,items){
 const browser=ctx.top.embedderElement;
 const global=ctx.currentWindowGlobal,topGlobal=ctx.top.currentWindowGlobal;
 const valid=()=>prefs.signin&&!panel&&!cleaning&&views.get(current)?.browser===browser&&
     ctx.currentWindowGlobal===global&&ctx.top.currentWindowGlobal===topGlobal&&browser?.currentURI?.scheme==='https';
 if(!valid()||activeSignIn||!items.length||ctx!==ctx.top)throw new DOMException('Unavailable','NotAllowedError');
 const host=browser.currentURI.asciiHost,brand=provider==='accounts.google.com'?'Google':provider;
 return new Promise((resolve,reject)=>{
  const box=$('signInHint'),list=$('signInList'),yes=$('signInYes'),no=$('signInNo');
  let index=-1,armed=false,timer,deadline;
  function finish(answer){
   if(activeSignIn?.finish!==finish)return;
   clearTimeout(timer);clearTimeout(deadline);
   const confirmed=answer>=0&&armed&&valid();
   activeSignIn=null;yes.onclick=no.onclick=null;box.hidden=true;list.replaceChildren();
   $('signInOrigin').textContent=$('signInNotice').textContent=$('signInTitle').textContent='';
   if(confirmed)resolve(answer);else reject(new DOMException('Cancelled','NotAllowedError'))
  }
  activeSignIn={finish,browser,valid,ctx};
  $('signInOrigin').textContent=host;
  $('signInMark').innerHTML=brand==='Google'?googleLogo:icon('web',26);
  $('signInTitle').textContent=provider?tr('signWith',brand):tr('provider');
  $('signInNotice').textContent=provider?tr('disclose',provider):tr('chooseId');
  yes.textContent=tr(provider?'acceptLogin':'next');yes.disabled=true;
  no.textContent=tr('notNow');no.onclick=()=>finish(-1);
  yes.onclick=()=>{if(armed&&index>=0)finish(index)};
  list.replaceChildren();
  for(const [i,labels] of items.entries()){
   const button=make('button','idChoice');
   button.setAttribute('aria-pressed','false');
   const title=make('bdi','',labels[0]||labels[1]||'—');
   button.append(title);
   if(labels[1]&&labels[0])button.append(make('bdi','',labels[1]));
   button.onclick=()=>{
    for(const item of list.children)item.setAttribute('aria-pressed',String(item===button));
    index=i;yes.disabled=!armed
   };
   list.append(button)
  }
  box.hidden=false;no.focus();
  timer=setTimeout(()=>{armed=true;yes.disabled=index<0},450);
  deadline=setTimeout(()=>finish(-1),120000)
 })
}
window.TaviIdentity=Object.freeze({
 chooseProvider(ctx,providers){return identityPrompt(ctx,'',providers.map(p=>[identityHost(p)]))},
 chooseAccount(ctx,provider,accounts){
  return identityPrompt(ctx,identityHost(provider),accounts.map(a=>[a.name,a.email||a.username||a.tel]))
 },
 cancel(ctx){if(activeSignIn?.ctx===ctx)cancelSignIn()}
});

const {AddonManager}=ChromeUtils.importESModule('resource://gre/modules/AddonManager.sys.mjs');
function extensionPanel(){
 const items=$('items');
 entry('plus','Install .xpi',async()=>{
  try{
   const picker=Components.classes['@mozilla.org/filepicker;1'].createInstance(Ci.nsIFilePicker);
   picker.init(window.browsingContext,'Choose a Firefox extension',Ci.nsIFilePicker.modeOpen);
   picker.appendFilter('Firefox extensions','*.xpi');
   const result=await new Promise(resolve=>picker.open(resolve));
   if(result!==Ci.nsIFilePicker.returnOK)return;
   const install=await AddonManager.getInstallForFile(picker.file);
   if(!install)return toast('Invalid extension');
   show('extensions');
   entry('check','Confirm installation of '+install.name,async()=>{
    try{await install.install();show('extensions')}catch(e){toast(String(e))}
   },install.addon?.userPermissions?.permissions?.join(', ')||'Review permissions on the extension website before installing');
  }catch(e){toast(String(e))}
 });
 AddonManager.getAddonsByTypes(['extension']).then(addons=>{
  if(panel!=='extensions'||items!==$('items'))return;
  for(const addon of addons){
   if(addon.isSystem||addon.isBuiltin)continue;
   entry('settings',addon.name,async()=>{
    try{if(addon.userDisabled)await addon.enable();else await addon.disable();show('extensions')}catch(e){toast(String(e))}
   },addon.isActive?'Enabled · click to disable':'Disabled · click to enable',async()=>{
    try{await addon.uninstall();show('extensions')}catch(e){toast(String(e))}
   })
  }
 }).catch(e=>toast(String(e)))
}
function permissionPanel(){
 const url=active()?.url;
 if(!url?.startsWith('https://')){note('Open an HTTPS site to manage its permissions.');return}
 const principal=Services.scriptSecurityManager.createContentPrincipal(Services.io.newURI(url),{});
 note(principal.origin);
 for(const [type,label] of [['camera','Camera'],['microphone','Microphone'],['desktop-notification','Notifications'],['geo','Location']]){
  section(label);
  const value=Services.perms.testPermissionFromPrincipal(principal,type);
  choice([[0,'Ask'],[1,'Allow'],[2,'Block']],value,v=>{
   if(v===0)Services.perms.removeFromPrincipal(principal,type);
   else Services.perms.addFromPrincipal(principal,type,v)
  })
 }
}
let gameFrame=0;
function stopGame(){
 cancelAnimationFrame(gameFrame);gameFrame=0;
 $('offlineGame').hidden=true;
}
$('playOffline').onclick=()=>{
 const canvas=$('offlineGame'),ctx=canvas.getContext('2d');
 if(gameFrame){stopGame();return}
 canvas.hidden=false;canvas.tabIndex=0;canvas.focus();
 let y=130,velocity=0,score=0,obstacles=[],elapsed=0,last=0,alive=true;
 function reset(){y=130;velocity=-230;score=0;obstacles=[];elapsed=0;alive=true;last=0}
 function flap(){if(!alive)reset();else velocity=-230}
 canvas.onclick=flap;
 canvas.onkeydown=e=>{if(e.code==='Space'){e.preventDefault();flap()}};
 reset();
 function frame(time){
  if($('error').hidden||!canvas.isConnected){stopGame();return}
  const dt=last?Math.min((time-last)/1000,.04):0;last=time;
  if(alive){
   velocity+=650*dt;y+=velocity*dt;elapsed+=dt;
   if(elapsed>1.7||!obstacles.length){obstacles.push({x:490,gap:55+Math.random()*125,passed:false});elapsed=0}
   for(const o of obstacles){
    o.x-=145*dt;
    if(o.x+42<85&&!o.passed){score++;o.passed=true}
    if(o.x<99&&o.x+42>71&&(y-10<o.gap||y+10>o.gap+85))alive=false
   }
   obstacles=obstacles.filter(o=>o.x>-45);
   if(y<10||y>270)alive=false
  }
  ctx.fillStyle='white';ctx.fillRect(0,0,480,280);
  ctx.fillStyle='black';
  for(const o of obstacles){ctx.fillRect(o.x,0,42,o.gap);ctx.fillRect(o.x,o.gap+85,42,280-o.gap-85)}
  ctx.beginPath();ctx.moveTo(70,y);ctx.lineTo(85,y-11);ctx.lineTo(100,y);ctx.lineTo(85,y+11);ctx.fill();
  ctx.fillStyle='white';ctx.fillRect(88,y-5,4,4);
  ctx.fillStyle='black';ctx.font='bold 18px sans-serif';ctx.fillText(String(score),12,24);
  if(!alive)ctx.fillText('Click or Space to restart',130,140);
  gameFrame=requestAnimationFrame(frame)
 }
 gameFrame=requestAnimationFrame(frame)
};
window.addEventListener('contextmenu',event=>{
 if(event.defaultPrevented||event.target.closest('browser'))return;
 event.preventDefault();
 show('context');
 const menu=$('panel');
 menu.style.left=Math.max(0,Math.min(event.clientX,window.innerWidth-menu.offsetWidth-8))+'px';
 menu.style.top=Math.max(0,Math.min(event.clientY,window.innerHeight-menu.offsetHeight-8))+'px';
 const field=event.target;
 entry('manual','Copy',()=>{field.focus();goDoCommand('cmd_copy');hide()});
 entry('manual','Paste',()=>{field.focus();goDoCommand('cmd_paste');hide()});
 entry('reload','Reload',()=>{hide();action('reload')});
 entry('plus','New tab',()=>{hide();newTab()});
 entry('settings','Extensions',()=>show('extensions'));
 entry('account','Site permissions',()=>show('permissions'));
},false);

const views=new Map();
const statePath=PathUtils.join(PathUtils.profileDir,'tavi.json');
let writes=Promise.resolve(), cleaning=false, toastTimer;
function toast(text,ms=3800){
 clearTimeout(toastTimer);
 $('toast').textContent=text;$('toast').hidden=false;
 toastTimer=setTimeout(()=>$('toast').hidden=true,ms)
}
function save(){
 const text=JSON.stringify(prefs), language=prefs.lang;
 writes=writes.catch(()=>{}).then(async()=>{await IOUtils.writeUTF8(statePath,text,{tmpPath:statePath+'.tmp'});await IOUtils.writeUTF8(PathUtils.join(PathUtils.profileDir,'language.txt'),language)});
 writes.catch(()=>toast(tr('saveError')));
 return writes
}
function googleSite(index){
 const sites=['accounts.google.com/AccountChooser','mail.google.com/','www.youtube.com/','drive.google.com/','myaccount.google.com/','www.google.com/','calendar.google.com/'];
 if(sites[index])go('https://'+sites[index])
}
function zoom(value){
 for(const v of views.values())v.browser.browsingContext.fullZoom=value/100
}
function drop(id){
 const v=views.get(id);
 if(!v)return;
 cancelSignIn(v.browser);views.delete(id);
 try{v.browser.removeProgressListener(v.listener);v.browser.stop()}catch{}
 v.browser.remove()
}
function mount(id,info=null,name=''){
 const browser=document.createXULElement('browser');
 browser.setAttribute('type','content');
 browser.setAttribute('remote','true');
 browser.setAttribute('maychangeremoteness','true');
 browser.setAttribute('messagemanagergroup','browsers');
 browser.setAttribute('flex','1');
 if(info)browser.openWindowInfo=info;
 if(name)browser.setAttribute('name',name);
 $('deck').append(browser);
 const v={browser,visible:null,listener:null};
 views.set(id,v);
 const t=tabs.get(id);
 const alive=()=>!cleaning&&views.get(id)===v;
 function update(location=null,done=false){
  if(!alive())return;
  const u=location?.spec||browser.currentURI?.spec;
  if(u==='about:blank'&&location&&t.url&&!t.busy){t.url='about:blank';t.title=''}
  if(u&&u!=='about:blank'){
   t.url=u;
   t.title=(browser.contentTitle||'').slice(0,200);
   if(done&&!t.error&&valid(u))recordVisit(u,t.title)
  }
  t.back=browser.canGoBack;t.forward=browser.canGoForward;
  if(id===current)render()
 }
 const P=Ci.nsIWebProgressListener;
 v.listener={
  QueryInterface:ChromeUtils.generateQI(["nsIWebProgressListener","nsISupportsWeakReference"]),
  onLocationChange(progress,req,uri,flags){
   if(!alive()||!progress.isTopLevel)return;
   if(flags&P.LOCATION_CHANGE_ERROR_PAGE){
    t.error=browser.securityUI?.secInfo?'tls':'load';t.busy=false;
   }else t.error='';
   update(uri,!!(flags&P.LOCATION_CHANGE_SAME_DOCUMENT))
  },
  onStateChange(progress,req,flags,status){
   if(!alive()||!progress.isTopLevel||!(flags&P.STATE_IS_NETWORK))return;
   if(flags&P.STATE_START){cancelSignIn(browser);t.busy=true;t.error=''}
   if(flags&P.STATE_STOP)t.busy=false;
   update(null,!!(flags&P.STATE_STOP)&&Components.isSuccessCode(status))
  },
  onStatusChange(){},onProgressChange(){},onSecurityChange(){},onContentBlockingEvent(){}
 };
 browser.addProgressListener(v.listener,Ci.nsIWebProgress.NOTIFY_ALL);
 browser.browsingContext.fullZoom=prefs.zoom/100;
 browser.addEventListener('DOMTitleChanged',()=>update());
 browser.addEventListener('DOMWindowClose',ev=>{
   if(ev.isTrusted&&alive()){ev.preventDefault();closeTab(id)}
 });
 browser.addEventListener('oop-browser-crashed',()=>{
  if(!alive())return;drop(id);t.busy=false;t.error='crash';render()
 });
 return browser
}
function navigate(id,u,principal=null,options={}){
 const t=tabs.get(id);
 if(!t||cleaning||(!valid(u)&&!u.startsWith('file://')))return;
 panel='';stack=[];document.activeElement?.blur();$('items').replaceChildren();$('query').value='';
 Object.assign(t,{url:u,title:'',error:'',busy:true});
 try{
  const b=views.get(id)?.browser||mount(id);
  render();
  b.loadURI(Services.io.newURI(u),{...options,triggeringPrincipal:principal||Services.scriptSecurityManager.getSystemPrincipal()});
  b.focus()
 }catch(err){
  console.error(err);t.busy=false;t.error='load';render()
 }
}
function popup(uri,info,principal,params={},name=''){
 if(cleaning||(uri&&!valid(uri.spec))||(!principal&&uri))return null;
 newTab();
 const id=current;active().url='about:blank';
 const b=mount(id,info,name);
 render();
 if(uri)navigate(id,uri.spec,principal,params);
 return b
}
const domWindow={
 QueryInterface:ChromeUtils.generateQI(['nsIBrowserDOMWindow']),
 get tabCount(){return tabs.size},
 canClose(){return !cleaning},
 createContentWindow(uri,info){return popup(null,info)?.browsingContext||null},
 openURI(uri,info,where,flags,principal,policyContainer){
  return popup(uri,info,principal,{policyContainer})?.browsingContext||null
 },
 createContentWindowInFrame(uri,params,where,flags,name){
  return popup(null,params.openWindowInfo,null,{},name)
 },
 openURIInFrame(uri,params,where,flags,name){
  return popup(uri,params.openWindowInfo,params.triggeringPrincipal,{referrerInfo:params.referrerInfo,policyContainer:params.policyContainer},name)
 }
};

function wipePanel(){
 note(tr('wipeText'));
 note(tr('keep'));
 const yes=make('button','primary danger',tr('erase'));
 const no=make('button','primary cancel',tr('cancel'));
 yes.id='confirmWipe';yes.onclick=wipe;no.onclick=hide;
 $('items').append(yes,no);no.focus()
}
async function wipe(){
 if(cleaning||panel!=='wipe')return;
 cleaning=true;
 $('head').inert=true;$('goBack').hidden=$('dismiss').hidden=true;
 $('items').replaceChildren();$('heading').textContent=tr('clearing');
 let ok=false;
 try{
  for(const id of [...views.keys()])drop(id);
  tabs.clear();current=0;stack=[];
  prefs.history=[];
  for(const field of [$('url'),$('query')]){
   field.blur();field.value='';
   try{field.editor?.clearUndoRedo()}catch{}
  }
  const persisted=save();
  const result=await new Promise(resolve=>Services.clearData.deleteData(Ci.nsIClearDataService.CLEAR_ALL,resolve));
  const {FormHistory}=ChromeUtils.importESModule("resource://gre/modules/FormHistory.sys.mjs");
  await FormHistory.update({op:'remove'});
  await persisted;
  Services.obs.notifyObservers(null,'browser:purge-session-history');
  ok=result===0;
  if(!ok)console.error('Tavi: failed cleanup flags',result)
 }catch(err){console.error(err)}
 finally{
  $('head').inert=false;$('dismiss').hidden=false;
  cleaning=false;panel='';newTab();
  toast(ok?tr('done'):tr('incomplete'),6500)
 }
 return ok
}
$('home').onclick=home;
$('wipe').innerHTML=icon('trash',21);$('wipe').onclick=()=>show('wipe');
window.addEventListener('close',e=>{if(cleaning)e.preventDefault()});
window.addEventListener('keydown',e=>{
 if(cleaning){e.preventDefault();return}
 let key='';
 if(e.ctrlKey&&!e.altKey){
  if(e.code==='Delete'&&e.shiftKey)key='wipe';
  else if(!e.shiftKey)key=({KeyL:'l',KeyT:'t',KeyW:'w',KeyD:'d',KeyH:'h',KeyR:'r',Tab:'next'})[e.code];
 }
 if(e.altKey)key=({ArrowLeft:'back',ArrowRight:'forward',Home:'home'})[e.code];
 if(e.key==='Escape'&&activeSignIn){cancelSignIn();e.preventDefault();return}
 if(e.key==='Escape')key='escape';
 if(e.key==='F5')key='r';
 if(!key)return;
 e.preventDefault();e.stopPropagation();
 if(key==='wipe')show('wipe');else if(key==='home')home();else keyboard(key)
},true);
function initialURLs(){
 const first=window.arguments?.[0],arr=[];
 if(typeof first==='string')arr.push(first);
 else if(first){
  try{
   const a=first.QueryInterface(Ci.nsIArray);
   for(let i=0;i<a.length;i++)arr.push(a.queryElementAt(i,Ci.nsISupportsString).data)
  }catch{if(first.data)arr.push(first.data)}
 }
 return arr.filter(u=>valid(u)||u.startsWith('file://'))
}
function dispatchURLs(urls){
 if(cleaning)return;
 if(!urls.length)newTab();
 for(const url of urls){newTab();navigate(current,url)}
 window.focus()
}
async function boot(){
 if(Services.appinfo.OS==='WINNT'){
  try{
   const launcher=Services.dirsvc.get('XREExeF',Ci.nsIFile).parent.parent;
   launcher.append('Tavi.exe');
   Cc['@mozilla.org/windows-ui-utils;1'].getService(Ci.nsIWindowsUIUtils).setWindowIconFromExe(window,launcher.path,0)
  }catch{}
 }
 const urls=initialURLs();
 const other=[...Services.wm.getEnumerator('tavi:main')].find(w=>w!==window&&!w.closed&&w.acceptTavi);
 if(other){other.acceptTavi(urls);window.close();return}
 const pending=[];
 window.acceptTavi=u=>ready?dispatchURLs(u):pending.push(u);
 window.browserDOMWindow=domWindow;
 try{
  if(await IOUtils.exists(statePath)){
   const p=await IOUtils.readJSON(statePath);
   if(p&&Object.hasOwn(engines,p.engine)&&['links','stars','history'].every(k=>Array.isArray(p[k]))){
    prefs={...prefs,...p};
    for(const k of ['links','stars','history'])prefs[k]=prefs[k].filter(x=>Array.isArray(x)&&typeof x[0]==='string'&&x[0]&&typeof x[1]==='string'&&valid(x[1]));
    if(![85,100,115,130,150].includes(prefs.zoom))prefs.zoom=100
   }
  }
 }catch(e){console.error(e);toast(tr('loadError'))}
 if(!Services.prefs.getBoolPref('tavi.gpuMigrationDone',false)){
  for(const key of ['gfx.webrender.software','layers.acceleration.disabled','media.hardware-video-decoding.enabled']){
   if(Services.prefs.prefHasUserValue(key))Services.prefs.clearUserPref(key);
  }
  Services.prefs.setBoolPref('tavi.gpuMigrationDone',true);
 }
 configureLocale();signInSetting();applyMotion();ready=true;quick();dispatchURLs(urls);
 for(const u of pending)dispatchURLs(u);
}
window.addEventListener('load',()=>boot().catch(error=>{console.error(error);toast(String(error),30000)}),{once:true});

function applyMotion(){
 document.documentElement.dataset.motion=prefs.motion||'system';
}
window.taviPermission=async(browser,principal,keys)=>{
 const stillHere=()=>views.get(current)?.browser===browser &&
   browser.contentPrincipal?.equals(principal) &&
   principal.URI?.scheme==='https';
 if(!stillHere())return false;
 const states=keys.map(key=>Services.perms.testExactPermissionFromPrincipal(principal,key));
 if(states.includes(2))return false;
 if(states.every(state=>state===1))return true;
 const label={geo:'Location','desktop-notification':'Notifications',camera:'Camera',microphone:'Microphone'};
 return Services.prompt.confirm(window,'Tavi · Site permissions',
   principal.originNoSuffix+'\n\n'+keys.map(key=>label[key]).join(' + ')) && stillHere();
};
window.taviPageMenu=(browser,context,selection)=>{
 if(views.get(current)?.browser!==browser)return;
 show('context');
 const copy=text=>Components.classes['@mozilla.org/widget/clipboardhelper;1']
   .getService(Ci.nsIClipboardHelper).copyString(text);
 const link=valid(context.linkURL||'');
 if(link){
  entry('plus','Open link in new tab',()=>{hide();newTab(link)});
  entry('manual','Copy link',()=>{copy(link);hide()});
 }
 const selected=selection?.fullText;
 if(selected)entry('manual','Copy',()=>{copy(selected);hide()});
 entry('back','Back',()=>{hide();action('back')});
 entry('reload','Reload',()=>{hide();action('reload')});
 entry('account','Site permissions',()=>show('permissions'));
 const menu=$('panel'),scale=devicePixelRatio;
 const x=context.screenXDevPx/scale-window.mozInnerScreenX;
 const y=context.screenYDevPx/scale-window.mozInnerScreenY;
 menu.style.left=Math.max(0,Math.min(x,innerWidth-menu.offsetWidth-8))+'px';
 menu.style.top=Math.max(0,Math.min(y,innerHeight-menu.offsetHeight-8))+'px';
};
const mediaWidget=make('aside','mediaWidget');
mediaWidget.hidden=true;
const mediaTitle=make('strong'),mediaButtons=make('div','row');
mediaWidget.append(mediaTitle,mediaButtons);document.body.append(mediaWidget);
let player=null,dismissedPlayer=null;
for(const [label,command] of [['−10 s','seekBackward'],['Pause','pause'],['Play','play'],['+10 s','seekForward'],['×','stop']]){
 const button=make('button','tool',label);
 button.onclick=()=>{
  if(!player)return;
  try{if(command.startsWith('seek'))player[command]?.(10);else player[command]?.()}catch(e){console.error(e)}
  if(command==='stop'){dismissedPlayer=player;mediaWidget.hidden=true}
 };
 mediaButtons.append(button)
}
setInterval(()=>{
 let candidate=null;
 for(const {browser} of views.values()){
  const controller=browser.browsingContext?.mediaController;
  if(controller?.playbackState==='playing'){candidate=controller;break}
 }
 if(candidate && candidate!==dismissedPlayer)player=candidate;
 if(!candidate)dismissedPlayer=null;
 if(!player || ![...views.values()].some(({browser})=>browser.browsingContext?.mediaController===player) || player===dismissedPlayer){mediaWidget.hidden=true;return}
 try{mediaTitle.textContent=player.getMetadata?.()?.title||'Now playing'}catch{mediaTitle.textContent='Now playing'}
 mediaWidget.hidden=false;
},500);
