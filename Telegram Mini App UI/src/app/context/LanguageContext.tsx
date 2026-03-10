import React, { createContext, useContext, useState } from "react";

export type Language = "KZ" | "RU" | "EN";

interface Translations {
  home: string;
  search: string;
  map: string;
  aiChat: string;
  profile: string;
  notifications: string;
  newArrivals: string;
  upcomingEvents: string;
  seeAll: string;
  searchPlaceholder: string;
  askAI: string;
  mainBranches: string;
  autonomousLibraries: string;
  openStatus: string;
  closedStatus: string;
  call: string;
  route: string;
  selfServiceGuide: string;
  activeLoans: string;
  readingHistory: string;
  preferences: string;
  faqTitle: string;
  faqList: { q: string, a: string }[];
  howToRegister: string;
  extendBook: string;
  lostBook: string;
  aiGreeting: string;
  closureAlert: string;
  closureNotice: string;
  filterByDistrict: string;
  allDistricts: string;
  daysLeft: string;
  genres: string;
  filterGenre: string;
  filterLanguage: string;
  available: string;
  unavailable: string;
  typeMessage: string;
  greetingMorning: string;
  greetingAfternoon: string;
  greetingEvening: string;
  libraryNetwork: string;
  aiLibrarian: string;
  aiLibrarianDesc: string;
  booksFound: string;
  noResults: string;
  totalLibraries: string;
  totalBooks: string;
  totalMembers: string;
  reserveBook: string;
  aboutBook: string;
  findInLibraries: string;
  yearStat: string;
  ratingStat: string;
  genreStat: string;
  itemsAvailable: string;
  trending: string;
  peopleReading: string;
  aiDisclaimer: string;
  reportError: string;
  bugReportTitle: string;
  yourEmail: string;
  describeProblem: string;
  sendReport: string;
  reportSuccess: string;
  // New keys for missing translations
  booksRead: string;
  booksCount: string;
  due: string;
  returnSoon: string;
  booksCompleted: string;
  overdue: string;
  extend: string;
  ago: string;
  hoursAgo: string;
  daysAgo: string;
  notifDue: string;
  notifMeetup: string;
  notifClosure: string;
  eventMeetup: string;
  eventMeetupDesc: string;
  eventReadingClub: string;
  eventReadingClubDesc: string;
  eventKids: string;
  eventKidsDesc: string;
  eventHistory: string;
  eventHistoryDesc: string;
  totalAutonomous: string;
  inStock: string;
  outOfStock: string;
  level: string;
  returnedOn: string;
  daysLate: string;
  adminPanel: string;
  controlCenter: string;
  pastBookTitle: string;
  saving: string;
  deleting: string;
  savedSuccess: string;
  deletedSuccess: string;
  errorOccurred: string;
  serverError: string;
  addNewBook: string;
  titleLabel: string;
  authorLabel: string;
  genreLabel: string;
  yearLabel: string;
  saveBtn: string;
  manageList: string;
  booksUnit: string;
  showingFirst10: string;
  addNewEvent: string;
  eventTitlePlaceholder: string;
  detailsPlaceholder: string;
  publishBtn: string;
  sendPush: string;
  notifTextPlaceholder: string;
  pushDesc: string;
  sendBtn: string;
  today: string;
  eventPassed: string;
  noNewBooks: string;
  noUpcomingEvents: string;
  comingSoon: string;
  onlineStatus: string;
  aiErrorMessage: string;
  aiBusyMessage: string;
  myTicket: string;
  readerTicket: string;
  scanQR: string;
  achievements: string;
  extensionSent: string;
  extensionError: string;
  firstBookBadge: string;
  activeReaderBadge: string;
  top100Badge: string;
  punctualBadge: string;
  reviews: string;
  addReview: string;
  writeReview: string;
  postReview: string;
  noReviews: string;
  reviewPlaceholder: string;
  audioReview: string;
  listeningNow: string;
  addToMyList: string;
  savedToList: string;
  removedFromList: string;
  electronicLibrary: string;
  digitalResources: string;
  readNow: string;
  download: string;
  fileSize: string;
  categoryScience: string;
  categoryLiterature: string;
  categoryArt: string;
  categoryMagazine: string;
  continueReading: string;
  howToUseSelfService: string;
  instruction: string;
  scanReaderTicket: string;
  nfcSupport: string;
  stepPlaceBook: string;
  stepFollowScreen: string;
}

