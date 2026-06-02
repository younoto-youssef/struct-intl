import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "en" | "ar" | "tr";

type Ctx = {
  lang: Lang;
  toggle: () => void;
  setLang: (l: Lang) => void;
  t: (en: string) => string;
};

// EN → AR dictionary. Keys are the exact English source strings used in the UI.
const ar: Record<string, string> = {
  // Header / nav / common CTAs
  "Home": "الرئيسية",
  "Services": "الخدمات",
  "Technical Edge": "التميز التقني",
  "Projects": "المشاريع",
  "Contact": "تواصل معنا",
  "Request Proposal": "اطلب عرضًا",
  "Struct International": "ستركت إنترناشيونال",

  // Footer
  "Navigate": "روابط",
  "Struct International Limited — a Grade A structural engineering consultancy delivering world-class, code-compliant design across Qatar, the wider GCC and Türkiye.":
    "ستركت إنترناشيونال ليمتد — استشارات هندسة إنشائية من الدرجة الأولى، نقدّم تصاميم عالمية مطابقة للأكواد في قطر ودول الخليج وتركيا.",
  "ISO 9001 · 14001 · 45001 Certified": "حاصلون على شهادات الأيزو 9001 · 14001 · 45001",
  "Office 45B, Bldg 219, Al Emadi Business Sq., C Ring Road, Doha, Qatar":
    "مكتب 45B، مبنى 219، مربع العمادي للأعمال، طريق الدائري الثالث، الدوحة، قطر",
  "All rights reserved.": "جميع الحقوق محفوظة.",
  "Doha · Istanbul · GCC": "الدوحة · إسطنبول · دول الخليج",

  // Home — Hero
  "Grade A Structural Engineering Consultancy": "استشارات هندسة إنشائية من الدرجة الأولى",
  "Global Structural Engineering Expertise — ": "خبرة هندسة إنشائية عالمية — ",
  "Building Confidence": "نبني الثقة",
  ", Anywhere.": "، في أي مكان.",
  "A premier Grade A engineering consultancy delivering world-class, code-compliant structures across Qatar, the wider GCC region, and Türkiye.":
    "بيت خبرة هندسي من الدرجة الأولى يقدّم منشآت عالمية المستوى ومطابقة للأكواد في قطر ودول الخليج وتركيا.",
  "Explore Our Expertise": "استكشف خبراتنا",
  "Review Technical Credentials": "اطلع على الاعتمادات التقنية",

  // Home — Stats labels
  "Combined regional experience": "خبرة إقليمية متراكمة",
  "Value of projects supervised": "قيمة المشاريع المُشرف عليها",
  "Designed globally": "صُمِّمت عالميًا",
  "International codes mastered": "كود دولي يتم إتقانها",
  "+ Years": "+ سنة",
  "B+ QAR": " مليار+ ر.ق",
  "M+ Sqm": " مليون+ م²",
  "+": "+",

  // Home — Capabilities
  "// 01 — Capabilities": "// 01 — القدرات",
  "Engineered for resilience. Delivered with precision.": "هندسةٌ للصمود. وتنفيذٌ بالدقة.",
  "Structural Design": "التصميم الإنشائي",
  "From concept validation through to construction drafting.": "من تحقق المفهوم حتى رسومات التنفيذ.",
  "Composite & Steel": "المركّبات والصلب",
  "Long-span systems and optimized load pathways.": "أنظمة طويلة الباعة ومسارات أحمال مُحسَّنة.",
  "100% BIM-Native": "نمذجة BIM 100%",
  "Coordinated, clash-free, material-optimized delivery.": "تسليم منسّق وخالٍ من التعارضات ومُحسَّن للمواد.",
  "Code Compliance": "الالتزام بالأكواد",
  "ACI, Eurocodes, ASCE, BS, QCS — natively fluent.": "ACI وEurocodes وASCE وBS وQCS — إتقان كامل.",

  // Home — BIM section
  "// 02 — Technology": "// 02 — التقنية",
  "100% BIM-native delivery.": "تسليم بنمذجة BIM 100%.",
  "Every project is modelled in advanced BIM workflows — driving unmatched spatial coordination, clash detection, error reduction and material optimization from concept through handover.":
    "كل مشروع يُنمذج عبر تدفقات BIM متقدمة — مما يحقق تنسيقًا مكانيًا فائقًا، وكشف التعارضات، وتقليل الأخطاء، وتحسين المواد من المفهوم حتى التسليم.",
  "Federated multi-discipline coordination": "تنسيق متعدد التخصصات مُوحَّد",
  "Quantity take-offs from authoritative source": "حصر كميات من مصدر موثوق واحد",
  "Constructability validation at LOD 400": "التحقق من قابلية التنفيذ عند LOD 400",
  "Digital twin handover": "تسليم بنموذج توأم رقمي",
  "See the technical stack": "اطلع على المنظومة التقنية",

  // Home — Trusted by
  "// 03 — Trusted by": "// 03 — يثقون بنا",
  "Partners across government and enterprise.": "شركاء من القطاعين الحكومي والخاص.",

  // Home — Certifications
  "// 04 — Certifications": "// 04 — الاعتمادات",
  "Independently audited. Internationally accredited.": "مُدقَّقون باستقلالية. ومعتمدون دوليًا.",
  "Our integrated management system is certified to ISO 9001, ISO 14001 and ISO 45001 by IAS-accredited bodies.":
    "نظام إدارتنا المتكامل حاصل على شهادات ISO 9001 وISO 14001 وISO 45001 من جهات معتمدة من IAS.",
  "Quality Management System": "نظام إدارة الجودة",
  "Environmental Management System": "نظام الإدارة البيئية",
  "Occupational Health & Safety": "الصحة والسلامة المهنية",

  // Home — CTA
  "Have a structure to engineer?": "هل لديك منشأ تحتاج إلى هندسته؟",
  "Bring us your scheme — from feasibility through detailed design and on-site supervision. We respond within one business day.":
    "أرسل لنا مخططك — من دراسة الجدوى إلى التصميم التفصيلي والإشراف الموقعي. نرد خلال يوم عمل واحد.",
  "Start a Project": "ابدأ مشروعًا",

  // Services page
  "// Services": "// الخدمات",
  "Six practice areas. One engineering standard.": "ست مجالات تخصص. ومعيار هندسي واحد.",
  "From sub-grade foundations to long-span steel roofs, our integrated team delivers structurally efficient, code-compliant, BIM-coordinated design.":
    "من الأساسات تحت الأرضية إلى أسقف الصلب طويلة الباعة، يقدّم فريقنا تصاميم فعّالة إنشائيًا، مطابقة للأكواد، ومنسّقة عبر BIM.",
  "All capabilities at a glance": "كل القدرات في لمحة",
  "Structural Design Services": "خدمات التصميم الإنشائي",
  "Comprehensive analysis from initial concept validation through to structural drafting.": "تحليل شامل من تحقق المفهوم الأولي حتى رسومات الإنشاء.",
  "Concept feasibility & scheme studies": "دراسات الجدوى والمفاهيم",
  "Linear & non-linear analysis (FEA)": "تحليل خطي ولاخطي (العناصر المحدودة)",
  "Detailed design & coordinated drafting": "تصميم تفصيلي ورسومات منسّقة",
  "Peer review & code-compliance audit": "مراجعة الأقران وتدقيق مطابقة الأكواد",
  "Reinforced Concrete Design": "تصميم الخرسانة المسلحة",
  "Specialized detailing for durability, high-strength concrete layouts, and localized QCS alignments.":
    "تفصيل متخصص للديمومة، ومنشآت خرسانة عالية المقاومة، وتوافق مع متطلبات QCS المحلية.",
  "Post-tensioned & flat-slab systems": "أنظمة سابقة الإجهاد والبلاطات المسطحة",
  "High-strength concrete mixes (≥ C60)": "خلطات خرسانة عالية المقاومة (≥ C60)",
  "Crack-width & durability control": "التحكم في عرض الشقوق والديمومة",
  "Full QCS / ACI 318 / EC2 compliance": "التزام كامل بـ QCS / ACI 318 / EC2",
  "Steel Structure Design": "تصميم المنشآت الفولاذية",
  "Advanced structural steel framing, long-span roof systems, and complex connection detailing.":
    "هياكل صلب متقدمة، وأنظمة أسقف طويلة الباعة، وتفاصيل وصلات معقّدة.",
  "Long-span truss & space-frame roofs": "أسقف جمالونات وإطارات فراغية طويلة الباعة",
  "Moment & braced lateral systems": "أنظمة جانبية بعزوم ومساند",
  "Bolted & welded connection design": "تصميم وصلات ملولبة وملحومة",
  "AISC 360 / EC3 / BS 5950": "AISC 360 / EC3 / BS 5950",
  "Composite Buildings Design": "تصميم المباني المركّبة",
  "Integrating structural steel and concrete components to optimize load pathways and weight distribution.":
    "دمج عناصر الصلب والخرسانة لتحسين مسارات الأحمال وتوزيع الوزن.",
  "Composite floor systems (decking)": "أنظمة أرضيات مركّبة (decking)",
  "Steel-concrete column hybrids": "أعمدة هجينة من الصلب والخرسانة",
  "Optimized stiffness / weight ratio": "نسبة صلابة/وزن مُحسَّنة",
  "EC4 composite code mastery": "إتقان كود المركّبات EC4",
  "Geo-Structures & Geotechnical": "المنشآت الجيوتقنية وميكانيكا التربة",
  "Deep foundation designs, shoring systems, piling configurations, and earth retention systems.":
    "تصاميم أساسات عميقة، وأنظمة دعم وحفر، وتشكيلات خوازيق، وأنظمة سند تربة.",
  "Bored & secant pile design": "تصميم خوازيق محفورة ومتقاطعة",
  "Diaphragm walls & soil nailing": "جدران داي افرام وتثبيت تربة بالمسامير",
  "Raft & combined foundations": "أساسات لبشة ومركبة",
  "Soil-structure interaction modelling": "نمذجة التفاعل بين التربة والمنشأ",
  "Construction Supervision & PM": "الإشراف على التنفيذ وإدارة المشاريع",
  "Comprehensive onsite inspection, shop drawing reviews, and quality assurance workflows.":
    "تفتيش موقعي شامل، ومراجعة رسومات التنفيذ، وآليات ضمان الجودة.",
  "Site engineering & RFI management": "هندسة موقعية وإدارة استفسارات (RFI)",
  "Shop drawing & method statement review": "مراجعة رسومات التنفيذ وبيانات الطرق",
  "QA / QC inspection regime": "منظومة تفتيش QA / QC",
  "Progress, cost & risk reporting": "تقارير التقدم والتكلفة والمخاطر",

  // Projects page
  "// Projects": "// المشاريع",
  "Engineered work, by typology.": "أعمال هندسية مصنّفة حسب النوع.",
  "Each project below carries a technical spec sheet — codes used, total area, and the engineering system selected.":
    "كل مشروع يحتوي على ورقة مواصفات تقنية — الأكواد المستخدمة، والمساحة الإجمالية، والنظام الإنشائي المختار.",
  "All": "الكل",
  "High-Rise": "أبراج شاهقة",
  "Mixed-Use": "متعدد الاستخدامات",
  "Industrial": "صناعي",
  "Close ✕": "إغلاق ✕",
  "Technical Spec Sheet": "ورقة المواصفات التقنية",
  "Code Used": "الكود المستخدم",
  "Total Area": "المساحة الإجمالية",
  "Engineering Type": "النظام الإنشائي",
  "Lusail Pinnacle Tower": "برج لوسيل بيناكل",
  "Lusail, Qatar": "لوسيل، قطر",
  "52-storey Grade-A commercial tower with outrigger lateral system, wind-tunnel validated.":
    "برج تجاري من الدرجة الأولى من 52 طابقًا بنظام جانبي outrigger ومُحقَّق عبر نفق هوائي.",
  "Al Emadi Mixed-Use Complex": "مجمع العمادي متعدد الاستخدامات",
  "C Ring Road, Doha": "الطريق الدائري الثالث، الدوحة",
  "Two residential towers on a 4-level retail podium with shared post-tensioned transfer slab.":
    "برجان سكنيان فوق منصة تجارية من 4 طوابق مع بلاطة نقل مشتركة سابقة الإجهاد.",
  "Industrial Logistics Hub": "مركز الخدمات اللوجستية الصناعي",
  "Ras Laffan, Qatar": "رأس لفان، قطر",
  "60 m clear-span tapered portal frames with composite mezzanine and crane-rated runways.":
    "إطارات بوابية مدبّبة بباع صافٍ 60م مع طابق ميزانين مركّب ومسارات أوناش.",
  "West Bay Corporate Tower": "برج الخليج الغربي للأعمال",
  "West Bay, Doha": "الخليج الغربي، الدوحة",
  "Seismic-resilient core-wall design with belt-truss outriggers at mid- and roof-level.":
    "تصميم جدران نواة مقاومة للزلازل مع outriggers جمالونية في المنتصف والسقف.",
  "Pearl Residences Phase II": "مساكن اللؤلؤة — المرحلة الثانية",
  "The Pearl, Doha": "اللؤلؤة، الدوحة",
  "Twin residential towers with PT flat-slab system optimizing slab depths to 220 mm.":
    "برجان سكنيان توأمان بنظام بلاطات مسطحة سابقة الإجهاد بسماكة 220 ملم.",
  "Heavy Industries Workshop": "ورشة الصناعات الثقيلة",
  "Mesaieed, Qatar": "مسيعيد، قطر",
  "Pre-engineered long-span steel workshop with 50-ton overhead cranes and composite floors.":
    "ورشة فولاذية مسبقة الهندسة طويلة الباعة مع أوناش علوية 50 طن وأرضيات مركّبة.",

  // Technical Edge
  "// The Technical Edge": "// التميز التقني",
  "Codes mastered. Models federated. Risk reduced.": "أكواد متقنة. نماذج موحّدة. مخاطر مُخفَّضة.",
  "Compliance and technology are not add-ons — they are the chassis of our practice.":
    "الالتزام والتقنية ليسا إضافات — بل هما هيكل ممارستنا المهنية.",
  "// 01 — Compliance Engine": "// 01 — محرك الالتزام",
  "Fluent in ": "إتقان ",
  " design codes & ": " كود تصميم و ",
  " loading codes.": " كود تحميل.",
  "From the Qatar Construction Specifications to the latest Eurocode amendments — our engineers map every project to the right code family from day one.":
    "من المواصفات القطرية للبناء حتى أحدث تعديلات Eurocode — يربط مهندسونا كل مشروع بعائلة الأكواد الصحيحة منذ اليوم الأول.",
  "Code Family": "عائلة الأكواد",
  "ACI (American Concrete Institute)": "ACI (المعهد الأمريكي للخرسانة)",
  "Eurocodes": "الأكواد الأوروبية",
  "ASCE / AISC (USA)": "ASCE / AISC (الولايات المتحدة)",
  "British Standards": "المعايير البريطانية",
  "QCS — Qatar Construction Specifications": "QCS — المواصفات القطرية للبناء",
  "Loading & Seismic": "أحمال وزلازل",
  "QCS 2014 — Sections 1–28": "QCS 2014 — الأقسام 1–28",
  "Ashghal QHSE": "أشغال QHSE",
  "QCDD Fire Code": "كود الحريق QCDD",
  "// 02 — BIM Showcase": "// 02 — عرض BIM",
  "100% BIM. Every project. Every discipline.": "BIM 100%. لكل مشروع. ولكل تخصص.",
  "From LOD 200 schematic models through to LOD 400 fabrication-ready and LOD 500 as-built — coordinated against architecture, MEP and civil.":
    "من نماذج LOD 200 التخطيطية حتى LOD 400 الجاهزة للتصنيع وLOD 500 كما نُفِّذت — مُنسَّقة مع المعماري والميكانيكي والمدني.",
  "Parametric": "بارامترية",
  "Federated": "موحّدة",
  "Quantified": "مُكمَّمة",
  "BIM, in detail": "BIM بالتفصيل",
  "What LOD do you deliver at?": "بأي مستوى تفصيل (LOD) تسلِّمون؟",
  "We model structural elements to LOD 350–400 by default, supporting fabrication and constructability validation. LOD 500 as-built models are delivered on supervised projects.":
    "نُنمذِج العناصر الإنشائية افتراضيًا عند LOD 350–400، دعمًا للتصنيع والتحقق من قابلية التنفيذ. ونسلّم نماذج LOD 500 كما نُفِّذت في المشاريع المُشرف عليها.",
  "Which platforms do you use?": "ما المنصات التي تستخدمونها؟",
  "Autodesk Revit + Robot Structural Analysis, ETABS, SAP2000, SAFE, Tekla Structures, Navisworks for federated coordination, and BIM 360 / ACC for common data environments.":
    "Autodesk Revit مع Robot Structural Analysis وETABS وSAP2000 وSAFE وTekla Structures، وNavisworks للتنسيق الموحَّد، وBIM 360 / ACC كبيئة بيانات مشتركة.",
  "How does BIM reduce risk?": "كيف تُقلِّل BIM المخاطر؟",
  "Federated models surface clashes before site, quantities trace back to a single source of truth, and parametric updates propagate across drawings — collapsing rework cycles.":
    "النماذج الموحّدة تكشف التعارضات قبل التنفيذ، والكميات تعود إلى مصدر موثوق واحد، والتحديثات البارامترية تنتشر عبر الرسومات — مما يُقلِّص دورات إعادة العمل.",
  "Do you support digital twins?": "هل تدعمون التوائم الرقمية؟",
  "Yes. We hand over coordinated as-built models with embedded asset metadata, ready for facility-management integration.":
    "نعم. نُسلِّم نماذج منسّقة كما نُفِّذت مع بيانات أصول مدمجة، جاهزة للتكامل مع إدارة المنشآت.",
  "// 03 — Workflow": "// 03 — منهجية العمل",
  "From brief to handover.": "من الاستلام إلى التسليم.",
  "Brief & Feasibility": "الاستلام ودراسة الجدوى",
  "Code & Loading Setup": "إعداد الأكواد والأحمال",
  "Analysis & Design": "التحليل والتصميم",
  "BIM Coordination": "تنسيق BIM",
  "Supervision & Handover": "الإشراف والتسليم",

  // Contact
  "// Contact": "// تواصل معنا",
  "Bring us your scheme.": "أرسل لنا مخططك.",
  "We respond to qualified enquiries within one business day. Reach out via phone, WhatsApp or email — or drop into the Doha office.":
    "نرد على الاستفسارات المؤهّلة خلال يوم عمل واحد. تواصل معنا عبر الهاتف أو واتساب أو البريد — أو زرنا في مكتب الدوحة.",
  "Office": "المكتب",
  "Office 45B, Building 219": "مكتب 45B، مبنى 219",
  "Al Emadi Business Square": "مربع العمادي للأعمال",
  "C Ring Road, Doha, Qatar": "طريق الدائري الثالث، الدوحة، قطر",
  "Phone": "الهاتف",
  "WhatsApp": "واتساب",
  "Message us →": "راسلنا →",
  "Mon–Thu · 08:00–18:00 AST": "الإثنين–الخميس · 08:00–18:00 بتوقيت الدوحة",
  "Email": "البريد الإلكتروني",
  "Request a proposal": "اطلب عرضًا",
  "Tell us about your project": "أخبرنا عن مشروعك",
  "Full Name": "الاسم الكامل",
  "Your name": "اسمك",
  "Company": "الشركة",
  "Company / Developer": "الشركة / المطوّر",
  "you@company.com": "you@company.com",
  "+974 ...": "+974 ...",
  "Project Brief": "وصف المشروع",
  "Project type, location, area, programme...": "نوع المشروع، الموقع، المساحة، البرنامج الزمني...",
  "Send Enquiry": "أرسل الاستفسار",
  "Thank you — our partners team will reply within one business day.":
    "شكرًا لك — سيرد فريق الشراكات خلال يوم عمل واحد.",

  // 404 / error
  "Error 404": "خطأ 404",
  "Page not found": "الصفحة غير موجودة",
  "The structural element you requested is not in our drawing set.": "العنصر الإنشائي المطلوب غير موجود في مجموعة رسوماتنا.",
  "Return home": "العودة للرئيسية",
  "This page didn't load": "تعذّر تحميل الصفحة",
  "Something went wrong.": "حدث خطأ ما.",
  "Try again": "حاول مجددًا",
  "Go home": "للرئيسية",
};

