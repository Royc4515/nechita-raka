/*
  התוכן של מדעי המחשב: מה שנכון רק לסטודנטים של המחלקה. מדריך הקורסים, מרחב הלמידה, חומרי הלימוד,
  קבוצות הוואטסאפ, שורת "הכי שימושי", פרטי החונך (site) והשאלות של המחלקה.
  התוכן המשותף לכל בר-אילן (רישום, תשלומים, קמפוס, בחינות, לוח השנה) נמצא ב-shared/data.js.
  הבנייה מאחדת את שני הקבצים לקובץ אחד, public/data.js, שממנו הדף (index.html) נבנה. איך מוסיפים פריט, קטגוריה או תאריך: ראו README.md.

  כללים קטנים כדי שלא יישבר:
  - כל טקסט נמצא בין גרשיים הפוכים `כך`. בתוכם מותר לכתוב " ו-' בחופשיות.
  - אחרי כל פריט או שדה יש פסיק.
  - קישורים חייבים להתחיל ב-https://
  - תאריכים בפורמט שנה-חודש-יום, למשל `2026-10-11`.
  - מדריך או קטגוריה חדשים צריכים להיכנס גם לרשימה content.order ב-faculty.js, שקובעת את הסדר בדף.
  - מדריך עם id של מדריך משותף (למשל help, campus-map) מחליף את הגרסה המשותפת כולה.
*/
window.SITE_DATA = {
  // הודעות חשובות בראש הדף, באותו פורמט כמו ב-shared/data.js (ההסבר שם).
  notices: [
    {
      id: `agentic-hackathon-5787`,
      from: `2026-12-01`,
      until: `2026-12-13`,
      title: `האקתון אבטחת סוכני AI ב-13.12, ההרשמה פתוחה`,
      text: `בבניין 503, בין 9:30 ל-15:00, בחינם, עם מנטורים מ-Red Hat ו-Nebius. מתאים לכל רמה: אפשר לבוא רק להתנסות של כמה שעות, או לקחת פרויקט ולעבוד עליו מתי שנוח עד 22.12, בליווי מנטורים ב-GitHub. אירוע סיום במשרדי Red Hat ב-30.12.`,
      link: { label: `להרשמה`, url: `https://wkf.ms/3XP8UXy` },
      // הפוסטר שהמחלקה הפיצה במייל מ-30.11.2026.
      poster: `agentic-hackathon-5787.jpg`,
    },
    {
      id: `career-december-5787`,
      from: `2026-12-08`,
      until: `2026-12-22`,
      title: `מפגש עם Waze ב-22.12, ועוד אירועי קריירה בדצמבר`,
      text: `ב-22.12 ב-18:00 מפגש פתוח עם סמנכ"לית הטכנולוגיה והפיתוח של Waze, על AI, ארכיטקטורה והדרך מהקמפוס לתעשייה. לפני כן: מפגשי זרקור וקריירה מקוונים עם NVIDIA, רפאל ועוד ב-13.12 (נרשמים ב-biu-career-fair.com), וראיונות עבודה בקמפוס עם הפניקס ב-14.12.`,
      link: { label: `להרשמה למפגש`, url: `https://wkf.ms/48JYURN` },
      // אירועי דצמבר של מרכז גשר אקדמיה-תעסוקה, שהמחלקה הפיצה במייל ב-7.12.2026.
      poster: `gesher-december-5787.jpg`,
    },
  ],

  site: {
    author: `רועי כרמלי`,
    // שנת הלימודים שהמידע באתר מתייחס אליה. מופיעה בתחתית כל עמוד ובנתונים לגוגל. מעדכנים בתחילת כל שנה.
    academicYear: `תשפ"ז`,
    // הקישור ללינקדאין. כל עוד הוא ריק, הקישור לא יופיע בתחתית האתר.
    authorUrl: `https://www.linkedin.com/in/roy-carmelli`,
    // הקישור לפורטפוליו. כל עוד הוא ריק, הקישור לא יופיע בתחתית האתר.
    portfolioUrl: `https://roy-carmelli-portfolio.vercel.app/`,
    // הקישור לגיטהאב. מופיע רק בנתונים לגוגל (JSON-LD), לא בתחתית האתר.
    githubUrl: `https://github.com/Royc4515`,
    // וואטסאפ פרטי לרועי: מספר בפורמט בינלאומי, בלי + ובלי מקפים, למשל `972501234567`.
    // כל עוד הוא ריק, כפתורי "וואטסאפ פרטי לרועי" לא יופיעו באתר.
    whatsapp: `972547287807`,
    // ההודעה שתופיע מוכנה בוואטסאפ כשלוחצים על הכפתור
    whatsappText: `היי רועי, הגעתי מהאתר נחיתה רכה. יש לי שאלה:`,
  },

  // שורת "הכי שימושי": מזהים (id) של פריטים מהקטגוריות למטה
  featured: [`inbar`, `lemida`, `cs-drive`, `wa-important`, `gemini`, `leet-for-berger`],

  // מדריכים, באותו פורמט כמו ב-shared/data.js (ההסבר על השדות שם).
  guides: [
    {
      id: `courses`,
      title: `כל הקורסים: שעות, חדרים ומרצים`,
      summary: `כל קורסי מדמ"ח בשנת תשפ"ז במקום אחד: קבוצות, ימים, שעות, חדרים, מרצים ומועדי בחינות.`,
      // courses: true מציג כאן את רשימת הקורסים (course-browser.js), מקובץ הסריקה courses/catalog.json ומהידיעון courses/yearbook.json (ההוראות ב-courses/README.md).
      courses: true,
      steps: [
        `בוחרים סמסטר, ומחפשים קורס לפי שם, מספר או מרצה. אפשר לסנן לפי שנה, סמינרים או ימים שנוחים לכם.`,
        `מסמנים ☆ ליד הקורסים שלכם, פותחים כל אחד ולוחצים על העיגול ליד קבוצת הרצאה וקבוצת תרגול.`,
        `ב"המערכת שלי" רואים את השבוע, את השיעור הבא עם החדר ואת המבחנים. קבוצות שחופפות מסומנות באדום. נרשמים לקבוצות באינ-בר בזמן החלון האישי.`,
        `בסוף בודקים באינ-בר, במערכת שעות, שהכול נכון. השעות והחדרים כאן נסרקו מהקטלוג ועשויים להשתנות.`,
      ],
      // קישורים בתוך הצעד (מספר הצעד מתחיל מ-1). at: הביטוי בצעד שהופך לקישור. בלי at הקישור מופיע מתחת לצעד.
      stepLinks: {
        3: [{ id: `inbar`, at: `באינ-בר` }],
        4: [{ id: `inbar`, at: `באינ-בר` }],
      },
      tips: [
        `השנה של כל קורס לקוחה מהידיעון של בינה מלאכותית חישובית לתשפ"ז. במסלולים אחרים השנה יכולה להיות שונה, לכן בודקים בידיעון של המסלול שלכם.`,
        `קורס בלי חדר או בלי שעה: הקטלוג עוד לא פרסם אותם. בודקים שוב באינ-בר לפני תחילת הסמסטר.`,
        `אפשר לשאול גם את ביט ובייט בצ'אט על כל קורס, או להוריד את קובץ הקורסים ולהעלות אותו ל-AI כדי להרכיב מערכת.`,
      ],
      links: [`inbar`, `shoham`, `courses-file`],
      sources: [
        { label: `קטלוג הקורסים של בר-אילן`, url: `https://courses.biu.ac.il/CoursesView.aspx` },
        // הכלי שרועי בנה כדי לאסוף את הנתונים. מוצג כקרדיט שקט, לא ככלי שמזמינים סטודנטים להריץ.
        { label: `biu-courses-crawler: הכלי שאסף את הנתונים (קוד פתוח)`, url: `https://github.com/Royc4515/biu-courses-crawler` },
      ],
      checkedOn: `14.10.2026`,
      keywords: [`קורסים`, `קורס`, `מערכת שעות`, `המערכת שלי`, `חפיפה`, `שעות`, `חדר`, `חדרים`, `מרצה`, `מרצים`, `הרצאה`, `תרגיל`, `סמינריון`, `סדנה`, `מועדי בחינות`, `שנה א`, `קורסי בחירה`, `קטלוג`],
    },
    {
      id: `lecturers`,
      title: `המיילים של המרצים`,
      summary: `כל מרצי קורסי מדמ"ח שהמחלקה מפרסמת להם מייל, עם הקורסים שהם מלמדים.`,
      // lecturers: true מציג כאן את רשימת המרצים והמיילים (course-browser.js), מהקובץ courses/lecturers.json (ההוראות ב-courses/README.md).
      lecturers: true,
      steps: [
        `מחפשים את המרצה לפי שם או לפי שם הקורס, ולוחצים על המייל כדי לכתוב.`,
        `כותבים מהמייל של האוניברסיטה, ובשורת הנושא את שם הקורס ומספר הקבוצה.`,
        `מרצה שלא מופיע כאן? בדף הסגל של המחלקה יש את כל חברי הסגל. מתרגלים לא מופיעים שם.`,
      ],
      stepLinks: {
        3: [{ label: `סגל המחלקה למדעי המחשב`, url: `https://cs.biu.ac.il/he/faculty`, at: `בדף הסגל של המחלקה` }],
      },
      sources: [{ label: `סגל המחלקה למדעי המחשב`, url: `https://cs.biu.ac.il/he/faculty` }],
      checkedOn: `16.11.2026`,
      keywords: [`מייל`, `מיילים`, `אימייל`, `email`, `מרצה`, `מרצים`, `מרצות`, `לכתוב למרצה`, `לפנות למרצה`, `קשר עם מרצה`, `סגל`, `כתובת`],
    },
    {
      id: `cs-study-space`,
      title: `מרחב הלמידה של מדמ"ח`,
      summary: `מקום ללמוד, לאכול ולשבת עם חברים. נכנסים עם הטלפון, אחרי אישור במחלקה שמתחדש פעם בשנה.`,
      steps: [
        `מורידים את האפליקציה My BLE-ID (הקישורים למטה).`,
        `הולכים למזכירות המחלקה (בניין 503, קומה 1) ומבקשים שיסדרו לכם אישור כניסה למרחב הלמידה. האישור בתוקף עד סוף אוקטובר, ואז מאריכים אותו לשנה נוספת.`,
        `בכל כניסה: פותחים את האפליקציה ולוחצים על Door 1. ה-Bluetooth צריך להיות דלוק, אחרת זה לא עובד.`,
      ],
      // קישורים בתוך הצעד (מספר הצעד מתחיל מ-1). at: הביטוי בצעד שהופך לקישור. בלי at הקישור מופיע מתחת לצעד.
      stepLinks: {
        1: [{ label: `My BLE-ID לאנדרואיד`, url: `https://play.google.com/store/apps/details?id=com.rosslaresecurity.btreader` }, { label: `My BLE-ID לאייפון`, url: `https://apps.apple.com/il/app/my-ble-id/id1311321123` }],
        2: [{ label: `מדריך: מפת הקמפוס והתמצאות`, guide: `campus-map`, at: `בניין 503` }],
      },
      tips: [
        `המרחב בבניין 503, בשתי קומות: קומת הקרקע, שבה הכניסה, וקומת הסטודיו. בכל קומה יש מרחב פתוח וחדרים סגורים.`,
        `במרחב הפתוח יש שולחנות עם שקעים, קירות זכוכית מחיקים ופינה עם ספות.`,
        `בחדרים הסגורים יש מסך, שקעים וקירות מחיקים. רק שימו לב: הקירות מחיקים מבפנים, לא מבחוץ.`,
        `החדרים הם כל הקודם זוכה. לא שומרים חדר עם תיק או מחברת והולכים. האור כבה אחרי כמה זמן בלי תנועה, אז יעלו עליכם.`,
        `יש מטבחון עם מקרר, מגירות, כיורים, מיקרוגלים נפרדים לבשרי ולחלבי ותמי 4.`,
        `מרחב הלמידה פתוח 24/7, אבל החשמל דולק רק עד חצות. אם אתם יודעים מתי הוא נדלק בבוקר, או נשארתם אחרי חצות כדי לבדוק, אולי הגיע הזמן להוסיף גם נקודות זכות על התמדה, וכנראה שתזדקקו לתמיכה נפשית.`,
        `האישור פג בסוף אוקטובר? מאריכים אותו אצל יועץ המחשוב של המחלקה, במתחם המזכירות בבניין 503. בתחילת נובמבר המחלקה שולחת מייל עם הימים, השעות והחדר. ב-2026 זה היה בימים א', ג', ד' ו-ה', 14:00 עד 15:30, וההארכה עד סוף אוקטובר 2027.`,
        `הדלת לא מופיעה באפליקציה או לא נפתחת? גם לה מגיעה הפסקה. לפעמים היא נתקעת לכמה דקות, אז מחכים ומנסים שוב. בינתיים יש לכם תירוץ רשמי להפסקת קפה ארוכה יותר.`,
      ],
      links: [
        { label: `My BLE-ID לאנדרואיד`, url: `https://play.google.com/store/apps/details?id=com.rosslaresecurity.btreader` },
        { label: `My BLE-ID לאייפון`, url: `https://apps.apple.com/il/app/my-ble-id/id1311321123` },
        `cs-contact`,
        { label: `מדריך: מפת הקמפוס והתמצאות`, guide: `campus-map` },
      ],
      // מהניסיון של הסטודנטים, אין דף רשמי. ההארכה השנתית: מיילים של המחלקה מ-1.11.2026 ו-5.11.2026.
      sources: [],
      checkedOn: `24.11.2026`,
      keywords: [`מרחב למידה`, `מרחב הלמידה`, `חדר לימוד`, `ללמוד`, `בניין מדעי המחשב`, `קומת סטודיו`, `חדרים`, `חדר`, `מסך`, `לוח`, `מחיק`, `שקעים`, `ספות`, `מטבחון`, `מקרר`, `מיקרוגל`, `תמי 4`, `לאכול`, `שעות`, `פתוח`, `חצות`, `לילה`, `דלת`, `door`, `הארכה`, `הרשאה`, `פג תוקף`, `לא נפתח`, `יועץ מחשוב`, `my ble-id`, `ble`, `rosslare`, `bluetooth`, `בלוטוס`, `אפליקציה`, `מדמח`, `503`],
    },
    // מחליף את המדריך המשותף campus-map: אותו תוכן, ועוד הבניינים של המחלקה.
    {
      id: `campus-map`,
      title: `מפת הקמפוס והתמצאות`,
      summary: `איך מוצאים בניין וכיתה, איפה המחלקה והמזכירות, ואיך מנווטים בקמפוס הגדול.`,
      // מערכת הניווט הרשמית של האוניברסיטה: חיפוש לפי מספר בניין, ניווט עם GPS, ספריות, בתי כנסת, חניונים ועוד.
      map: { url: `https://www.mobitti.com/app/nav/index.html?navId=m5YPmWleKD`, embed: `https://www.mobitti.com/app/nav/index.html?navId=m5YPmWleKD`, label: `פתיחה במסך מלא` },
      steps: [
        `באינ-בר, במערכת השעות, ליד כל קורס פרונטלי כתוב מספר בניין וחדר. קורס שנלמד רק בזום מסומן "נלמד בזום".`,
        `פותחים את מפת הקמפוס הרשמית. בה רשומים כל הבניינים לפי מספר, וגם המחלקות, תחנות השאטל, בתי תפילה, מסעדות ובתי קפה.`,
        `מחפשים את מספר הבניין במפה, ובודקים באיזה שער הכי נוח להיכנס אליו. ככה לא מסתובבים בפנים.`,
        `כדי שיוביל אתכם ברגל, פותחים את מערכת הניווט של האוניברסיטה. היא מנווטת עם GPS לכל מקום בקמפוס. אפשר לפתוח אותה גם מהאפליקציה של בר-אילן.`,
        `בפעם הראשונה שיש לכם שיעור בבניין חדש (גם בסמסטר ב'), כדאי להגיע כמה דקות מוקדם ולעבור על המסלול מהשער ועד הכיתה.`,
      ],
      // קישורים בתוך הצעד (מספר הצעד מתחיל מ-1). at: הביטוי בצעד שהופך לקישור. בלי at הקישור מופיע מתחת לצעד.
      stepLinks: {
        1: [{ id: `inbar`, at: `באינ-בר` }],
        2: [{ id: `campus-map`, at: `מפת הקמפוס הרשמית` }],
        4: [{ id: `campus-nav`, at: `מערכת הניווט של האוניברסיטה` }],
      },
      tips: [
        `המחלקה למדעי המחשב ובינה מלאכותית: משרדי ההנהלה והמזכירות בבניין 503, קומה 1.`,
        `מרכז שירות וגיוס (שכר לימוד, מלגות, סטטוס ועוד) נמצא בבניין 606.`,
        `בניינים שסטודנטים במדמ"ח פוגשים הכי הרבה: 216 (מרכז המחשבים והמתמטיקה, בית ספר של מתמטיקה), 304 (אולמות ההרצאות), 401 (הספרייה המרכזית), 604 ו-605 (כיתות), 502, 505, 507 ו-508 (כיתות), 1102 ו-1103 (הנדסה).`,
        `לפעמים יש הרצאות של מדמ"ח גם באזור 300 (משפטים ואולמות ההרצאות: 304, 305 ו-306) וגם באזור 900 (מדעי החברה). בבניין 901 (המרכז לחקר המוח) יש הרצאות גדולות באולם שבקומה מינוס 1. באזור הזה נמצאים גם 902 (פסיכולוגיה) ו-905 (חינוך). בודקים תמיד באינ-בר את מספר הבניין והחדר.`,
        `בניין 509: לשכת דיקן הסטודנטים. בניין 402: מנהלה. בניין 1401: מרכז וואהל.`,
        `במפה מסומנים גם שערים, כניסות להולכי רגל ולרכבים, מסעדות ובתי קפה, כספומטים, בתי תפילה, חניונים ותחנות שאטל. הבניינים מחולקים לאזורים: מדעים מדויקים (200), משפטים (300), יהדות (400), מורשת ישראל (500) והנדסה (1100).`,
        `שירותי הייעוץ הפסיכולוגי נמצאים בבניין 407 (בניין מריה פינקל ורות רקמן).`,
        `שער הולכי רגל 2 פתוח 24 שעות. שער הולכי רגל 10 (ספורט) פתוח בין 6:30 ל-18:00, וביום שישי עד 14:00. כל השערים והשעות במדריך "כרטיס סטודנט, כניסה וחנייה".`,
        `בין שיעורים כדאי להשאיר זמן להליכה, או לעלות על השאטל.`,
        `יש גם מפה של המרחבים המוגנים בקמפוס. כדאי לדעת איפה הקרוב אליכם.`,
      ],
      links: [
        `campus-map`,
        `campus-nav`,
        `shuttle-map`,
        `protected-spaces`,
        { label: `מדריך: השאטל בקמפוס`, guide: `shuttle` },
        { label: `מדריך: כרטיס סטודנט, כניסה וחנייה`, guide: `campus` },
        { label: `מדריך: איפה אוכלים`, guide: `food` },
        `inbar`,
      ],
      sources: [
        { label: `כל מה שצריך לדעת על פתיחת שנת הלימודים`, url: `https://www.biu.ac.il/article/11762` },
        { label: `תחבורה, חנייה ומערך היסעים פנימי`, url: `https://www.biu.ac.il/useful-information/orientation/transport-and-parking` },
        { label: `מיקום ויצירת קשר, המחלקה למדעי המחשב`, url: `https://cs.biu.ac.il/he/node/3` },
        { label: `מפת הקמפוס ורשימת הבניינים (PDF)`, url: `https://www2.biu.ac.il/Tour/campus-map.pdf` },
        { label: `מפת הקמפוס`, url: `https://www.biu.ac.il/campus-map` },
      ],
      checkedOn: `8.10.2026`,
      keywords: [`מפה`, `מפת קמפוס`, `ניווט`, `התמצאות`, `בניין`, `כיתה`, `חדר`, `איפה`, `הגעה`, `אבוד`, `503`, `606`, `216`, `304`, `305`, `901`, `902`, `905`, `401`, `ספרייה`, `אולמות`, `מרכז וואהל`, `מזכירות`, `מדמח`, `בניין מדעי המחשב`, `waze`, `gps`, `building`, `where`, `campus`, `map`],
    },
    // מחליף את המדריך המשותף help: אותו תוכן, ועוד המזכירות של המחלקה.
    {
      id: `help`,
      title: `למי פונים כשמשהו לא מסתדר`,
      summary: `לאן פונים בשאלה אקדמית ולאן בבעיה טכנית.`,
      steps: [
        `שאלה אקדמית (קורס מלא, נקודות זכות, תנאי קדם): אינ-בר > בקשות ואישורים > פניה למחלקה.`,
        `מזכירות תואר ראשון במדעי המחשב: bsc@cs.biu.ac.il, או בטופס הפנייה באתר המחלקה (בוחרים "מזכירות תואר ראשון"). הטלפון של המחלקה: 03-5318866.`,
        `בעיה טכנית או שאלה כללית: מרכז שירות וגיוס. וואטסאפ 052-6171988, טלפון *9392 או 03-5317000, בימים א'-ה' 9:00-17:00.`,
        `אפשר להגיע גם פיזית למרכז שירות וגיוס, בבניין 606.`,
        `בכל דבר אחר: כתבו לרועי כרמלי בקבוצת הוואטסאפ הראשית או בהודעה פרטית.`,
      ],
      // קישורים בתוך הצעד (מספר הצעד מתחיל מ-1). at: הביטוי בצעד שהופך לקישור. בלי at הקישור מופיע מתחת לצעד.
      stepLinks: {
        1: [{ id: `inbar`, at: `אינ-בר` }],
        2: [{ id: `cs-contact`, at: `בטופס הפנייה באתר המחלקה` }],
        5: [{ id: `wa-main`, at: `בקבוצת הוואטסאפ הראשית` }, { id: `mentor`, at: `בהודעה פרטית` }],
      },
      links: [`mentor`, `cs-contact`, `wa-main`, `inbar`, { label: `זכויות אקדמיות, אגודת הסטודנטים`, url: `https://www.bis.org.il/en/academic-rights` }],
      sources: [
        { label: `מרכז שירות וגיוס`, url: `https://www.biu.ac.il/registration-and-admission/information/service-and-info-section` },
        { label: `יצירת קשר עם המחלקה למדעי המחשב`, url: `https://cs.biu.ac.il/contact` },
        { label: `הסגל המנהלי של המחלקה`, url: `https://cs.biu.ac.il/he/administrative_staff` },
        { label: `הנחיות הרישום`, url: `https://www.biu.ac.il/page/13336` },
      ],
      checkedOn: `7.10.2026`,
      keywords: [`עזרה`, `מזכירות`, `מחלקה`, `מדמח`, `מדעי המחשב`, `תואר ראשון`, `bsc`, `מייל`, `טלפון`, `וואטסאפ`, `שירות`, `פנייה`, `בעיה`, `contact`, `secretariat`, `department`, `email`, `help`],
    },
  ],

  categories: [
    {
      // מחליפה את הקטגוריה המשותפת university (אותם אתרים), ועוד שלושה פריטים של המחלקה: קובץ הקורסים, מפגש הפתיחה והמזכירות.
      id: `university`,
      title: `אתרי האוניברסיטה`,
      items: [
        {
          id: `inbar`,
          desc: `רישום לקורסים, מערכת שעות, ציונים, תשלומים ואישורים`,
          name: `אינ-בר`,
          url: `https://inbar.biu.ac.il/live/Login.aspx`,
          keywords: [`ציונים`, `תשלומים`, `שכר לימוד`, `מערכת שעות`, `רישום`, `אישור לימודים`, `אישורים`, `inbar`],
        },
        {
          id: `lemida`,
          desc: `תכני הקורסים, זום, הקלטות, מטלות ובחנים`,
          name: `למדה (Moodle)`,
          url: `https://lemida.biu.ac.il/`,
          keywords: [`למדה`, `lemida`, `moodle`, `מודל`, `זום`, `הקלטות`, `מטלות`, `בחנים`],
        },
        {
          id: `guide`,
          desc: `הסברים על למדה, חשבון 365, האפליקציה וכרטיס הסטודנט`,
          name: `המדריך הרשמי לסטודנטים`,
          url: `https://www.biu.ac.il/StudentsGuide`,
          keywords: [`למדה`, `lemida`, `moodle`, `מודל`, `365`, `office`, `חשבון`, `אפליקציה`, `כרטיס סטודנט`, `מדריך`],
        },
        {
          id: `shoham`,
          desc: `קטלוג הקורסים: סילבוס, שעות, מרצים ומועדי בחינות לכל קורס`,
          name: `שהם, קטלוג הקורסים`,
          url: `https://shoham.biu.ac.il/BiuCoursesViewer/MainPage.aspx`,
          keywords: [`שהם`, `shoham`, `קטלוג`, `קטלוג קורסים`, `סילבוס`, `סילבוסים`, `syllabus`, `מועדי בחינות`, `שעות קורס`],
        },
        {
          id: `courses-file`,
          desc: `קורסי מדמ"ח לתשפ"ז בקובץ אחד, להעלאה ל-AI לבניית מערכת שעות`,
          name: `קובץ הקורסים של מדמ"ח (JSON)`,
          note: `נסרק מהקטלוג של האוניברסיטה ב-14.10.2026. לא מקור רשמי: מה שקובע הוא אינ-בר.`,
          url: `https://nechita-raka.vercel.app/courses-cs-2027.json`,
          keywords: [`קובץ קורסים`, `קורסים`, `json`, `מערכת שעות`, `חדרים`, `חדר`, `הרצאות`, `מרצים`, `מועדי בחינות`, `ai`, `בינה מלאכותית`, `לבנות מערכת`],
        },
        {
          id: `changes`,
          desc: `מועדים והנחיות לתקופת השינויים והרישום`,
          name: `תקופת השינויים והרישום`,
          url: `https://www.biu.ac.il/page/22573`,
          keywords: [`שינויים`, `רישום`, `חלון זמן`, `חלון אישי`, `הוספת קורס`, `ביטול קורס`],
        },
        {
          id: `cs-contact`,
          desc: `פנייה למזכירות תואר ראשון של המחלקה`,
          name: `מזכירות מדמ"ח`,
          url: `https://cs.biu.ac.il/he/contact`,
          keywords: [`מזכירות`, `מדמח`, `מדעי המחשב`, `מחלקה`, `תואר ראשון`, `פנייה`, `bsc`, `מייל`],
        },
        // הרשתות החברתיות של המחלקה: מהמייל של המחלקה מ-17.11.2026.
        {
          id: `cs-instagram`,
          desc: `האינסטגרם של המחלקה: אירועים, מפגשים עם התעשייה, טיפים לחדשים`,
          name: `Computer Science & AI At BIU באינסטגרם`,
          url: `https://www.instagram.com/biu_cs/`,
          keywords: [`אינסטגרם`, `instagram`, `רשתות חברתיות`, `אירועים`, `עדכונים`, `המחלקה`],
        },
        {
          id: `cs-linkedin`,
          desc: `עמוד הלינקדאין של המחלקה: אירועי תעשייה, משרות ומחקר`,
          name: `המחלקה למדעי המחשב בלינקדאין`,
          url: `https://www.linkedin.com/company/computer-science-department-bar-ilan-university/`,
          keywords: [`לינקדאין`, `linkedin`, `רשתות חברתיות`, `תעשייה`, `משרות`, `קריירה`],
        },
        {
          id: `cs-facebook`,
          desc: `עמוד הפייסבוק של המחלקה`,
          name: `המחלקה למדעי המחשב בפייסבוק`,
          url: `https://www.facebook.com/cs.biu`,
          keywords: [`פייסבוק`, `facebook`, `רשתות חברתיות`, `עדכונים`],
        },
        {
          id: `cs-tiktok`,
          desc: `הטיקטוק של המחלקה`,
          name: `המחלקה למדעי המחשב בטיקטוק`,
          url: `https://www.tiktok.com/@computer.science.biu`,
          keywords: [`טיקטוק`, `tiktok`, `רשתות חברתיות`, `סרטונים`],
        },
        {
          id: `wa-reserves-biu`,
          desc: `מילואימניקים ואנשי כוחות הביטחון בכל בר-אילן, תואר ראשון`,
          name: `מילואימניקים ואנשי כוחות הביטחון, בר-אילן`,
          url: `https://chat.whatsapp.com/C7CZ5YJsTYbE0wUDjsvn4c`,
          keywords: [`מילואים`, `מילואימניקים`, `מילואימניק`, `צבא`, `וואטסאפ`, `whatsapp`],
        },
        {
          id: `academic-year`,
          desc: `כל תאריכי השנה האקדמית, מהמקור הרשמי`,
          name: `לוח הזמנים האקדמי הרשמי`,
          url: `https://www.biu.ac.il/academic-year`,
          keywords: [`לוח שנה`, `תאריכים`, `חופשות`, `בחינות`, `מועדים`, `סמסטר`],
        },
        {
          id: `academic-year-en`,
          desc: `אותו לוח זמנים אקדמי, בגרסה הרשמית באנגלית`,
          name: `Academic Schedule (English)`,
          url: `https://www.biu.ac.il/en/academic-year`,
          keywords: [`לוח שנה`, `אנגלית`, `לוח שנה באנגלית`, `calendar`, `academic calendar`, `schedule`, `english`, `dates`],
        },
        {
          id: `campus-map`,
          desc: `כל הבניינים לפי מספר, מחלקות, תחנות שאטל ובתי קפה`,
          name: `מפת הקמפוס`,
          url: `https://www2.biu.ac.il/Tour/campus-map.pdf`,
          keywords: [`מפה`, `קמפוס`, `בניין`, `בניינים`, `איפה`, `התמצאות`, `מחלקות`],
        },
        {
          id: `campus-nav`,
          desc: `ניווט עם GPS לכל מקום בקמפוס`,
          name: `מערכת הניווט בקמפוס`,
          url: `https://www.mobitti.com/app/nav/index.html?navId=m5YPmWleKD`,
          keywords: [`ניווט`, `gps`, `מפה`, `קמפוס`, `איך מגיעים`, `התמצאות`, `בניין`],
        },
        {
          id: `shuttle-map`,
          desc: `איפה כל תחנה של השאטל בקמפוס`,
          name: `מפת תחנות השאטל`,
          url: `https://www.biu.ac.il/sites/default/files/inline-files/BIU_5.25_SHATEL_MAP_50x40-compressed.pdf`,
          keywords: [`שאטל`, `תחנות`, `תחנה`, `הסעה`, `מפה`, `קמפוס`],
        },
        {
          id: `shuttle-page`,
          desc: `שעות הפעילות, התדירות והשאטל הנגיש`,
          name: `השאטל, הדף הרשמי`,
          url: `https://tiful.biu.ac.il/node/1198`,
          keywords: [`שאטל`, `שעות`, `תדירות`, `נגיש`, `הסעה`],
        },
        {
          id: `protected-spaces`,
          desc: `איפה המרחבים המוגנים בקמפוס`,
          name: `מפת המרחבים המוגנים`,
          url: `https://tiful.biu.ac.il/node/1378`,
          keywords: [`מרחב מוגן`, `מקלט`, `מרחבים מוגנים`, `אזעקה`, `ממ"ד`, `קמפוס`],
        },
        {
          id: `parking-live`,
          desc: `באיזה חניון יש מקום עכשיו`,
          name: `תפוסת החניונים בזמן אמת`,
          url: `https://webcounter.ipi.co.il/counters/barilan`,
          keywords: [`חנייה`, `חניה`, `חניון`, `חניונים`, `מקום`, `תפוסה`, `רכב`, `וואהל`, `יהודית`, `ספורט`, `מוסיקה`, `זמן אמת`, `ipi`],
        },
        {
          id: `bargate`,
          desc: `כניסה דיגיטלית לקמפוס`,
          name: `Bar-Gate`,
          url: `https://tiful.biu.ac.il/node/2470`,
          keywords: [`כניסה`, `שער`, `קמפוס`, `bar gate`, `bargate`, `בר גייט`],
        },
      ],
    },
    {
      id: `materials`,
      title: `חומרי לימוד`,
      items: [
        {
          id: `cs-drive`,
          desc: `סיכומים ומבחנים משנים קודמות`,
          name: `דרייב מדמ"ח`,
          url: `https://drive.google.com/drive/folders/1l_-2diAB3BA4_aNopvlufvXc5og8FO8b`,
          keywords: [`מבחנים`, `מבחנים קודמים`, `סיכומים`, `חומרים`, `drive`, `גוגל דרייב`, `מדעי המחשב`],
        },
        {
          id: `judaism-drive`,
          desc: `חומרים לקורסי היסוד ביהדות`,
          name: `דרייב יהדות`,
          url: `https://drive.google.com/drive/folders/1GILYMng8JMRFLoPq2sA5r5LhI6Mvb7P7`,
          keywords: [`יהדות`, `יסודות`, `סיכומים`, `drive`, `גוגל דרייב`],
        },
        {
          id: `leet-for-berger`,
          desc: `תרגול שאלות קוד ומושגים לראיונות עבודה, מקל לקשה`,
          name: `Leet-For-Berger`,
          note: `225 שאלות ב-26 נושאים, 8 שפות תכנות, סימולטור ראיון של 45 דקות ושאלות לפי חברות. בחינם ובלי הרשמה, באנגלית. רועי כרמלי, שבנה את האתר הזה, בנה גם אותו. לא של האוניברסיטה.`,
          url: `https://royc4515.github.io/leet-for-berger/`,
          keywords: [`ראיון עבודה`, `ראיונות עבודה`, `ראיון`, `ראיונות`, `הכנה לראיון`, `לטקוד`, `ליטקוד`, `leetcode`, `תרגול`, `שאלות קוד`, `אלגוריתמים`, `מבני נתונים`, `מבחן בית`, `משרת סטודנט`, `סטודנט`, `תעשייה`, `קריירה`, `משרות`, `התמחות`, `סטאז'`],
        },
      ],
    },
    {
      id: `whatsapp`,
      title: `קבוצות וואטסאפ של מדעי המחשב`,
      items: [
        {
          id: `wa-main`,
          desc: `הקבוצה הראשית של שנה א'`,
          name: `קבוצה ראשית שנה א'`,
          url: `https://chat.whatsapp.com/ItqIQ5z7F5e9J5tzmpmgFq`,
          keywords: [`וואטסאפ`, `ווטסאפ`, `whatsapp`, `קבוצה`],
        },
        {
          id: `wa-important`,
          desc: `רק הודעות חשובות, בלי רעש`,
          name: `חשוב בלבד שנה א'`,
          url: `https://chat.whatsapp.com/JW0YoklzYEZDW6jffnhAyb`,
          keywords: [`וואטסאפ`, `ווטסאפ`, `whatsapp`, `הודעות`, `עדכונים`, `הודעות חשובות`],
        },
        {
          id: `wa-all`,
          desc: `קבוצה משותפת לסטודנטים מכל השנים`,
          name: `מדמ"ח בר-אילן, כל השנים`,
          url: `https://chat.whatsapp.com/FNYsQd2DQvEJlzb1PmakDP`,
          keywords: [`וואטסאפ`, `ווטסאפ`, `whatsapp`, `כל השנים`],
        },
        {
          id: `wa-reserves`,
          desc: `מילואימניקים במדמ"ח: עדכונים, זכויות ועזרה`,
          name: `קבוצת המילואים של מדמ"ח`,
          url: `https://chat.whatsapp.com/GFlTBrH7G3G6Il2QN96kd5`,
          keywords: [`מילואים`, `מילואימניקים`, `מילואימניק`, `צבא`, `וואטסאפ`, `whatsapp`],
        },
        {
          id: `wa-reserves-mentors`,
          desc: `חונכים וחניכים מילואימניקים במדמ"ח`,
          name: `חונכים וחניכים מילואימניקים`,
          url: `https://chat.whatsapp.com/L5HuQ23NIEkFLgsieL9mza`,
          keywords: [`מילואים`, `מילואימניקים`, `מילואימניק`, `צבא`, `וואטסאפ`, `whatsapp`],
        },
      ],
    },
    {
      id: `courses-a`,
      title: `קבוצות הקורסים של סמסטר א'`,
      items: [
        {
          id: `wa-intro`,
          desc: `מבוא למדעי המחשב`,
          name: `קבוצת וואטסאפ של הקורס`,
          url: `https://chat.whatsapp.com/Bv5zkl6GyDSEk69VORW339`,
          keywords: [`מבוא`, `תכנות`, `וואטסאפ`, `whatsapp`, `קורס`],
        },
        {
          id: `wa-linear`,
          desc: `אלגברה ליניארית 1`,
          name: `קבוצת וואטסאפ של הקורס`,
          url: `https://chat.whatsapp.com/E9VxITJNa075wFbHFI1fEX`,
          keywords: [`לינארית`, `linear`, `וואטסאפ`, `whatsapp`, `קורס`],
        },
        {
          id: `wa-calculus`,
          desc: `חשבון אינפיניטסימלי 1`,
          name: `קבוצת וואטסאפ של הקורס`,
          url: `https://chat.whatsapp.com/BbEU22JRPvJKZhu9LF7oJR`,
          keywords: [`אינפי`, `חדו"א`, `calculus`, `וואטסאפ`, `whatsapp`, `קורס`],
        },
        {
          id: `wa-discrete`,
          desc: `מתמטיקה בדידה`,
          name: `קבוצת וואטסאפ של הקורס`,
          url: `https://chat.whatsapp.com/DmlsnUHAkRSFhXrPl1OU89`,
          keywords: [`בדידה`, `discrete`, `וואטסאפ`, `whatsapp`, `קורס`],
        },
      ],
    },
    // קבוצות הקורסים של כל השנים, מההודעה של מועצת מדעי המחשב (29.9.2026). כל אחת שורה מכווצת.
    {
      id: `wa-year1-spring`,
      title: `קבוצות שנה א' (מסלול אביב)`,
      collapsed: true,
      items: [
        {
          id: `wa-calculus2`,
          desc: `חשבון אינפיניטסימלי 2`,
          name: `קבוצת וואטסאפ של הקורס`,
          url: `https://chat.whatsapp.com/CMGH8YBo54FLbjQDwd4bS2`,
          keywords: [`אינפי 2`, `חדוא 2`, `calculus`, `וואטסאפ`, `whatsapp`, `קורס`],
        },
        {
          id: `wa-oop`,
          desc: `תכנות מונחה עצמים`,
          name: `קבוצת וואטסאפ של הקורס`,
          url: `https://chat.whatsapp.com/G8EUHhsCLBY92mD0eJdh3v`,
          keywords: [`מונחה עצמים`, `oop`, `java`, `גאווה`, `וואטסאפ`, `whatsapp`, `קורס`],
        },
        {
          id: `wa-linear2`,
          desc: `אלגברה ליניארית 2`,
          name: `קבוצת וואטסאפ של הקורס`,
          url: `https://chat.whatsapp.com/DmjPzMFT2Nj4ewVBHd5XQR`,
          keywords: [`לינארית 2`, `linear`, `וואטסאפ`, `whatsapp`, `קורס`],
        },
        {
          id: `wa-probability`,
          desc: `הסתברות כללית למדעי המחשב`,
          name: `קבוצת וואטסאפ של הקורס`,
          url: `https://chat.whatsapp.com/I7wgRkBuHgC1fJALjxqqAc`,
          keywords: [`הסתברות`, `probability`, `וואטסאפ`, `whatsapp`, `קורס`],
        },
        {
          id: `wa-data-structures`,
          desc: `מבני נתונים`,
          name: `קבוצת וואטסאפ של הקורס`,
          url: `https://chat.whatsapp.com/FnqSNYxvFko37ljwPSuIwo`,
          keywords: [`מבנים`, `data structures`, `וואטסאפ`, `whatsapp`, `קורס`],
        },
      ],
    },
    {
      id: `wa-years23`,
      title: `קבוצות שנה ב' ו-ג'`,
      collapsed: true,
      items: [
        {
          id: `wa-algorithms1`,
          desc: `אלגוריתמים 1`,
          name: `קבוצת וואטסאפ של הקורס`,
          url: `https://chat.whatsapp.com/FxIElVnLBva0O94ldrT0uo`,
          keywords: [`אלגו`, `algorithms`, `וואטסאפ`, `whatsapp`, `קורס`],
        },
        {
          id: `wa-architecture`,
          desc: `מבנה מחשב`,
          name: `קבוצת וואטסאפ של הקורס`,
          url: `https://chat.whatsapp.com/GbEN7RZbZGkBp9JUTonjRw`,
          keywords: [`ארכיטקטורה`, `architecture`, `וואטסאפ`, `whatsapp`, `קורס`],
        },
        {
          id: `wa-statistics`,
          desc: `שיטות סטטיסטיות במדעי המחשב`,
          name: `קבוצת וואטסאפ של הקורס`,
          url: `https://chat.whatsapp.com/J363FpHLUprG37LjV23kWs`,
          keywords: [`סטטיסטיקה`, `statistics`, `וואטסאפ`, `whatsapp`, `קורס`],
        },
        {
          id: `wa-discrete-structures`,
          desc: `מבנים בדידים`,
          name: `קבוצת וואטסאפ של הקורס`,
          url: `https://chat.whatsapp.com/Jq2ddDj7GGy9zGVRlp8a8H`,
          keywords: [`בדידים`, `discrete`, `וואטסאפ`, `whatsapp`, `קורס`],
        },
        {
          id: `wa-computational-models`,
          desc: `מודלים חישוביים`,
          name: `קבוצת וואטסאפ של הקורס`,
          url: `https://chat.whatsapp.com/F2D2dbSxBky6KfFBQ3iA7R`,
          keywords: [`אוטומטים`, `models`, `וואטסאפ`, `whatsapp`, `קורס`],
        },
        {
          id: `wa-os`,
          desc: `מערכות הפעלה`,
          name: `קבוצת וואטסאפ של הקורס`,
          url: `https://chat.whatsapp.com/H4zp4RlJb015sumhtPBl1l`,
          keywords: [`os`, `operating systems`, `וואטסאפ`, `whatsapp`, `קורס`],
        },
        {
          id: `wa-complexity`,
          desc: `חישוביות וסיבוכיות`,
          name: `קבוצת וואטסאפ של הקורס`,
          url: `https://chat.whatsapp.com/HsOQFyI2r625o3ltJPh4kN`,
          keywords: [`סיבוכיות`, `חישוביות`, `complexity`, `וואטסאפ`, `whatsapp`, `קורס`],
        },
        {
          id: `wa-ml`,
          desc: `למידת מכונה`,
          name: `קבוצת וואטסאפ של הקורס`,
          url: `https://chat.whatsapp.com/JoqfpF3vgyO1mbSiybNRHf`,
          keywords: [`למידת מכונה`, `ml`, `machine learning`, `וואטסאפ`, `whatsapp`, `קורס`],
        },
        {
          id: `wa-advanced-algorithms`,
          desc: `אלגוריתמים מתקדמים`,
          name: `קבוצת וואטסאפ של הקורס`,
          url: `https://chat.whatsapp.com/IK7VcOoDNFx66UoS12unrw`,
          keywords: [`אלגו`, `algorithms`, `וואטסאפ`, `whatsapp`, `קורס`],
        },
      ],
    },
    {
      id: `wa-required-electives`,
      title: `קבוצות בחירת חובה ופרויקט`,
      collapsed: true,
      items: [
        {
          id: `wa-final-project`,
          desc: `פרויקט גמר תואר ראשון: סדנה לפרויקטים`,
          name: `קבוצת וואטסאפ של הקורס`,
          url: `https://chat.whatsapp.com/EHPW1T9inZQKmSoFEDQ5be`,
          keywords: [`פרויקט`, `פרויקט גמר`, `project`, `וואטסאפ`, `whatsapp`, `קורס`],
        },
        {
          id: `wa-advanced-systems`,
          desc: `תכנות מערכות מתקדם`,
          name: `קבוצת וואטסאפ של הקורס`,
          url: `https://chat.whatsapp.com/D4iDpgQxQf80UQ07sYzn64`,
          keywords: [`תכנות מערכות`, `systems`, `וואטסאפ`, `whatsapp`, `קורס`],
        },
        {
          id: `wa-databases`,
          desc: `מערכות מסדי נתונים`,
          name: `קבוצת וואטסאפ של הקורס`,
          url: `https://chat.whatsapp.com/LlQDALcMECL2WMwW8uIHbp`,
          keywords: [`מסדי נתונים`, `sql`, `databases`, `וואטסאפ`, `whatsapp`, `קורס`],
        },
        {
          id: `wa-parallel`,
          desc: `תכנות מערכות מקביליות`,
          name: `קבוצת וואטסאפ של הקורס`,
          url: `https://chat.whatsapp.com/LtIVy2uGroOFlS3gEfkn2X`,
          keywords: [`מקביליות`, `parallel`, `וואטסאפ`, `whatsapp`, `קורס`],
        },
        {
          id: `wa-programming-languages`,
          desc: `עקרונות שפות תכנות`,
          name: `קבוצת וואטסאפ של הקורס`,
          url: `https://chat.whatsapp.com/BM8yXZF1NTwGyQpdNzD9VJ`,
          keywords: [`שפות תכנות`, `programming languages`, `וואטסאפ`, `whatsapp`, `קורס`],
        },
        {
          id: `wa-ai`,
          desc: `בינה מלאכותית`,
          name: `קבוצת וואטסאפ של הקורס`,
          url: `https://chat.whatsapp.com/FX0kdfzanY0Ks452ClMsTD`,
          keywords: [`ai`, `בינה`, `וואטסאפ`, `whatsapp`, `קורס`],
        },
        {
          id: `wa-crypto-intro`,
          desc: `מבוא לקריפטוגרפיה`,
          name: `קבוצת וואטסאפ של הקורס`,
          url: `https://chat.whatsapp.com/GGO1DUoqbhc30SUzYTOKKX`,
          keywords: [`קריפטו`, `הצפנה`, `cryptography`, `וואטסאפ`, `whatsapp`, `קורס`],
        },
      ],
    },
    {
      id: `wa-electives`,
      title: `קבוצות בחירה ותואר שני`,
      collapsed: true,
      items: [
        {
          id: `wa-logic`,
          desc: `לוגיקה מתמטית`,
          name: `קבוצת וואטסאפ של הקורס`,
          url: `https://chat.whatsapp.com/H5mMcY3gNoSEZxycGOWcTO`,
          keywords: [`לוגיקה`, `logic`, `וואטסאפ`, `whatsapp`, `קורס`],
        },
        {
          id: `wa-ui`,
          desc: `יסודות בממשק משתמש`,
          name: `קבוצת וואטסאפ של הקורס`,
          url: `https://chat.whatsapp.com/D1cztuBmIPYA1vkLr8tNKc`,
          keywords: [`ממשק`, `ui`, `ux`, `וואטסאפ`, `whatsapp`, `קורס`],
        },
        {
          id: `wa-ai-planning`,
          desc: `בינה מלאכותית ותכנון במערכות אוטונומיות`,
          name: `קבוצת וואטסאפ של הקורס`,
          url: `https://chat.whatsapp.com/FCaPvT8D8M91V1FXAzUoLJ`,
          keywords: [`תכנון`, `אוטונומיות`, `ai`, `וואטסאפ`, `whatsapp`, `קורס`],
        },
        {
          id: `wa-statistical-learning`,
          desc: `תורת הלמידה הסטטיסטית`,
          name: `קבוצת וואטסאפ של הקורס`,
          url: `https://chat.whatsapp.com/ENOzfic0hAOHRo0PBhpuuF`,
          keywords: [`למידה סטטיסטית`, `learning theory`, `וואטסאפ`, `whatsapp`, `קורס`],
        },
        {
          id: `wa-networks`,
          desc: `מבוא לרשתות תקשורת`,
          name: `קבוצת וואטסאפ של הקורס`,
          url: `https://chat.whatsapp.com/Dcbz5uhcIRNFcVIeAPsFN1`,
          keywords: [`רשתות`, `תקשורת`, `networks`, `וואטסאפ`, `whatsapp`, `קורס`],
        },
        {
          id: `wa-image-processing`,
          desc: `עיבוד תמונות`,
          name: `קבוצת וואטסאפ של הקורס`,
          url: `https://chat.whatsapp.com/EcN1wcaDkAM3R8I35pbfWa`,
          keywords: [`תמונות`, `image processing`, `וואטסאפ`, `whatsapp`, `קורס`],
        },
        {
          id: `wa-algo-research`,
          desc: `קורס מחקר מתקדם באלגוריתמיקה 1`,
          name: `קבוצת וואטסאפ של הקורס`,
          url: `https://chat.whatsapp.com/Koax0tjTRhILybwv64KxRw`,
          keywords: [`אלגוריתמיקה`, `מחקר`, `וואטסאפ`, `whatsapp`, `קורס`],
        },
        {
          id: `wa-automata-games`,
          desc: `אוטומטים, משחקים ואימות פורמלי`,
          name: `קבוצת וואטסאפ של הקורס`,
          url: `https://chat.whatsapp.com/CqewHeNihakEp2QJ1dwsZS`,
          keywords: [`אוטומטים`, `אימות פורמלי`, `verification`, `וואטסאפ`, `whatsapp`, `קורס`],
        },
        {
          id: `wa-blockchain`,
          desc: `התאוריה שמאחורי הבלוקצ'יין`,
          name: `קבוצת וואטסאפ של הקורס`,
          url: `https://chat.whatsapp.com/FKfphQSCaIF7yez8IqvgME`,
          keywords: [`בלוקצ'יין`, `blockchain`, `וואטסאפ`, `whatsapp`, `קורס`],
        },
        {
          id: `wa-proof-systems`,
          desc: `מערכות הוכחה קריפטוגרפיות`,
          name: `קבוצת וואטסאפ של הקורס`,
          url: `https://chat.whatsapp.com/IVwB6sxlsrd7Q5MSQJe5oO`,
          keywords: [`קריפטו`, `הוכחה`, `cryptography`, `וואטסאפ`, `whatsapp`, `קורס`],
        },
        {
          id: `wa-nearest-neighbors`,
          desc: `מציאת שכנים קרובים ביותר`,
          name: `קבוצת וואטסאפ של הקורס`,
          url: `https://chat.whatsapp.com/BegAMmcxAVKCWLnCMDLnu7`,
          keywords: [`שכנים קרובים`, `nearest neighbor`, `וואטסאפ`, `whatsapp`, `קורס`],
        },
        {
          id: `wa-human-ai`,
          desc: `סדנה בפיתוח מערכות שיתוף פעולה אדם-AI`,
          name: `קבוצת וואטסאפ של הקורס`,
          url: `https://chat.whatsapp.com/DF0zIZCH1HlCyBE55u1Ipi`,
          keywords: [`סדנה`, `ai`, `וואטסאפ`, `whatsapp`, `קורס`],
        },
        {
          id: `wa-db-workshop`,
          desc: `סדנה במסדי נתונים`,
          name: `קבוצת וואטסאפ של הקורס`,
          url: `https://chat.whatsapp.com/EMpICF0yNlZJ1KSxDIuBdI`,
          keywords: [`סדנה`, `מסדי נתונים`, `databases`, `וואטסאפ`, `whatsapp`, `קורס`],
        },
        {
          id: `wa-nlp`,
          desc: `עיבוד שפות טבעיות`,
          name: `קבוצת וואטסאפ של הקורס`,
          url: `https://chat.whatsapp.com/Ks93qIaTJAIDvynqGDooZh`,
          keywords: [`nlp`, `שפה טבעית`, `וואטסאפ`, `whatsapp`, `קורס`],
        },
        {
          id: `wa-robotics`,
          desc: `מבוא לרובוטיקה`,
          name: `קבוצת וואטסאפ של הקורס`,
          url: `https://chat.whatsapp.com/GePm0ryLdpwLTHO5qQzUjP`,
          keywords: [`רובוטיקה`, `robotics`, `וואטסאפ`, `whatsapp`, `קורס`],
        },
        {
          id: `wa-deep-learning`,
          desc: `למידה עמוקה (דיפ לרנינג)`,
          name: `קבוצת וואטסאפ של הקורס`,
          url: `https://chat.whatsapp.com/IzFonKy7R0T6PK8fAjBHma`,
          keywords: [`למידה עמוקה`, `דיפ לרנינג`, `deep learning`, `וואטסאפ`, `whatsapp`, `קורס`],
        },
      ],
    },
    {
      id: `wa-seminars`,
      title: `קבוצות הסמינריונים`,
      collapsed: true,
      items: [
        {
          id: `wa-sem-theory`,
          desc: `סמינר תאוריה`,
          name: `קבוצת וואטסאפ של הקורס`,
          url: `https://chat.whatsapp.com/KpgaPhPIPAgB4hZM52UmZn`,
          keywords: [`תאוריה`, `theory`, `וואטסאפ`, `whatsapp`, `קורס`],
        },
        {
          id: `wa-sem-representations`,
          desc: `סמינריון בלמידת ייצוגים`,
          name: `קבוצת וואטסאפ של הקורס`,
          url: `https://chat.whatsapp.com/GqPEV8It6JlLIr2PWiWCt8`,
          keywords: [`ייצוגים`, `representation learning`, `וואטסאפ`, `whatsapp`, `קורס`],
        },
        {
          id: `wa-sem-applied-crypto`,
          desc: `סמינריון נושאים מתקדמים בקריפטוגרפיה יישומית`,
          name: `קבוצת וואטסאפ של הקורס`,
          url: `https://chat.whatsapp.com/CQVGeSr74IrK8xsyCAJgaW`,
          keywords: [`קריפטו`, `cryptography`, `וואטסאפ`, `whatsapp`, `קורס`],
        },
        {
          id: `wa-sem-polynomials`,
          desc: `בדיקת תכונות פולינומים בעלת עמידות קוונטית`,
          name: `קבוצת וואטסאפ של הקורס`,
          url: `https://chat.whatsapp.com/JYYPQwJ4h87CKnFqWSUyDX`,
          keywords: [`פולינומים`, `קוונטי`, `quantum`, `וואטסאפ`, `whatsapp`, `קורס`],
        },
        {
          id: `wa-sem-pac`,
          desc: `למידת PAC פרטית`,
          name: `קבוצת וואטסאפ של הקורס`,
          url: `https://chat.whatsapp.com/C9fIeuRcpQ9HkkNawsVaBu`,
          keywords: [`pac`, `פרטיות`, `וואטסאפ`, `whatsapp`, `קורס`],
        },
        {
          id: `wa-sem-community`,
          desc: `מדעי המחשב וקהילה`,
          name: `קבוצת וואטסאפ של הקורס`,
          url: `https://chat.whatsapp.com/LDrgKz5PAgJIeq9RmqXqqx`,
          keywords: [`קהילה`, `community`, `וואטסאפ`, `whatsapp`, `קורס`],
        },
        {
          id: `wa-sem-llm-eval`,
          desc: `סמינריון הערכה של מודלי שפה גדולים`,
          name: `קבוצת וואטסאפ של הקורס`,
          url: `https://chat.whatsapp.com/ISrCacRzp3hIygPXWHuIWx`,
          keywords: [`llm`, `מודלי שפה`, `וואטסאפ`, `whatsapp`, `קורס`],
        },
        {
          id: `wa-sem-advanced-ds`,
          desc: `מבני נתונים מתקדמים`,
          name: `קבוצת וואטסאפ של הקורס`,
          url: `https://chat.whatsapp.com/H3k2nDknNsgGFslfveT85r`,
          keywords: [`מבני נתונים`, `data structures`, `וואטסאפ`, `whatsapp`, `קורס`],
        },
        {
          id: `wa-sem-nlp-research`,
          desc: `סמינר מחקר בעיבוד שפה טבעית`,
          name: `קבוצת וואטסאפ של הקורס`,
          url: `https://chat.whatsapp.com/DZNeNumU9Mv1jxqt4ZwsGI`,
          keywords: [`nlp`, `שפה טבעית`, `וואטסאפ`, `whatsapp`, `קורס`],
        },
        {
          id: `wa-sem-bio`,
          desc: `סמינריון בביולוגיה חישובית`,
          name: `קבוצת וואטסאפ של הקורס`,
          url: `https://chat.whatsapp.com/FLJuj4faQ8jHkBe1AgfmLT`,
          keywords: [`ביולוגיה`, `biology`, `וואטסאפ`, `whatsapp`, `קורס`],
        },
        {
          id: `wa-sem-ethics-ai`,
          desc: `אתיקה ואינטליגנציה מלאכותית`,
          name: `קבוצת וואטסאפ של הקורס`,
          url: `https://chat.whatsapp.com/BgBsO8fpjx1BKSweNgur9u`,
          keywords: [`אתיקה`, `ethics`, `ai`, `וואטסאפ`, `whatsapp`, `קורס`],
        },
        {
          id: `wa-sem-verification`,
          desc: `סמינריון שיטות אימות לתוכנה`,
          name: `קבוצת וואטסאפ של הקורס`,
          url: `https://chat.whatsapp.com/CruVxyFvKj7Bpjpbnp2bEE`,
          keywords: [`אימות`, `verification`, `וואטסאפ`, `whatsapp`, `קורס`],
        },
        {
          id: `wa-sem-geometry`,
          desc: `סמינריון בגיאומטריה חישובית`,
          name: `קבוצת וואטסאפ של הקורס`,
          url: `https://chat.whatsapp.com/El3ziPqkjyj3GPZ6XyxJVq`,
          keywords: [`גיאומטריה`, `geometry`, `וואטסאפ`, `whatsapp`, `קורס`],
        },
        {
          id: `wa-sem-graphs`,
          desc: `סמינר מתקדם באלגוריתמים לגרפים`,
          name: `קבוצת וואטסאפ של הקורס`,
          url: `https://chat.whatsapp.com/EmPl6ay3nH34CBj2U21lsK`,
          keywords: [`גרפים`, `graphs`, `וואטסאפ`, `whatsapp`, `קורס`],
        },
      ],
    },
  ],

  // אירועי לוח השנה של המחלקה (מועדי הבחינות של שנה א'), נוספים ללוח המשותף שב-shared/data.js וממוינים איתו לפי תאריך.
  calendar: {
    events: [
      // מפגשי הזרקור של 13.12, מדפי החברות ב-biu-career-fair.com (נקראו 10.12.2026). דף הלו"ז שם סותר את דף החברה בשעה של התעשייה האווירית.
      { date: `2026-12-13`, time: `15:00`, title: `מפגשי זרקור וקריירה: חברות טכנולוגיה`, note: `סשנים מקוונים של 30 דקות, נרשמים לכל חברה בנפרד. IBI ב-15:00 (בוגרים), InfinityLabs ב-15:30 (מסלולי הכשרה לבוגרים), רפאל ב-16:00 (יש גם משרות סטודנט), מערך הדיגיטל הלאומי ב-17:00, Credito ב-17:30 (שנה ג' ובוגרים), NVIDIA ב-18:00 (משנה ב'; הדף שלה מציין הנדסת חשמל ומחשבים), התעשייה האווירית ב-19:00 (בוגרים; בלו"ז כתוב 18:30)`, link: { label: `הלו"ז וההרשמה`, url: `https://www.biu-career-fair.com/schedule` } },
      // מהמייל של מרכז גשר אקדמיה-תעסוקה של המחלקה, 15.11.2026.
      { date: `2026-11-24`, time: `18:00`, title: `NVIDIA בבר-אילן: הרצאה ופאנל, פתיחת מצעד החברות המובילות`, note: `בניין מוזיקה 1005, אודיטוריום 001. מתואר ראשון ועד דוקטורט, מספר המקומות מוגבל`, link: { label: `הרשמה`, url: `https://wkf.ms/4ijIvZZ` } },
      // מדף האירוע באתר המחלקה (cs.biu.ac.il/he/event/584918) ומייל המחלקה מ-30.11.2026.
      { date: `2026-12-13`, time: `09:30`, title: `האקתון אבטחת סוכני AI, עם Red Hat ו-Nebius`, note: `בניין 503, אודיטוריום 1 ומרחב הלמידה, עד 15:00. בחינם. פיתוח בצוותים עד 22.12 ואירוע סיום ב-30.12`, link: { label: `הרשמה`, url: `https://wkf.ms/3XP8UXy` } },
      // ממרכז גשר אקדמיה-תעסוקה: אירועי דצמבר שהמחלקה הפיצה במייל ב-7.12.2026, והמייל של המרכז מ-2.12.2026.
      { date: `2026-12-22`, time: `18:00`, title: `Waze בבר-אילן: מפגש 2 במצעד החברות המובילות`, note: `מפגש פתוח עם סמנכ"לית הטכנולוגיה והפיתוח של Waze, על AI וארכיטקטורה. בחינם, מספר המקומות מוגבל`, link: { label: `הרשמה`, url: `https://wkf.ms/48JYURN` } },
      // מדף המלגות של המחלקה (cs.biu.ac.il/he/scholarships), עודכן 16.11.2026.
      { date: `2027-01-01`, title: `מועד אחרון להגשה למלגות ולתוכניות המצוינות של המחלקה`, note: `טופס אחד לכל המלגות, הפרסים ותוכניות המצוינות`, link: { label: `מלגות המחלקה`, url: `https://cs.biu.ac.il/he/scholarships` } },
      // מועדי הבחינות: מסריקת הקטלוג (courses/catalog.json, 14.10.2026), ורועי וידא אותם מול לוח הבחינות באינ-בר ב-16.11.2026.
      { date: `2027-01-21`, time: `16:00`, title: `בחינה: מבוא למדעי המחשב, מועד א'`, guide: `exams` },
      { date: `2027-01-27`, time: `16:00`, title: `בחינה: מתמטיקה בדידה, מועד א'`, guide: `exams` },
      { date: `2027-02-02`, time: `16:00`, title: `בחינה: אלגברה ליניארית 1, מועד א'`, guide: `exams` },
      { date: `2027-02-07`, time: `16:00`, title: `בחינה: חשבון אינפיניטסימלי 1, מועד א'`, guide: `exams` },
      { date: `2027-02-11`, time: `16:00`, title: `בחינה: מבוא למדעי המחשב, מועד ב'`, guide: `exams` },
      { date: `2027-02-17`, time: `16:00`, title: `בחינה: מתמטיקה בדידה, מועד ב'`, guide: `exams` },
      { date: `2027-02-22`, time: `16:00`, title: `בחינה: אלגברה ליניארית 1, מועד ב'`, guide: `exams` },
      { date: `2027-02-26`, time: `09:00`, title: `בחינה: חשבון אינפיניטסימלי 1, מועד ב'`, guide: `exams` },
      { date: `2027-06-30`, time: `16:00`, title: `בחינה: מבנה מחשב, מועד א'`, guide: `exams` },
      { date: `2027-07-12`, time: `16:00`, title: `בחינה: אלגברה ליניארית 2, מועד א'`, guide: `exams` },
      { date: `2027-07-16`, time: `09:00`, title: `בחינה: חשבון אינפיניטסימלי 2, מועד א'`, guide: `exams` },
      { date: `2027-07-20`, time: `16:00`, title: `בחינה: הסתברות כללית למדעי המחשב, מועד א'`, guide: `exams` },
      { date: `2027-07-25`, time: `16:00`, title: `בחינה: מבנה מחשב, מועד ב'`, guide: `exams` },
      { date: `2027-08-05`, time: `16:00`, title: `בחינה: אלגברה ליניארית 2, מועד ב'`, guide: `exams` },
      { date: `2027-08-11`, time: `09:00`, title: `בחינה: חשבון אינפיניטסימלי 2, מועד ב'`, guide: `exams` },
      { date: `2027-08-22`, time: `16:00`, title: `בחינה: הסתברות כללית למדעי המחשב, מועד ב'`, guide: `exams` },
    ],
  },

  // שאלות של המחלקה, באותו פורמט כמו ב-shared/data.js. after: השאלה המשותפת שאחריה השאלה מופיעה בדף (בלי after: בסוף הרשימה).
  faq: [
    // רישום לקורסים
    {
      // מופיעה לפני השאלה המשותפת הזאת (ראו README), כי היא שמה את המזכירות של המחלקה.
      before: `איפה אפשר לראות מתי ואיפה ההרצאות של כל קורס?`,
      q: `מה עושים כשחסר לי קורס במערכת או שיש חפיפה?`,
      a: `פונים למחלקה דרך אינ-בר > בקשות ואישורים > פניה למחלקה, או למזכירות תואר ראשון של מדמ"ח: bsc@cs.biu.ac.il. בחפיפה כדאי קודם לבדוק אם אחד הקורסים נפתח גם בשעה אחרת.`,
      more: `אי אפשר להירשם לשני קורסים שהשעות שלהם חופפות. באותה פנייה למחלקה מטפלים גם בקורס חובה מלא, בנקודות זכות ובתנאי קדם. בסוף בודקים באינ-בר, במערכת שעות, שהכול נכון: האחריות להרכבת המערכת היא של הסטודנט.`,
      links: [`inbar`, `cs-contact`],
      guide: `registration`,
      sources: [{ label: `הנחיות הרישום`, url: `https://www.biu.ac.il/page/13336` }, { label: `שאלות נפוצות על רישום`, url: `https://www.biu.ac.il/page/Enrollment-FAQ` }],
      keywords: [`חפיפה`, `מזכירות`, `קורס חסר`, `קורס מלא`, `מערכת שעות`, `נקודות זכות`, `תנאי קדם`],
    },
    // קמפוס
    {
      // מופיעה אחרי השאלה המשותפת הזאת (ראו README). בלי after היא מופיעה בסוף.
      after: `איך נכנסים לקמפוס כשאין מאבטח בשער?`,
      q: `איך נכנסים למרחב הלמידה של מדמ"ח?`,
      a: `המרחב נמצא בקומת הקרקע של בניין מדעי המחשב (503), ונכנסים אליו עם האפליקציה My BLE-ID. בפעם הראשונה מורידים אותה ומבקשים במזכירות המחלקה (בניין 503, קומה 1) שיסדרו לכם אישור. האישור בתוקף עד סוף אוקטובר, ואז מאריכים אותו אצל יועץ המחשוב של המחלקה (המחלקה שולחת מייל עם המועדים). בכל כניסה פותחים את האפליקציה ולוחצים על Door 1 (עם Bluetooth דלוק).`,
      more: `המרחב פתוח תמיד, והחשמל דולק עד 00:00. לפעמים הדלת נתקעת לכמה דקות ולא מופיעה באפליקציה. מחכים קצת ומנסים שוב.`,
      guide: `cs-study-space`,
      sources: [],
      keywords: [`מרחב למידה`, `חדר לימוד`, `דלת`, `door`, `my ble-id`, `bluetooth`, `בלוטוס`, `מדמח`],
    },
    {
      // מופיעה אחרי השאלה המשותפת הזאת (ראו README). בלי after היא מופיעה בסוף.
      after: `איך נכנסים לקמפוס כשאין מאבטח בשער?`,
      q: `מה יש במרחב הלמידה של מדמ"ח?`,
      a: `שולחנות עם שקעים, קירות זכוכית מחיקים, ספות, חדרים סגורים עם מסך, ומטבחון עם מקרר, מיקרוגלים נפרדים לבשרי ולחלבי ותמי 4. זה המקום שבו יושבים ללמוד למבחנים, לעבוד על מטלות, לאכול או סתם לשבת עם חברים.`,
      more: `המרחב בבניין 503, בקומת הקרקע ובקומת הסטודיו. החדרים הסגורים הם כל הקודם זוכה, ואסור לשמור חדר עם חפץ וללכת.`,
      guide: `cs-study-space`,
      sources: [],
      keywords: [`מרחב למידה`, `חדרים`, `חדר`, `מסך`, `לוח`, `מחיק`, `שקעים`, `ספות`, `מטבחון`, `מקרר`, `מיקרוגל`, `תמי 4`, `לאכול`, `ללמוד`, `503`],
    },

    // לימודים ועזרה
    {
      // מופיעה אחרי השאלה המשותפת הזאת (ראו README). בלי after היא מופיעה בסוף.
      after: `איך מתחברים לאינטרנט בקמפוס?`,
      q: `איפה יש מבחנים וסיכומים משנים קודמות?`,
      a: `בדרייב מדמ"ח יש סיכומים ומבחנים משנים קודמות. לקורסי היסוד ביהדות יש דרייב נפרד.`,
      links: [`cs-drive`, `judaism-drive`],
      keywords: [`מבחנים`, `מבחנים קודמים`, `סיכומים`, `דרייב`, `יהדות`],
    },
    {
      // מופיעה אחרי השאלה המשותפת הזאת (ראו README). בלי after היא מופיעה בסוף.
      after: `איך מתחברים לאינטרנט בקמפוס?`,
      q: `איך פונים למזכירות של מדמ"ח?`,
      a: `מזכירות תואר ראשון: bsc@cs.biu.ac.il, או בטופס הפנייה באתר המחלקה (בוחרים "מזכירות תואר ראשון"). הטלפון של המחלקה: 03-5318866.`,
      more: `משרדי ההנהלה והמזכירות של המחלקה למדעי המחשב ובינה מלאכותית נמצאים בבניין 503, קומה 1.`,
      links: [`cs-contact`],
      guide: `help`,
      sources: [{ label: `יצירת קשר עם המחלקה למדעי המחשב`, url: `https://cs.biu.ac.il/contact` }, { label: `הסגל המנהלי של המחלקה`, url: `https://cs.biu.ac.il/he/administrative_staff` }],
      keywords: [`מזכירות`, `מדמח`, `מדעי המחשב`, `מחלקה`, `תואר ראשון`, `bsc`, `מייל`, `טלפון`, `פנייה`],
    },
    {
      // מופיעה אחרי השאלה המשותפת הזאת (ראו README). בלי after היא מופיעה בסוף. נבדק 16.11.2026.
      after: `איך מתחברים לאינטרנט בקמפוס?`,
      q: `מה צריך כדי לסיים את התואר?`,
      a: `החובות לתואר (קורסי חובה עם הרצאה ותרגול, קורסי בחירה וסמינר) כתובים בידיעון של המחלקה, לפי המסלול שלכם ולפי השנה שבה התחלתם ללמוד. כשמסיימים את כל החובות מגישים בקשה לסיום תואר דרך אינ-בר.`,
      more: `הידיעון של תשפ"ז עודכן ב-1.9.2026, והמחלקה כותבת שהתוכניות אינן סופיות וניתנות לשינויים, לכן כדאי לבדוק אותו שוב לפני כל רישום לקורסים. בשאלה על מסלול או על קורס ספציפי פונים למזכירות תואר ראשון.`,
      links: [`cs-contact`],
      guide: `help`,
      sources: [{ label: `ידיעון המחלקה למדעי המחשב, תשפ"ז`, url: `https://cs.biu.ac.il/he/Yedion` }, { label: `תוכנית הלימודים לתואר ראשון במדעי המחשב`, url: `https://cs.biu.ac.il/node/317` }, { label: `סיום תואר, דיקנאט הסטודנטים`, url: `https://stuad.biu.ac.il/node/58` }],
      keywords: [`סיום תואר`, `חובות`, `חובות לתואר`, `ידיעון`, `נקודות זכות`, `נ"ז`, `זכאות`, `תוכנית לימודים`, `קורסי חובה`, `בחירה`, `סמינר`],
    },
    {
      // מופיעה אחרי השאלה המשותפת הזאת (ראו README). בלי after היא מופיעה בסוף.
      after: `איך מתחברים לאינטרנט בקמפוס?`,
      q: `אני לא במדעי המחשב. האתר רלוונטי גם לי?`,
      a: `האתר נבנה לשנה א' במדעי המחשב, אבל חלק גדול ממנו משותף לכל בר-אילן: אינ-בר ותקופת השינויים, למדה ו-365, שכר לימוד, כניסה לקמפוס, השאטל, האוכל, הבחינות וזכויות המילואים. מה שספציפי למחלקה (קורסים, מזכירות, קבוצות הוואטסאפ של הקורסים והמחלקה, ידיעונים ומסלולים) נכון רק למדמ"ח. על המחלקה שלכם (מדעי המוח, פסיכולוגיה, ביולוגיה או כל אחת אחרת) שואלים באתר המחלקה ובמזכירות שלה.`,
      sources: [], // התשובה על האתר עצמו, אין לה מקור רשמי
      keywords: [`מדעי המוח`, `מוח`, `פסיכולוגיה`, `ביולוגיה`, `מחלקה אחרת`, `מחלקות אחרות`, `חוג`, `חד חוגי`, `משולב`, `מסלול`, `ידיעון`, `לא מדמח`, `רלוונטי`, `neuro`, `brain`, `psychology`],
    },
    {
      // מייל המחלקה "חונכויות מילואים תשפ"ז" מ-15.11.2026.
      after: `אני במילואים, מה מגיע לי בלימודים?`,
      q: `יש במדמ"ח חונכות למילואימניקים?`,
      a: `כן. בתשפ"ז המחלקה ממנה חונכים וסיוע לימודי לסטודנטים של מדמ"ח ששירתו לפחות 21 ימי מילואים בין 11.10.2026 ל-31.8.2027 וצברו פערים. ממלאים את הטופס של המחלקה ומצרפים אישורים על ימי השירות.`,
      more: `צריך טופס חדש לתשפ"ז: מה שהוגש בשנה שעברה לא תקף. הטופס רק לסטודנטים של המחלקה למדעי המחשב ובינה מלאכותית. יש גם קבוצת וואטסאפ של חונכים וחניכים מילואימניקים.`,
      links: [{ label: `טופס חונכות מילואים תשפ"ז`, url: `https://docs.google.com/forms/d/1oJ_-cJBKb91N0GH6XFiAhRxubOWwLgaq3mKWF1Vfb4E/viewform` }, `wa-reserves-mentors`, `mentor`],
      guide: `reserves`,
      sources: [], // מייל של המחלקה לסטודנטים, אין דף רשמי
      keywords: [`מילואים`, `חונכות`, `חונך`, `חונכים`, `שיעורי עזר`, `סיוע לימודי`, `פערים`, `השלמת חומר`, `21 ימים`, `טופס`],
    },
    {
      // מייל המחלקה "הבהרה בנוגע לקורס חזית המחקר" מ-16.11.2026.
      after: `איך מתחברים לאינטרנט בקמפוס?`,
      q: `הקורס "חזית המחקר" נחשב לקורסי הבחירה?`,
      a: `לא לנקודות. "חזית המחקר במדעי המחשב" (89-390) יכול להיחשב כאחד מקורסי התוכן באנגלית שנדרשים לתואר, אבל הוא נלמד מעבר למכסת הנקודות. נרשמים אליו באשכול קורסי הבחירה, ובכל זאת צריך להשלים 10 נ"ז בקורסי בחירה בלעדיו.`,
      links: [`cs-contact`],
      guide: `courses`,
      sources: [], // מייל של המחלקה לסטודנטים, אין דף רשמי
      keywords: [`חזית המחקר`, `89390`, `89-390`, `קורסי בחירה`, `בחירה`, `אנגלית`, `קורס באנגלית`, `קורסי תוכן באנגלית`, `נקודות זכות`, `נ"ז`, `10 נ"ז`, `סיום תואר`],
    },
    {
      q: `איך מתכוננים לראיונות עבודה ולמשרת סטודנט?`,
      a: `בראיונות טכניים כמעט תמיד פותרים שאלות קוד באלגוריתמים ובמבני נתונים. מתרגלים מראש, מהקל אל הקשה, באתר כמו Leet-For-Berger: בחינם, בלי הרשמה, עם שאלות לפי חברות וסימולטור ראיון.`,
      more: `החומר של מבני נתונים ואלגוריתמים מהתואר הוא הבסיס לרוב השאלות, אז כדאי להתחיל לתרגל כבר אחרי הקורס במבני נתונים. משרות ואירועי תעשייה של המחלקה מתפרסמים בלינקדאין שלה. את Leet-For-Berger בנה רועי כרמלי, שבנה גם את האתר הזה, והוא לא של האוניברסיטה.`,
      links: [`leet-for-berger`, `cs-linkedin`],
      sources: [], // המלצה של האתר, אין מקור רשמי
      keywords: [`ראיון עבודה`, `ראיונות עבודה`, `ראיון`, `הכנה לראיון`, `משרת סטודנט`, `עבודה`, `התמחות`, `סטאז'`, `לטקוד`, `ליטקוד`, `leetcode`, `שאלות קוד`, `מבחן בית`, `קריירה`],
    },
    {
      q: `לא מצאתי פה תשובה, למי כותבים?`,
      a: `כתבו לרועי כרמלי בקבוצת הוואטסאפ הראשית או בהודעה פרטית.`,
      links: [`mentor`, `wa-main`],
      guide: `help`,
      sources: [], // התשובה היא פנייה לרועי, אין לה מקור רשמי
      keywords: [`שאלה`, `עזרה`, `רועי`, `חונך`, `וואטסאפ`],
    },
  ],
};
