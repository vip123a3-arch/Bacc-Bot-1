// المنهج الدراسي الكامل — الصف الأول الثانوي (مصر)
// كل مادة لها: اسم، أيقونة، لون، ووحدات؛ كل وحدة لها دروس.

export type Lesson = { id: string; title: string };
export type Unit = { id: string; title: string; lessons: Lesson[] };
export type Subject = {
  id: string;
  name: string;
  icon: string;
  color: string; // tailwind gradient classes
  units: Unit[];
};

const toLessons = (titles: string[]): Lesson[] =>
  titles.map((t, i) => ({ id: `l${i + 1}`, title: t }));

export const CURRICULUM: Subject[] = [
  {
    id: "history",
    name: "التاريخ المصري",
    icon: "🏛️",
    color: "from-amber-500 to-orange-600",
    units: [
      {
        id: "u1",
        title: "مدخل لدراسة حضارة مصر والعالم القديم",
        lessons: toLessons([
          "الحضارة والتاريخ",
          "مصادر دراسة الحضارات",
          "عوامل قيام الحضارات",
        ]),
      },
      {
        id: "u2",
        title: "حضارة مصر القديمة",
        lessons: toLessons([
          "ملامح من تاريخ مصر القديمة",
          "الحياة الاقتصادية",
          "الحياة السياسية والإدارية",
          "الحياة الاجتماعية",
          "الحياة الدينية",
          "الحياة الثقافية والفكرية",
        ]),
      },
    ],
  },
  {
    id: "math",
    name: "الرياضيات",
    icon: "📐",
    color: "from-blue-500 to-indigo-600",
    units: [
      {
        id: "algebra",
        title: "الجبر",
        lessons: toLessons([
          "حل معادلات الدرجة الثانية في متغير واحد",
          "مقدمة عن الأعداد المركبة",
          "العمليات على الأعداد المركبة",
          "تحديد نوع جذري المعادلة التربيعية",
          "العلاقة بين جذري المعادلة ومعاملاتها",
          "تكوين المعادلة التربيعية متى علم جذراها",
          "بحث إشارة الدالة",
          "حل متباينات الدرجة الثانية",
        ]),
      },
      {
        id: "trig",
        title: "حساب المثلثات",
        lessons: toLessons([
          "الزاوية الموجهة",
          "القياس الستيني والدائري",
          "الدوال المثلثية ومقلوباتها",
          "الزوايا المنتسبة",
          "التمثيل البياني للدوال المثلثية",
          "إيجاد قياس زاوية بمعلومية إحدى نسبها",
        ]),
      },
      {
        id: "geometry",
        title: "الهندسة المستوية",
        lessons: toLessons([
          "تشابه المضلعات والمثلثات",
          "النسبة بين مساحتي مضلعين متشابهين",
          "المستقيمات المتوازية والأجزاء المتناسبة",
          "منصفا الزاوية والأجزاء المتناسبة",
          "تطبيقات التناسب في الدائرة",
        ]),
      },
    ],
  },
  {
    id: "science",
    name: "العلوم المتكاملة",
    icon: "🔬",
    color: "from-emerald-500 to-teal-600",
    units: [
      {
        id: "u1",
        title: "استدامة الحياة في النظام البيئي المائي",
        lessons: toLessons([
          "المكونات الحية وغير الحية",
          "الخصائص الفيزيائية للماء",
          "التفاعلات الكيميائية وتأثيرها",
          "التوازن الحامضي والقاعدي",
          "تكنولوجيا حماية الأنظمة المائية",
        ]),
      },
      {
        id: "u2",
        title: "الغلاف الجوي والتغيرات المناخية",
        lessons: toLessons([
          "تركيب الغلاف الجوي وطبقاته",
          "تأثير الصوبة الزجاجية والاحتباس الحراري",
          "التفاعلات الكيميائية للهواء الجوي",
        ]),
      },
    ],
  },
  {
    id: "arabic",
    name: "اللغة العربية",
    icon: "📗",
    color: "from-rose-500 to-red-600",
    units: [
      {
        id: "grammar",
        title: "النحو",
        lessons: toLessons([
          "كان التامة والناقصة",
          "كاد وأخواتها",
          "إعمال اسم الفاعل",
          "إعمال صيغ المبالغة",
          "إعمال اسم المفعول",
        ]),
      },
      {
        id: "rhetoric",
        title: "البلاغة",
        lessons: toLessons([
          "التعبير الحقيقي والمجازي",
          "التشبيه",
          "الاستعارة",
        ]),
      },
      {
        id: "literature",
        title: "الأدب",
        lessons: toLessons([
          "الأدب في العصر الجاهلي",
          "عصر صدر الإسلام",
          "العصر الأموي",
        ]),
      },
    ],
  },
  {
    id: "philosophy",
    name: "الفلسفة والمنطق",
    icon: "🧭",
    color: "from-purple-500 to-violet-600",
    units: [
      {
        id: "u1",
        title: "التفكير الإنساني",
        lessons: toLessons([
          "مفهومه، خصائصه وأهميته",
          "أساليبه",
          "عوامل الوقوع في الأخطاء",
        ]),
      },
      {
        id: "u2",
        title: "الفلسفة ونشأتها وتطورها",
        lessons: toLessons(["نشأة الفلسفة وتعريفاتها"]),
      },
      {
        id: "u3",
        title: "خصائص التفكير الفلسفي ومهاراته",
        lessons: toLessons(["خصائص التفكير الفلسفي ومهاراته"]),
      },
    ],
  },
  {
    id: "english",
    name: "اللغة الإنجليزية",
    icon: "🇬🇧",
    color: "from-sky-500 to-blue-600",
    units: [
      {
        id: "units",
        title: "Units 1–6",
        lessons: toLessons([
          "Unit 1: Getting away",
          "Unit 2: Supporting the community",
          "Unit 3: Improving lives",
          "Unit 4: Making new friends",
          "Unit 5: Staying safe",
          "Unit 6: Learning from literature",
        ]),
      },
    ],
  },
  {
    id: "french",
    name: "اللغة الفرنسية",
    icon: "🇫🇷",
    color: "from-indigo-500 to-blue-700",
    units: [
      {
        id: "units",
        title: "Unités",
        lessons: toLessons([
          "Unité 0: Bienvenue en classe",
          "Unité 1: Le club de ma classe",
          "Unité 2: Le club des artistes",
        ]),
      },
    ],
  },
  {
    id: "german",
    name: "اللغة الألمانية",
    icon: "🇩🇪",
    color: "from-slate-500 to-gray-700",
    units: [
      {
        id: "units",
        title: "Lektionen",
        lessons: toLessons(["Lektion 1: Hallo!", "Lektion 2: Das ist meine Familie"]),
      },
    ],
  },
  {
    id: "religion",
    name: "التربية الدينية الإسلامية",
    icon: "🕌",
    color: "from-green-600 to-emerald-700",
    units: [
      {
        id: "u1",
        title: "عقيدة وقيم",
        lessons: toLessons(["عقيدة وقيم"]),
      },
      {
        id: "u2",
        title: "الإسلام والعمل البناء",
        lessons: toLessons(["الإسلام والعمل البناء"]),
      },
      {
        id: "u3",
        title: "السيرة والعبادات",
        lessons: toLessons(["غزوة بدر الكبرى"]),
      },
    ],
  },
  {
    id: "python",
    name: "لغة بايثون والذكاء الاصطناعي",
    icon: "🐍",
    color: "from-yellow-500 to-amber-600",
    units: [
      {
        id: "basics",
        title: "أساسيات بايثون",
        lessons: toLessons([
          "دالة الطباعة",
          "المتغيرات",
          "العمليات الحسابية",
          "الجمل الشرطية",
        ]),
      },
    ],
  },
];

export const getSubject = (id: string) => CURRICULUM.find((s) => s.id === id);