// EN → TR dictionary. Covers the same keys as the Arabic dictionary so the
// language button switches the full UI. Untranslated keys fall back to English.
const tr: Record<string, string> = {
  // Header / nav / common CTAs
  "Home": "Ana Sayfa",
  "About": "Hakkımızda",
  "Services": "Hizmetler",
  "Technical Edge": "Teknik Üstünlük",
  "Codes": "Standartlar",
  "ISO": "ISO",
  "Projects": "Projeler",
  "Contact": "İletişim",
  "Request Proposal": "Teklif İste",
  "Struct International": "Struct International",

  // Footer
  "Navigate": "Menü",
  "Struct International Limited — a Grade A structural engineering consultancy delivering world-class, code-compliant design across Qatar, the wider GCC and Türkiye.":
    "Struct International Limited — Katar, Körfez bölgesi ve Türkiye genelinde dünya standartlarında, kod uyumlu tasarımlar sunan A Sınıfı yapı mühendisliği danışmanlık firması.",
  "ISO 9001 · 14001 · 45001 Certified": "ISO 9001 · 14001 · 45001 Sertifikalı",
  "Office 45B, Bldg 219, Al Emadi Business Sq., C Ring Road, Doha, Qatar":
    "Ofis 45B, Bina 219, Al Emadi Business Sq., C Ring Yolu, Doha, Katar",
  "All rights reserved.": "Tüm hakları saklıdır.",
  "Doha · Istanbul · GCC": "Doha · İstanbul · Körfez",

  // Home — Hero
  "Grade A Structural Engineering Consultancy": "A Sınıfı Yapı Mühendisliği Danışmanlığı",
  "Global Structural Engineering Expertise — ": "Küresel Yapı Mühendisliği Uzmanlığı — ",
  "Building Confidence": "Güven İnşa Ediyoruz",
  ", Anywhere.": ", Her Yerde.",
  "A premier Grade A engineering consultancy delivering world-class, code-compliant structures across Qatar, the wider GCC region, and Türkiye.":
    "Katar, Körfez bölgesi ve Türkiye'de dünya standartlarında, kod uyumlu yapılar sunan önde gelen A Sınıfı mühendislik danışmanlığı.",
  "Explore Our Expertise": "Uzmanlığımızı Keşfedin",
  "Review Technical Credentials": "Teknik Referansları İnceleyin",

  // Stats
  "Combined regional experience": "Birikmiş bölgesel deneyim",
  "Value of projects supervised": "Denetlenen projelerin değeri",
  "Designed globally": "Küresel olarak tasarlandı",
  "International codes mastered": "Hakim olunan uluslararası kodlar",
  "+ Years": "+ Yıl",
  "B+ QAR": " Milyar+ QAR",
  "M+ Sqm": " Milyon+ m²",
  "+": "+",

  // Capabilities
  "// 01 — Capabilities": "// 01 — Yetkinlikler",
  "Engineered for resilience. Delivered with precision.": "Dayanıklılık için tasarlandı. Hassasiyetle teslim edildi.",
  "Structural Design": "Yapısal Tasarım",
  "From concept validation through to construction drafting.": "Konsept doğrulamadan inşaat çizimine kadar.",
  "Composite & Steel": "Kompozit ve Çelik",
  "Long-span systems and optimized load pathways.": "Uzun açıklıklı sistemler ve optimize yük yolları.",
  "100% BIM-Native": "%100 BIM-Yerel",
  "Coordinated, clash-free, material-optimized delivery.": "Koordineli, çakışmasız, malzeme optimize teslim.",
  "Code Compliance": "Kod Uyumluluğu",
  "ACI, Eurocodes, ASCE, BS, QCS — natively fluent.": "ACI, Eurocodes, ASCE, BS, QCS — tam hakimiyet.",

  // BIM
  "// 02 — Technology": "// 02 — Teknoloji",
  "100% BIM-native delivery.": "%100 BIM-yerel teslim.",
  "Every project is modelled in advanced BIM workflows — driving unmatched spatial coordination, clash detection, error reduction and material optimization from concept through handover.":
    "Her proje gelişmiş BIM iş akışlarında modellenir — eşsiz mekansal koordinasyon, çakışma tespiti, hata azaltma ve malzeme optimizasyonu sağlar.",
  "Federated multi-discipline coordination": "Birleşik çok disiplinli koordinasyon",
  "Quantity take-offs from authoritative source": "Yetkili kaynaktan miktar çıkarımları",
  "Constructability validation at LOD 400": "LOD 400'de inşa edilebilirlik doğrulaması",
  "Digital twin handover": "Dijital ikiz teslimi",
  "See the technical stack": "Teknik altyapıyı görün",

  // Trusted by
  "// 03 — Trusted by": "// 03 — Bize güvenenler",
  "Partners across government and enterprise.": "Kamu ve kurumsal alanda ortaklar.",

  // Certifications
  "// 04 — Certifications": "// 04 — Sertifikalar",
  "Independently audited. Internationally accredited.": "Bağımsız denetlenmiş. Uluslararası akredite.",
  "Our integrated management system is certified to ISO 9001, ISO 14001 and ISO 45001 by IAS-accredited bodies.":
    "Entegre yönetim sistemimiz IAS akrediteli kuruluşlarca ISO 9001, ISO 14001 ve ISO 45001 sertifikalıdır.",
  "Quality Management System": "Kalite Yönetim Sistemi",
  "Environmental Management System": "Çevre Yönetim Sistemi",
  "Occupational Health & Safety": "İş Sağlığı ve Güvenliği",

  // CTA
  "Have a structure to engineer?": "Mühendislik gerektiren bir yapınız mı var?",
  "Bring us your scheme — from feasibility through detailed design and on-site supervision. We respond within one business day.":
    "Projenizi bize getirin — fizibiliteden detaylı tasarıma ve saha denetimine kadar. Bir iş günü içinde yanıt veriyoruz.",
  "Start a Project": "Projeye Başla",

  // Services
  "// Services": "// Hizmetler",
  "Design. Model. Supervise.": "Tasarla. Modelle. Denetle.",
  "End-to-end.": "Uçtan uca.",
  "Civil | Structural Engineering Consultancy — from sub-grade foundations to long-span steel roofs, delivered through BIM-integrated workflows.":
    "İnşaat | Yapı Mühendisliği Danışmanlığı — temellerden uzun açıklıklı çelik çatılara kadar, BIM entegre iş akışlarıyla.",
  "// 01 — Design": "// 01 — Tasarım",
  "Structural Design Services": "Yapısal Tasarım Hizmetleri",
  "Analysis, Design, Calculation, Drawings — across concrete, steel, geo-structures and composite systems.":
    "Analiz, Tasarım, Hesaplama, Çizim — beton, çelik, jeo-yapılar ve kompozit sistemler.",
  "// 02 — Modeling": "// 02 — Modelleme",
  "BIM Integrated Modeling": "BIM Entegre Modelleme",
  "Shop | Fabric Drawings. Reporting & Scheduling. 100% BIM-native delivery.":
    "İmalat çizimleri. Raporlama ve programlama. %100 BIM-yerel teslim.",
  "// 03 — P.M Supervision Construction": "// 03 — P.M Denetim İnşaat",
  "Across every construction stage.": "Her inşaat aşamasında.",
  "// 04 — Portfolio Matrix": "// 04 — Portföy Matrisi",
  "Materials, structures, drawings & reports.": "Malzemeler, yapılar, çizimler ve raporlar.",
  "Reinforced Concrete Design": "Betonarme Tasarım",
  "Steel Structure Design": "Çelik Yapı Tasarımı",
  "Geo-Structures": "Jeo-Yapılar",
  "Composite Structures": "Kompozit Yapılar",
  "BIM Integrated Modeling — Concrete": "BIM Entegre Modelleme — Beton",
  "BIM Integrated Modeling — Steel": "BIM Entegre Modelleme — Çelik",
  "BIM Integrated Modeling — Composite": "BIM Entegre Modelleme — Kompozit",
  "BIM Integrated Modeling — Rebars": "BIM Entegre Modelleme — Donatı",
  "Pre-Construction Stage Services": "İnşaat Öncesi Aşama Hizmetleri",
  "Ongoing Construction Stage Services": "İnşaat Aşaması Hizmetleri",
  "Post-Construction Stage Services": "İnşaat Sonrası Aşama Hizmetleri",
  "Materials": "Malzemeler",
  "Structures": "Yapılar",
  "Drawings": "Çizimler",
  "Reports": "Raporlar",

  // Projects
  "// Projects": "// Projeler",
  "Engineered work, by typology.": "Tipolojiye göre mühendislik işleri.",
  "All": "Tümü",
  "High-Rise": "Yüksek Yapı",
  "Mixed-Use": "Karma Kullanım",
  "Industrial": "Endüstriyel",

  // Technical Edge
  "// The Technical Edge": "// Teknik Üstünlük",
  "Codes mastered. Models federated. Risk reduced.": "Hakim kodlar. Birleşik modeller. Azaltılmış risk.",

  // Contact
  "// Contact": "// İletişim",
  "Bring us your scheme.": "Projenizi bize getirin.",
  "We respond to qualified enquiries within one business day. Reach out via phone, WhatsApp or email — or drop into the Doha office.":
    "Bir iş günü içinde yanıtlıyoruz. Telefon, WhatsApp veya e-posta ile bize ulaşın — ya da Doha ofisimize uğrayın.",
  "Office": "Ofis",
  "Phone": "Telefon",
  "WhatsApp": "WhatsApp",
  "Message us →": "Bize yazın →",
  "Email": "E-posta",
  "Request a proposal": "Teklif iste",
  "Tell us about your project": "Projeniz hakkında bilgi verin",
  "Full Name": "Ad Soyad",
  "Your name": "Adınız",
  "Company": "Şirket",
  "Company / Developer": "Şirket / Geliştirici",
  "Project Brief": "Proje Özeti",
  "Project type, location, area, programme...": "Proje tipi, konum, alan, program...",
  "Send Enquiry": "Talep Gönder",
  "Thank you — our partners team will reply within one business day.":
    "Teşekkürler — ekibimiz bir iş günü içinde yanıtlayacaktır.",

  // 404
  "Error 404": "Hata 404",
  "Page not found": "Sayfa bulunamadı",
  "Return home": "Ana sayfaya dön",
  "Try again": "Tekrar dene",
  "Go home": "Ana sayfa",
};

const dictionaries: Record<Lang, Record<string, string>> = { en: {}, ar, tr };

const LanguageContext = createContext<Ctx | null>(null);

const LANG_ORDER: Lang[] = ["en", "ar", "tr"];

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const saved = (typeof window !== "undefined" && (localStorage.getItem("siec-lang") as Lang)) || "en";
    if (LANG_ORDER.includes(saved)) setLangState(saved);
  }, []);

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = lang;
      // Keep LTR layout for all languages — only translate words.
      document.documentElement.dir = "ltr";
      localStorage.setItem("siec-lang", lang);
    }
  }, [lang]);

  const value: Ctx = {
    lang,
    setLang: setLangState,
    toggle: () =>
      setLangState((l) => LANG_ORDER[(LANG_ORDER.indexOf(l) + 1) % LANG_ORDER.length]),
    t: (en) => dictionaries[lang][en] ?? en,
  };

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