const translations: Record<Language, Translations> = {
  EN: {
    home: "Home",
    search: "Search",
    map: "Map",
    aiChat: "AI Chat",
    profile: "Profile",
    notifications: "Notifications",
    newArrivals: "New Books",
    upcomingEvents: "Upcoming Events",
    seeAll: "See All",
    searchPlaceholder: "Search by title or author...",
    askAI: "Ask AI for Recommendations",
    mainBranches: "Libraries",
    autonomousLibraries: "Autonomous libraries",
    openStatus: "Open",
    closedStatus: "Closed",
    call: "Call",
    route: "Route in 2GIS",
    selfServiceGuide: "How to use self-service stations",
    activeLoans: "Active Loans",
    readingHistory: "Reading History",
    preferences: "Genre Subscriptions",
    faqTitle: "Frequently Asked Questions",
    faqList: [
      { q: "How to register as a reader?", a: "You can register at any branch of the Astana Library Network by presenting your ID card. Registration is free and takes about 10 minutes." },
      { q: "How to extend book loan?", a: "Books can be extended twice if there are no other reservations. You can do this via the Mini App, by phone, or in person." },
      { q: "What to do if I lost a book?", a: "If you lose a book, you must replace it with the same edition or pay the current market value. Please contact your library branch immediately." },
      { q: "Are libraries open on weekends?", a: "Most main branches are open on Saturdays from 10:00 to 18:00. Sundays are usually holidays. Check the Map tab for specific branch hours." }
    ],
    howToRegister: "How to register?",
    extendBook: "Extend a book",
    lostBook: "Lost a book?",
    aiGreeting: "Hello! I'm your AI Librarian. How can I help you today?",
    closureAlert: "⚠️ Branch #3 (Alatau) is closed for sanitary day on Feb 26.",
    closureNotice: "Branch Closure Notice",
    filterByDistrict: "Filter by District",
    allDistricts: "All Districts",
    daysLeft: "days left",
    genres: "Genres",
    filterGenre: "Genre",
    filterLanguage: "Language",
    available: "Available",
    unavailable: "On Loan",
    typeMessage: "Type a message...",
    greetingMorning: "Good morning,",
    greetingAfternoon: "Good afternoon,",
    greetingEvening: "Good evening,",
    libraryNetwork: "Astana Libraries",
    aiLibrarian: "Ayim - AI Librarian",
    aiLibrarianDesc: "Get personalized book recommendations",
    booksFound: "books found",
    noResults: "No books found for this query",
    totalLibraries: "34 Main Libraries",
    totalBooks: "Books",
    totalMembers: "Members",
    totalAutonomous: "20 Autonomous points",
    reserveBook: "Reserve Book",
    aboutBook: "About this book",
    findInLibraries: "Find in Libraries",
    yearStat: "Year",
    ratingStat: "Rating",
    genreStat: "Genre",
    itemsAvailable: "items available",
    trending: "Trending Books",
    peopleReading: "People are reading right now",
    aiDisclaimer: "AI can make mistakes. Check important information.",
    reportError: "Found a mistake?",
    bugReportTitle: "Report a Problem",
    yourEmail: "Your Email",
    describeProblem: "Describe the issue...",
    sendReport: "Send Report",
    reportSuccess: "Thank you! Your report has been sent.",
    booksRead: "books read",
    booksCount: "books",
    due: "Due",
    returnSoon: "Return soon!",
    booksCompleted: "books completed",
    overdue: "Debt / Overdue",
    extend: "Extend",
    ago: "ago",
    hoursAgo: "h ago",
    daysAgo: "d ago",
    notifDue: "Your book 'Dune' is due in 3 days",
    notifMeetup: "Author meetup with A. Nurpeisov tomorrow at 18:00",
    notifClosure: "Branch #3 closed for sanitary day Feb 26",
    eventMeetup: "Author Meet & Greet",
    eventMeetupDesc: "Nurlan Abenov in person",
    eventReadingClub: "Winter Reading Club",
    eventReadingClubDesc: "Discussion: 'The Road'",
    eventKids: "Kids Story Hour",
    eventKidsDesc: "Ages 5-10 welcome",
    eventHistory: "History Lecture",
    eventHistoryDesc: "Ancient Silk Road",
    inStock: "In Stock",
    outOfStock: "Out of Stock",
    level: "Level",
    returnedOn: "Returned on",
    daysLate: "days late",
    adminPanel: "Admin Panel",
    controlCenter: "Control Center",
    pastBookTitle: "Past Book Title",
    saving: "Saving...",
    deleting: "Deleting...",
    savedSuccess: "Saved successfully!",
    deletedSuccess: "Deleted successfully!",
    errorOccurred: "An error occurred",
    serverError: "Server error",
    addNewBook: "Add New Book",
    titleLabel: "Title",
    authorLabel: "Author",
    genreLabel: "Genre",
    yearLabel: "Year",
    saveBtn: "Save",
    manageList: "Manage List",
    booksUnit: "books",
    showingFirst10: "Showing first 10 books...",
    addNewEvent: "Add New Event",
    eventTitlePlaceholder: "Event Title...",
    detailsPlaceholder: "Details...",
    publishBtn: "Publish",
    sendPush: "Send Push Notification",
    notifTextPlaceholder: "Message text...",
    pushDesc: "This message will be sent to all users via n8n.",
    sendBtn: "Send",
    today: "Today",
    eventPassed: "Passed",
    noNewBooks: "No new books available",
    noUpcomingEvents: "No upcoming events",
    comingSoon: "Coming soon",
    onlineStatus: "Online · Astana Library Network",
    aiErrorMessage: "I'm sorry, I couldn't process that.",
    aiBusyMessage: "System busy. Please try again later.",
    myTicket: "My Ticket",
    readerTicket: "Reader's Ticket",
    scanQR: "Scan this QR at the library entrance or self-service station.",
    achievements: "Achievements",
    extensionSent: "Extension request sent!",
    extensionError: "Could not extend. Contact library.",
    firstBookBadge: "First Book",
    activeReaderBadge: "Active Reader",
    top100Badge: "Top 100",
    punctualBadge: "Punctual",
    reviews: "Reviews",
    addReview: "Add Review",
    writeReview: "Write a review",
    postReview: "Post Review",
    noReviews: "No reviews yet. Be the first to share your thoughts!",
    reviewPlaceholder: "Share your thoughts about this book...",
    audioReview: "Audio Review",
    listeningNow: "Listening to review...",
    addToMyList: "Save to List",
    savedToList: "Added to your collection!",
    removedFromList: "Removed from collection",
    electronicLibrary: "E-Library",
    digitalResources: "Digital Resources",
    readNow: "Read Now",
    download: "Download",
    fileSize: "Size",
    categoryScience: "Science",
    categoryLiterature: "Literature",
    categoryArt: "Art",
    categoryMagazine: "Magazines",
    continueReading: "Continue Reading",
    howToUseSelfService: "How to use self-service libraries?",
    instruction: "Instructions",
    scanReaderTicket: "Scan your reader ticket.",
    nfcSupport: "Works with NFC or use QR-code",
    stepPlaceBook: "Place the book in the scanning area.",
    stepFollowScreen: "Follow the instructions and take the receipt.",
  },
  RU: {
    home: "Главная",
    search: "Поиск",
    map: "Карта",
    aiChat: "ИИ Чат",
    profile: "Профиль",
    notifications: "Уведомления",
    newArrivals: "Новые книги",
    upcomingEvents: "Предстоящие события",
    seeAll: "Все",
    searchPlaceholder: "Поиск по названию или автору...",
    askAI: "Спросить ИИ-рекомендации",
    mainBranches: "Библиотеки",
    autonomousLibraries: "Автономные библиотеки",
    openStatus: "Открыто",
    closedStatus: "Закрыто",
    call: "Позвонить",
    route: "Маршрут в 2GIS",
    selfServiceGuide: "Как пользоваться станциями самообслуживания",
    activeLoans: "Текущие займы",
    readingHistory: "История чтения",
    preferences: "Подписки на жанры",
    faqTitle: "Часто задаваемые вопросы",
    faqList: [
      { q: "Как зарегистрироваться в библиотеке?", a: "Вы можете зарегистрироваться в любом филиале сети «Астана Кітапханалары», предъявив удостоверение личности. Регистрация бесплатна и занимает около 10 минут." },
      { q: "Как продлить книгу?", a: "Книги можно продлевать дважды, если на них нет брони. Это можно сделать через Мини-апп, по телефону или лично." },
      { q: "Что делать, если я потерял книгу?", a: "В случае утери книги вы должны заменить ее таким же изданием или оплатить рыночную стоимость. Пожалуйста, немедленно свяжитесь с филиалом." },
      { q: "Библиотеки работают по выходным?", a: "Большинство основных филиалов открыты по субботам с 10:00 до 18:00. Воскресенье — выходной. Рафик работы смотрите во вкладке «Карта»." }
    ],
    howToRegister: "Как зарегистрироваться?",
    extendBook: "Продлить книгу",
    lostBook: "Потерял книгу?",
    aiGreeting: "Здравствуйте! Я ваш ИИ-библиотекарь. Чем могу помочь?",
    closureAlert: "⚠️ Филиал №3 (Алатау) закрыт на санитарный день 26 февраля.",
    closureNotice: "Уведомление о закрытии филиала",
    filterByDistrict: "Фильтр по району",
    allDistricts: "Все районы",
    daysLeft: "дней осталось",
    genres: "Жанры",
    filterGenre: "Жанр",
    filterLanguage: "Язык",
    available: "Доступно",
    unavailable: "На руках",
    typeMessage: "Написать сообщение...",
    greetingMorning: "Доброе утро,",
    greetingAfternoon: "Добрый день,",
    greetingEvening: "Добрый вечер,",
    libraryNetwork: "Астана Кітапханалары",
    aiLibrarian: "Айым - ИИ",
    aiLibrarianDesc: "Получите персональные рекомендации по книгам",
    booksFound: "книг найдено",
    noResults: "По вашему запросу ничего не найдено",
    totalLibraries: "34 Библиотеки",
    totalBooks: "Книжный фонд",
    totalMembers: "Читатели",
    totalAutonomous: "20 Авт. Библиотек",
    reserveBook: "Забронировать",
    aboutBook: "О книге",
    findInLibraries: "Найти в библиотеках",
    yearStat: "Год",
    ratingStat: "Рейтинг",
    genreStat: "Жанр",
    itemsAvailable: "экземпляров доступно",
    trending: "Популярные книги",
    peopleReading: "Сейчас читают",
    aiDisclaimer: "ИИ может допускать ошибки. Проверяйте важную информацию.",
    reportError: "Заметили ошибку?",
    bugReportTitle: "Сообщить об ошибке",
    yourEmail: "Ваш Email",
    describeProblem: "Опишите проблему...",
    sendReport: "Отправить",
    reportSuccess: "Спасибо! Сообщение отправлено.",
    booksRead: "книг прочитано",
    booksCount: "книг",
    due: "Срок до",
    returnSoon: "Верните скорее!",
    booksCompleted: "книг завершено",
    overdue: "Задолженность",
    extend: "Продлить",
    ago: "назад",
    hoursAgo: "ч назад",
    daysAgo: "дн назад",
    notifDue: "Книгу 'Дюна' нужно вернуть через 3 дня",
    notifMeetup: "Встреча с А. Нурпеисовым завтра в 18:00",
    notifClosure: "Филиал №3 закрыт на сан. день 26 февраля",
    eventMeetup: "Встреча с автором",
    eventMeetupDesc: "Нурлан Абенов лично",
    eventReadingClub: "Зимний книжный клуб",
    eventReadingClubDesc: "Обсуждение: 'Дорога'",
    eventKids: "Час сказок для детей",
    eventKidsDesc: "Для детей 5-10 лет",
    eventHistory: "Лекция по истории",
    eventHistoryDesc: "Древний Шелковый путь",
    inStock: "В наличии",
    outOfStock: "Нет в наличии",
    level: "Уровень",
    returnedOn: "Возвращено",
    daysLate: "дней просрочки",
    adminPanel: "Админ панель",
    controlCenter: "Панель управления",
    pastBookTitle: "Название книги",
    saving: "Сохранение...",
    deleting: "Удаление...",
    savedSuccess: "Успешно сохранено!",
    deletedSuccess: "Успешно удалено!",
    errorOccurred: "Произошла ошибка",
    serverError: "Ошибка сервера",
    addNewBook: "Добавить новую книгу",
    titleLabel: "Название",
    authorLabel: "Автор",
    genreLabel: "Жанр",
    yearLabel: "Год",
    saveBtn: "Сохранить",
    manageList: "Управление списком",
    booksUnit: "книг",
    showingFirst10: "Показаны первые 10 книг...",
    addNewEvent: "Добавить новое событие",
    eventTitlePlaceholder: "Название события...",
    detailsPlaceholder: "Детали...",
    publishBtn: "Опубликовать",
    sendPush: "Отправить Push-уведомление",
    notifTextPlaceholder: "Текст сообщения...",
    pushDesc: "Это сообщение будет отправлено всем пользователям через n8n.",
    sendBtn: "Отправить",
    today: "Сегодня",
    eventPassed: "Прошло",
    noNewBooks: "Нет новых книг",
    noUpcomingEvents: "Нет ближайших событий",
    comingSoon: "Скоро",
    onlineStatus: "В сети · Астана Кітапханалары",
    aiErrorMessage: "Извините, я не смог обработать ваш запрос.",
    aiBusyMessage: "Система занята. Попробуйте позже.",
    myTicket: "Мой билет",
    readerTicket: "Билет читателя",
    scanQR: "Сканируйте этот QR-код при входе в библиотеку или на станции самообслуживания.",
    achievements: "Достижения",
    extensionSent: "Запрос на продление отправлен!",
    extensionError: "Не удалось продлить. Свяжитесь с библиотекой.",
    firstBookBadge: "Первая книга",
    activeReaderBadge: "Активный читатель",
    top100Badge: "Топ 100",
    punctualBadge: "Пунктуальность",
    reviews: "Отзывы",
    addReview: "Добавить отзыв",
    writeReview: "Написать отзыв",
    postReview: "Опубликовать",
    noReviews: "Отзывов пока нет. Станьте первым!",
    reviewPlaceholder: "Поделитесь своим мнением о книге...",
    audioReview: "Аудио-отзыв",
    listeningNow: "Слушаем отзыв...",
    addToMyList: "В коллекцию",
    savedToList: "Добавлено в коллекцию!",
    removedFromList: "Удалено из коллекции",
    electronicLibrary: "Э-Библиотека",
    digitalResources: "Цифровые ресурсы",
    readNow: "Читать",
    download: "Скачать",
    fileSize: "Размер",
    categoryScience: "Наука",
    categoryLiterature: "Литература",
    categoryArt: "Искусство",
    categoryMagazine: "Журналы",
    continueReading: "Продолжить чтение",
    howToUseSelfService: "Как пользоваться библиотеками самообслуживания?",
    instruction: "Инструкция",
    scanReaderTicket: "Засуньте читательский билет в сканер.",
    nfcSupport: "Работает через NFC или используйте QR-код",
    stepPlaceBook: "Поместите книгу в зону сканирования.",
    stepFollowScreen: "Следуйте инструкциям и получите чек.",
  },
  KZ: {
    home: "Басты",
    search: "Іздеу",
    map: "Карта",
    aiChat: "AI Чат",
    profile: "Профиль",
    notifications: "Хабарламалар",
    newArrivals: "Жаңа кітаптар",
    upcomingEvents: "Алдағы іс-шаралар",
    seeAll: "Барлығы",
    searchPlaceholder: "Атауы немесе авторы бойынша іздеу...",
    askAI: "AI ұсынымдарын сұрау",
    mainBranches: "Кітапханалар",
    autonomousLibraries: "Автономды кітапханалар",
    openStatus: "Ашық",
    closedStatus: "Жабық",
    call: "Қоңырау шалу",
    route: "2GIS маршруты",
    selfServiceGuide: "Өзіне-өзі қызмет станцияларын қалай пайдалану керек",
    activeLoans: "Белсенді қарыздар",
    readingHistory: "Оқу тарихы",
    preferences: "Жанр жазылымдары",
    faqTitle: "Жиі қойылатын сұрақтар",
    faqList: [
      { q: "Кітапханаға қалай тіркелуге болады?", a: "Сіз жеке куәлігіңізді көрсете отырып, «Астана Кітапханалары» желісінің кез келген филиалына тіркеле аласыз. Тіркелу тегін және шамамен 10 минутты алады." },
      { q: "Кітапты қалай ұзартуға болады?", a: "Кітаптарды егер басқа бронь болмаса, екі рет ұзартуға болады. Мұны Мини-апп, телефон немесе жеке келу арқылы жасауға болады." },
      { q: "Кітапты жоғалтып алсам не істеймін?", a: "Кітап жоғалған жағдайда оны дәл сондай басылыммен ауыстыруыңыз немесе нарықтық құнын төлеуіңіз керек. Тезірек кітапхана филиалына хабарласыңыз." },
      { q: "Кітапханалар демалыс күндері жұмыс істей ме?", a: "Негізгі филиалдардың көбі сенбі күні сағат 10:00-ден 18:00-ге дейін ашық. Жексенбі — демалыс. Нақты жұмыс уақытын «Карта» бөлімінен қараңыз." }
    ],
    howToRegister: "Қалай тіркелу керек?",
    extendBook: "Кітапты ұзарту",
    lostBook: "Кітап жоғалды?",
    aiGreeting: "Сәлем! Мен сіздің AI кітапханашыңызбын. Қалай көмектесе аламын?",
    closureAlert: "⚠️ №3 филиал (Алатау) 26 ақпанда санитарлық күніне байланысты жабық.",
    closureNotice: "Бөлімшенің жабылуы туралы хабарлама",
    filterByDistrict: "Аудан бойынша сүзу",
    allDistricts: "Барлық аудандар",
    daysLeft: "күн қалды",
    genres: "Жанрлар",
    filterGenre: "Жанр",
    filterLanguage: "Тіл",
    available: "Қолжетімді",
    unavailable: "Берілген",
    typeMessage: "Хабарлама жазу...",
    greetingMorning: "Қайырлы таң,",
    greetingAfternoon: "Қайырлы күн,",
    greetingEvening: "Кеш жарық,",
    libraryNetwork: "Астана Кітапханалары",
    aiLibrarian: "Айым - Жасанды интеллект",
    aiLibrarianDesc: "Кітаптар бойынша жеке ұсыныстар алыңыз",
    booksFound: "кітап табылды",
    noResults: "Бұл сұраныс бойынша кітап табылмады",
    totalLibraries: "34 Кітапхана",
    totalBooks: "Кітап қоры",
    totalMembers: "Оқырман",
    totalAutonomous: "20 Авт. Кітапхана",
    reserveBook: "Брондау",
    aboutBook: "Кітап туралы",
    findInLibraries: "Кітапханалардан табу",
    yearStat: "Жылы",
    ratingStat: "Рейтинг",
    genreStat: "Жанр",
    itemsAvailable: "дана бар",
    trending: "Танымал кітаптар",
    peopleReading: "Қазір оқылып жатқан кітаптер",
    aiDisclaimer: "ЖИ қателесуі мүмкін. Маңызды ақпаратты тексеруді ұсынамыз.",
    reportError: "Қате байқадыңыз ба?",
    bugReportTitle: "Қате туралы хабарлау",
    yourEmail: "Сіздің Email",
    describeProblem: "Мәселені сипаттаңыз...",
    sendReport: "Жіберу",
    reportSuccess: "Рақмет! Хабарламаңыз жіберілді.",
    booksRead: "кітап оқылды",
    booksCount: "кітап",
    due: "Қайтару күні",
    returnSoon: "Жуық арада қайтарыңыз!",
    booksCompleted: "кітап аяқталды",
    overdue: "Кешіктірілген",
    extend: "Ұзарту",
    ago: "бұрын",
    hoursAgo: "сағ бұрын",
    daysAgo: "күн бұрын",
    notifDue: "'Дюна' кітабын 3 күннен кейін қайтару керек",
    notifMeetup: "Ертең 18:00-де А. Нұрпейісовпен кездесу",
    notifClosure: "№3 филиал 26 ақпанда санитарлық күнге жабық",
    eventMeetup: "Автормен кездесу",
    eventMeetupDesc: "Нұрлан Әбеновпен тікелей сұхбат",
    eventReadingClub: "Қысқы оқу клубы",
    eventReadingClubDesc: "Талқылау: 'Жол'",
    eventKids: "Балаларға ертегі сағаты",
    eventKidsDesc: "5-10 жас аралығындағы балаларға",
    eventHistory: "Тарих лекциясы",
    eventHistoryDesc: "Ежелгі Жібек жолы",
    inStock: "Қолжетімді",
    outOfStock: "Қолжетімсіз",
    level: "Деңгей",
    returnedOn: "Қайтарылды",
    daysLate: "күн кешіктірілді",
    adminPanel: "Админ панелі",
    controlCenter: "Басқару орталығы",
    pastBookTitle: "Кітап атауы",
    saving: "Сақталуда...",
    deleting: "Өшірілуде...",
    savedSuccess: "Сәтті сақталды!",
    deletedSuccess: "Сәтті өшірілді!",
    errorOccurred: "Қате кетті",
    serverError: "Серверлік қате",
    addNewBook: "Жаңа кітап қосу",
    titleLabel: "Атауы",
    authorLabel: "Авторы",
    genreLabel: "Жанр",
    yearLabel: "Жылы",
    saveBtn: "Сақтау",
    manageList: "Тізімді басқару",
    booksUnit: "кітап",
    showingFirst10: "Алғашқы 10 кітап көрсетілуде...",
    addNewEvent: "Жаңа анонс / іс-шара",
    eventTitlePlaceholder: "Оқиға атауы...",
    detailsPlaceholder: "Мәлімет...",
    publishBtn: "Жариялау",
    sendPush: "Push хабарлама жіберу",
    notifTextPlaceholder: "Хабарлама мәтіні...",
    pushDesc: "Бұл хабарлама барлық пайдаланушыларға n8n арқылы жіберіледі.",
    sendBtn: "Жіберу",
    today: "Бүгін",
    eventPassed: "Өтіп кетті",
    noNewBooks: "Жаңа кітаптар жоқ",
    noUpcomingEvents: "Жақын арада іс-шаралар жоқ",
    comingSoon: "Жақын арада",
    onlineStatus: "Желіде · Астана Кітапханалары",
    aiErrorMessage: "Кешіріңіз, сұранысыңызды өңдей алмадым.",
    aiBusyMessage: "Жүйе бос емес. Кейінірек қайталап көріңіз.",
    myTicket: "Менің билетім",
    readerTicket: "Оқырман билеті",
    scanQR: "Бұл QR-кодты кітапханаға кіре берісте немесе өзіне-өзі қызмет көрсету станциясында сканерлеңіз.",
    achievements: "Жетістіктер",
    extensionSent: "Ұзартуға сұраныс жіберілді!",
    extensionError: "Ұзарту мүмкін болмады. Кітапханаға хабарласыңыз.",
    firstBookBadge: "Алғашқы кітап",
    activeReaderBadge: "Белсенді оқырман",
    top100Badge: "Топ 100",
    punctualBadge: "Ұқыпты оқырман",
    reviews: "Пікірлер",
    addReview: "Пікір қалдыру",
    writeReview: "Пікір жазу",
    postReview: "Жариялау",
    noReviews: "Әзірге пікір жоқ. Алғашқы болып қалдырыңыз!",
    reviewPlaceholder: "Кітап туралы пікіріңізбен бөлісіңіз...",
    audioReview: "Аудио-шолу",
    listeningNow: "Шолуды тыңдаудасыз...",
    addToMyList: "Тізіміме сақтау",
    savedToList: "Тізіміңізге қосылды!",
    removedFromList: "Тізімнен жойылды",
    electronicLibrary: "Э-Кітапхана",
    digitalResources: "Сандық ресурстар",
    readNow: "Оқу",
    download: "Жүктеу",
    fileSize: "Көлемі",
    categoryScience: "Ғылым",
    categoryLiterature: "Әдебиет",
    categoryArt: "Өнер",
    categoryMagazine: "Журналдар",
    continueReading: "Оқуды жалғастыру",
    howToUseSelfService: "Өзіне-өзі қызмет көрсету кітапханаларын қалай пайдалану керек?",
    instruction: "Нұсқаулық",
    scanReaderTicket: "Оқырман билетін сканерге жақындатыңыз.",
    nfcSupport: "NFC жүйесінде жұмыс істейді немесе QR-кодты қолданыңыз",
    stepPlaceBook: "Кітапты сканерлеу аймағына қойыңыз.",
    stepFollowScreen: "Экрандағы нұсқауларды орындап, чек алыңыз.",
  },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType>({
  language: "RU",
  setLanguage: () => { },
  t: translations.RU,
});

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>("RU");

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t: translations[language] }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
