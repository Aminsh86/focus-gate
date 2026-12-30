const DEFAULT_API_URL = "https://script.google.com/macros/s/AKfycbwCx6xnmWMsDd6D4FLAYJllfIG6nvB-QQTgnNQ9URQRHB6pmDASdeIv2BMjRnb9CiBP/exec";

const COURSES = [
  {
    id: "dsa",
    title: "ساختمان داده و الگوریتم ها",
    chapters: ["طراحی و تحلیل الگوریتم", "تقسیم و حل", "لیست، پشته و صف", "درخت و BST", "هرم و صف اولویت", "گراف"]
  },
  {
    id: "java",
    title: "برنامه نویسی با جاوا",
    chapters: ["کلاس و کپسوله‌سازی", "وراثت و چندریختی", "Interface و Abstract", "کالکشن‌ها و Generics", "مدیریت خطا (Exceptions)"]
  },
  {
    id: "comp-struct",
    title: "ساختار و زبان کامپیوتر",
    chapters: ["نمایش اعداد و مدارها", "معماری مجموعه دستورالعمل", "خط لوله (Pipeline)", "سلسله‌مراتب حافظه و Cache"]
  },
  {
    id: "logic",
    title: "Logic Circuit",
    isEnglish: true,
    chapters: ["Boolean Algebra & K-Map", "Combinational Circuits", "Flip-Flops & Latches", "Sequential Circuits & FSM"]
  },
  {
    id: "asm",
    title: "80x86 Assembly Language",
    isEnglish: true,
    chapters: ["Registers & Memory Addressing", "Arithmetic & Flags", "Loops & Jumps", "Stack & Procedures"]
  },
  {
    id: "linear",
    title: "جبر خطی",
    chapters: ["فرم پلکانی و دستگاه‌ها", "فضای برداری و زیرفضا", "استقلال خطی، پایه و بُعد", "تعامد و گرام-اشمیت", "مقادیر و بردارهای ویژه"]
  },
  {
    id: "stats",
    title: "آمار و احتمال مهندسی",
    chapters: ["احتمال شرطی و قضیه بیز", "متغیرهای تصادفی گسسته", "متغیرهای تصادفی پیوسته", "امید ریاضی و واریانس", "قضیه حد مرکزی"]
  },
  {
    id: "ict-eng",
    title: "Professional English ICT",
    isEnglish: true,
    chapters: ["Networking & Internet", "Software Engineering", "Cybersecurity", "AI & Data Science"]
  },
  {
    id: "arch",
    title: "معماری کامپیوتر",
    chapters: ["ارزیابی کارایی و قانون آمدال", "طراحی پردازنده و Datapath", "موازی‌سازی و Superscalar", "حافظه مجازی و Cache"]
  },
  {
    id: "automata",
    title: "نظریه زبان ها و ماشین (اتوماتا)",
    chapters: ["DFA و NFA", "عبارات منظم و لم تزریق", "گرامر مستقل از متن (CFG)", "ماشین پشته (PDA)", "ماشین تورینگ"]
  },
  {
    id: "other-sci",
    title: "سایر علمی",
    chapters: ["ریاضیات عمومی", "فیزیک پایه", "روش فاینمن و مفاهیم آزاد"]
  },
  {
    id: "culture",
    title: "سینمایی و ادبی و فرهنگی",
    chapters: ["تحلیل فیلم و روایت", "نقد کتاب و ادبیات", "تاریخ و فلسفه"]
  }
];
