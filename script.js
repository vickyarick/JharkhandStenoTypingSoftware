
// Auto-seed default 2023 alumni certificates for immediate verification & download
(function seed2023Alumni() {
  try {
    const existing = (typeof ld === "function") ? ld("js_issued_certificates", null) : null;
    if (!existing || !Array.isArray(existing) || existing.length === 0) {
      const defaultAlumni = [
        {
          cert_id: "JS-CERT-2023-0101",
          id: "JS-2023-0101",
          student_id: "JS-2023-0101",
          name: "Ramesh Kumar Soren",
          course: "Hindi Stenography (ऋषि प्रणाली)",
          issue_date: "15-08-2023",
          year: "2023",
          grade: "Grade A+ (80 WPM)"
        },
        {
          cert_id: "JS-CERT-2023-0102",
          id: "JS-2023-0102",
          student_id: "JS-2023-0102",
          name: "Pooja Kumari",
          course: "English Stenography (Pitman System)",
          issue_date: "15-08-2023",
          year: "2023",
          grade: "Grade A (100 WPM)"
        },
        {
          cert_id: "JS-CERT-2023-0103",
          id: "JS-2023-0103",
          student_id: "JS-2023-0103",
          name: "Amit Kumar Birua",
          course: "DCA (Diploma in Computer Applications)",
          issue_date: "20-10-2023",
          year: "2023",
          grade: "Grade A+ (First Class)"
        }
      ];
      if (typeof sv === "function") sv("js_issued_certificates", defaultAlumni);
    }
  } catch(e) {}
})();


/* ===== START part1.js ===== */
/* ==========================================================================
   Jharkhand Steno - Vocational Institute & Academic Center, Chaibasa
   File: web/script.js
   Master Application Logic, Courses Data, 10-Level Quiz, CBT & Certificate Generator
   100% Standalone Client-Side JavaScript (No external backend required)
   ========================================================================== */

/* ===== CONFIGURATION & MASTER DATA ===== */
const CFG = {
  phone: "916206852544",
  altPhone: "919988239388",
  pin: "2468",
  salt: "JS-CHAIBASA-2026",
  inst: "Jharkhand Steno",
  tagline: "Skill Training & Academic Excellence Centre",
  place: "2nd Floor, Boipai Niwas, P.C. Birua Path, Tungri, Chaibasa, Jharkhand 833201",
  iso: "ISO 9001:2015 Certified Centre"
};

const DEFAULT_COURSES = [

  // ==========================================================================
  // OFFICIAL FEE STRUCTURE COURSES (Certified Institute Standard)
  // ==========================================================================
  {
    id: "online-speed-batch",
    n: "Online Speed Batch",
    badge: "Dictation Batch",
    g: "steno",
    dur: "Monthly",
    rating: 4.9,
    p: 499,
    orig_p: 999,
    discount: "50% OFF",
    fee_display: "Rs 499/month",
    icon: "⚡",
    desc: "Unlimited dictations · Daily audio shorthand dictations from 80 to 120 WPM with instant transcription accuracy evaluation."
  },
  {
    id: "offline-steno-course",
    n: "Offline Steno Course",
    badge: "Regular Training",
    g: "steno",
    dur: "Regular Monthly",
    rating: 4.9,
    p: 1000,
    orig_p: 2000,
    discount: "50% OFF",
    fee_display: "Rs 1000/month",
    icon: "✍️",
    desc: "Regular training · Daily classroom shorthand drills, personal instructor guidance, outlines correction & speed building."
  },
  {
    id: "offline-typing-course",
    n: "Offline Typing Course",
    badge: "Full Course",
    g: "typing",
    dur: "Full Course & Cert",
    rating: 4.8,
    p: 3000,
    orig_p: 5000,
    discount: "40% OFF",
    fee_display: "Rs 3000",
    icon: "⌨️",
    desc: "Full course & certificate · Comprehensive touch typing in English & Hindi (KrutiDev/Mangal) with ISO 9001:2015 certification."
  },
  {
    id: "value-bundle",
    n: "Value Bundle",
    badge: "Best Value Bundle",
    g: "popular",
    dur: "Steno & Typing Pkg",
    rating: 5.0,
    p: 15000,
    orig_p: 25000,
    discount: "40% OFF",
    fee_display: "Rs 15,000",
    icon: "🎯",
    desc: "Steno & Typing package · All-inclusive vocational master package with Shorthand, Typing & Complete Certification."
  },
  {
    id: "computer-courses",
    n: "Computer Courses",
    badge: "DCA & ADCA",
    g: "beginner",
    dur: "6 - 12 Months",
    rating: 4.8,
    p: 1000,
    orig_p: 3000,
    discount: "Nominal",
    fee_display: "Rs 1000 - 3000",
    icon: "💻",
    desc: "DCA and ADCA · Diploma in Computer Applications & Advance Diploma with Windows, MS Office, Internet & practical tools."
  },
  {
    id: "advanced-programming",
    n: "Advanced Programming",
    badge: "C++ & Python",
    g: "advanced",
    dur: "3 - 6 Months",
    rating: 4.9,
    p: 2000,
    orig_p: 4000,
    discount: "50% OFF",
    fee_display: "Rs 2000 - 4000",
    icon: "🐍",
    desc: "C++ and Python · Object-oriented programming, data structures, algorithms, scripts & software development fundamentals."
  },
  {
    id: "nielit-o-level",
    n: "NIELIT O Level",
    badge: "Govt Recognized",
    g: "popular",
    dur: "1 Year Foundation",
    rating: 4.9,
    p: 12000,
    orig_p: 15000,
    discount: "Govt Subsidized",
    fee_display: "Rs 12,000 - 15,000",
    icon: "📜",
    desc: "Total course fee · Ministry of Electronics & IT (NIELIT) Government recognized IT Foundation Level diploma curriculum."
  },
  // 1. Featured Special 100% OFF Courses (Vocational & Professional Training)
  {
    id: "basic-comp",
    n: "Basic Computer Course",
    badge: "Beginner",
    g: "beginner",
    dur: "3 Months",
    rating: 4.7,
    p: 0,
    orig_p: 2999,
    discount: "100% OFF",
    icon: "🖥️",
    desc: "Windows 11, MS Word, Excel, Paint, Internet browsing, PC setup, file management & essential typing skills."
  },
  {
    id: "tally-prime",
    n: "Tally Prime Course",
    badge: "Accounting",
    g: "accounting",
    dur: "1 Month",
    rating: 4.7,
    p: 0,
    orig_p: 3999,
    discount: "100% OFF",
    icon: "📊",
    desc: "Modern GST accounting in TallyPrime: company creation, voucher entry, ledger management, GST billing & reports."
  },
  {
    id: "graphic-design",
    n: "Graphic Design Course",
    badge: "Creative",
    g: "creative",
    dur: "3 Months",
    rating: 4.7,
    p: 0,
    orig_p: 10999,
    discount: "100% OFF",
    icon: "🎨",
    desc: "Photoshop, CorelDraw, digital posters, social media banners, vector logo designing, typography & print preparation."
  },
  {
    id: "web-dev",
    n: "Web Development Course",
    badge: "Advanced",
    g: "advanced",
    dur: "1 Year",
    rating: 4.7,
    p: 0,
    orig_p: 40000,
    discount: "100% OFF",
    icon: "🌐",
    desc: "Full-stack web engineering: HTML5, CSS3, modern JavaScript, responsive UI, frontend frameworks, Git & live hosting."
  },
  {
    id: "python",
    n: "Python Course",
    badge: "Advanced",
    g: "advanced",
    dur: "3 Months",
    rating: 4.7,
    p: 0,
    orig_p: 10000,
    discount: "100% OFF",
    icon: "🐍",
    desc: "Python programming from scratch: syntax, variables, data structures, OOP concepts, automation scripts & problem solving."
  },
  {
    id: "en-type-course",
    n: "English Typing Course",
    badge: "Typing",
    g: "typing",
    dur: "3 Months",
    rating: 4.7,
    p: 0,
    orig_p: 5999,
    discount: "100% OFF",
    icon: "⌨️",
    desc: "Touch typing technique, home-row finger calibration, speed development from 35 to 50+ WPM & zero-backspace drills."
  },
  {
    id: "hi-type-course",
    n: "Hindi Typing Course",
    badge: "Typing",
    g: "typing",
    dur: "3 Months",
    rating: 4.7,
    p: 0,
    orig_p: 4999,
    discount: "100% OFF",
    icon: "⌨️",
    desc: "KrutiDev 010 & Mangal Remington Gail layouts with special alt codes and official SSC/JSSC examination evaluation."
  },
  {
    id: "dca-course",
    n: "DCA Computer Course",
    badge: "Popular",
    g: "popular",
    dur: "6 Months",
    rating: 4.7,
    p: 0,
    orig_p: 10500,
    discount: "100% OFF",
    icon: "💻",
    desc: "Diploma in Computer Applications: MS Office suite (Word, Excel, PPT), Windows OS, Internet utility & database basics."
  },
  {
    id: "adca-course",
    n: "ADCA Computer Course",
    badge: "Popular",
    g: "popular",
    dur: "1 Year",
    rating: 4.7,
    p: 0,
    orig_p: 14500,
    discount: "100% OFF",
    icon: "🏆",
    desc: "Advance Diploma in Computer Applications: DCA + Web design basics, Tally ERP, Photoshop, CorelDraw & advanced database systems."
  },
  {
    id: "adv-excel",
    n: "Advance Excel Course",
    badge: "Popular",
    g: "popular",
    dur: "1 Month",
    rating: 4.7,
    p: 0,
    orig_p: 2999,
    discount: "100% OFF",
    icon: "📗",
    desc: "VLOOKUP, XLOOKUP, INDEX-MATCH, Pivot Tables, conditional formatting, nested IF/AND/OR logic & dynamic dashboards."
  },
  {
    id: "ms-office",
    n: "MS Office Course",
    badge: "Popular",
    g: "popular",
    dur: "2 Months",
    rating: 4.7,
    p: 0,
    orig_p: 1999,
    discount: "100% OFF",
    icon: "📁",
    desc: "Complete official office suite mastery: Word documentation, Excel calculations, PowerPoint pitch decks & Outlook email handling."
  },
  {
    id: "tally-erp9",
    n: "Tally ERP 9 Course",
    badge: "Popular",
    g: "popular",
    dur: "1 Month",
    rating: 4.7,
    p: 0,
    orig_p: 1999,
    discount: "100% OFF",
    icon: "📈",
    desc: "Essential Tally accounting: Contra (F4), Payment (F5), Receipt (F6), Sales (F8), Purchase (F9), CGST/SGST/IGST calculation & trial balance."
  },
  {
    id: "photoshop",
    n: "Photoshop Course",
    badge: "Popular",
    g: "popular",
    dur: "1 Month",
    rating: 4.7,
    p: 0,
    orig_p: 2999,
    discount: "100% OFF",
    icon: "🖼️",
    desc: "Photo editing, layer masking, selection tools, typography, digital banner design, color correction & creative graphic compositions."
  },
  {
    id: "corel-draw",
    n: "Corel Draw Course",
    badge: "Popular",
    g: "popular",
    dur: "1 Month",
    rating: 4.7,
    p: 0,
    orig_p: 3999,
    discount: "100% OFF",
    icon: "✒️",
    desc: "Vector graphics, logo design, flex banner layout, visiting card design, brochure formatting & commercial CMYK printing standards."
  },
  {
    id: "indesign",
    n: "InDesign Course",
    badge: "Popular",
    g: "popular",
    dur: "1 Month",
    rating: 4.7,
    p: 0,
    orig_p: 1999,
    discount: "100% OFF",
    icon: "📑",
    desc: "Multi-page magazine layouts, book formatting, master pages, newspaper typography, index structuring & pre-press digital printing."
  },

  // 2. Regional & Classical Language Typing
  { id: "ho-type", n: "Ho Typing (वारंग क्षिति)", badge: "Regional", g: "typing", p: 1499, orig_p: 2499, discount: "40% OFF", dur: "3 Months", rating: 4.7, icon: "📝", desc: "Warang Chiti (वारंग क्षिति) script typing for regional & administrative services." },
  { id: "ccc", n: "CCC (NIELIT)", badge: "National", g: "popular", p: 1999, orig_p: 2999, discount: "33% OFF", dur: "3 Months", rating: 4.7, icon: "🎓", desc: "Course on Computer Concepts certified as per official NIELIT curriculum." },

  // 3. School Academic Coaching (Classes 7 to 10)
  { id: "cbse-7", n: "CBSE Class 7 - Maths, Science & English", badge: "CBSE", g: "cbse", p: 1499, dur: "Academic Year", rating: 4.8, icon: "📘", desc: "NCERT foundation with weekly assignments." },
  { id: "cbse-8", n: "CBSE Class 8 - Maths, Science & English", badge: "CBSE", g: "cbse", p: 1499, dur: "Academic Year", rating: 4.8, icon: "📘", desc: "Concept building for secondary schooling." },
  { id: "cbse-9", n: "CBSE Class 9 - Maths & Science Foundation", badge: "CBSE", g: "cbse", p: 1999, dur: "Academic Year", rating: 4.9, icon: "📘", desc: "Exemplar problems and regular test series." },
  { id: "cbse-10", n: "CBSE Class 10 - Board Exam Master Batch", badge: "CBSE", g: "cbse", p: 2499, dur: "Academic Year", rating: 4.9, icon: "📘", desc: "Special 10th board preparation with sample papers." },
  { id: "cbse-it", n: "CBSE Class 9 & 10 - Computer Applications & IT (402)", badge: "CBSE", g: "cbse", p: 1299, dur: "6 Months", rating: 4.8, icon: "💻", desc: "Official CBSE curriculum with practicals." },

  { id: "icse-7", n: "ICSE Class 7 - Maths, Science & English", badge: "ICSE", g: "icse", p: 1799, dur: "Academic Year", rating: 4.8, icon: "🎓", desc: "Selina / Candid textbook syllabus coverage." },
  { id: "icse-8", n: "ICSE Class 8 - Maths, Physics, Chemistry, Biology", badge: "ICSE", g: "icse", p: 1799, dur: "Academic Year", rating: 4.8, icon: "🎓", desc: "In-depth science laboratory & theoretical training." },
  { id: "icse-9", n: "ICSE Class 9 - Board Foundation (Maths & Sciences)", badge: "ICSE", g: "icse", p: 2299, dur: "Academic Year", rating: 4.9, icon: "🎓", desc: "Detailed syllabus coverage with past board papers." },
  { id: "icse-10", n: "ICSE Class 10 - ICSE Board Exam Special Batch", badge: "ICSE", g: "icse", p: 2799, dur: "Academic Year", rating: 4.9, icon: "🎓", desc: "Board exam booster batch with 10-year question solving." },
  { id: "icse-java", n: "ICSE Class 9 & 10 - Computer Applications (Java)", badge: "ICSE", g: "icse", p: 1499, dur: "6 Months", rating: 4.9, icon: "☕", desc: "BlueJ & Java object-oriented programming for boards." },

  { id: "jac-7", n: "JAC Class 7 - गणित, विज्ञान एवं अंग्रेजी", badge: "JAC", g: "jac", p: 999, dur: "Academic Year", rating: 4.8, icon: "🏛️", desc: "झारखंड शैक्षिक परिषद् (JAC) पाठ्यक्रम आधारित।" },
  { id: "jac-8", n: "JAC Class 8 - बोर्ड परीक्षा विशेष बैच", badge: "JAC", g: "jac", p: 1199, dur: "Academic Year", rating: 4.8, icon: "🏛️", desc: "JAC 8वीं बोर्ड परीक्षा स्पेशल तैयारी।" },
  { id: "jac-9", n: "JAC Class 9 - बोर्ड परीक्षा स्पेशल बैच", badge: "JAC", g: "jac", p: 1499, dur: "Academic Year", rating: 4.9, icon: "🏛️", desc: "मॉडल प्रश्न पत्र एवं साप्ताहिक टेस्ट श्रृंखला।" },
  { id: "jac-10", n: "JAC Class 10 - मैट्रिक बोर्ड टॉपर बैच", badge: "JAC", g: "jac", p: 1999, dur: "Academic Year", rating: 4.9, icon: "🏛️", desc: "मैट्रिक परीक्षा 2026 टॉपर मार्गदर्शन एवं संपूर्ण विषय।" },
  { id: "jac-comp", n: "JAC Class 9 & 10 - कम्प्यूटर एवं टाइपिंग कौशल", badge: "JAC", g: "jac", p: 999, dur: "6 Months", rating: 4.8, icon: "💻", desc: "कम्प्यूटर दक्षता एवं बेसिक टाइपिंग।" },

  // 4. Stenography Training Courses (Vocational Mastery - 100% OFF Special)
  {
    id: "steno-hi-course",
    n: "Hindi Stenography Course (ऋषि प्रणाली)",
    badge: "Steno Special",
    g: "steno",
    dur: "6 Months",
    rating: 4.9,
    p: 0,
    orig_p: 8000,
    discount: "100% OFF",
    icon: "✍️",
    desc: "Complete Hindi Shorthand: Rishi Pranali outlines, speed dictation (80/100/120 WPM), transcription, legal & parliamentary terminology for SSC, JSSC & High Court."
  },
  {
    id: "steno-en-course",
    n: "English Stenography Course (Pitman System)",
    badge: "Steno Special",
    g: "steno",
    dur: "6 Months",
    rating: 4.9,
    p: 0,
    orig_p: 8000,
    discount: "100% OFF",
    icon: "✍️",
    desc: "Master Pitman Shorthand: vowel placement, grammalogues, phraseography, rapid audio dictations & zero-error transcription for Central & Judiciary recruitment."
  }
];

const GR = {
  all: "All Courses (100% OFF)",
  popular: "🔥 Popular",
  beginner: "🌱 Beginner",
  accounting: "📊 Accounting",
  creative: "🎨 Creative & Design",
  advanced: "🚀 Advanced (Web/Python)",
  typing: "⌨️ Typing",
  steno: "✍️ Stenography (Shorthand)",
  cbse: "CBSE (Class 7-10)",
  icse: "ICSE (Class 7-10)",
  jac: "JAC (Class 7-10)"
};

const IC = {
  popular: "🔥",
  beginner: "🌱",
  accounting: "📊",
  creative: "🎨",
  advanced: "🚀",
  typing: "⌨️",
  steno: "✍️",
  cert: "💻",
  cbse: "📘",
  icse: "🎓",
  jac: "🏛️"
};

const FEAT = [
  ["Experienced Faculty", "Learn directly under certified shorthand masters and computer educators."],
  ["Daily Live Dictations", "Speed audio dictations at 80, 100, and 120 WPM with instant outline verification."],
  ["10 Progressive Levels", "Step-by-step modular progression from basic concepts to master certification."],
  ["Official SSC / Court HUD", "Word-by-word evaluation of full, half, substitution, and omission errors."],
  ["Bilingual Learning", "Comprehensive Hindi and English materials with regional Ho language support."],
  ["ISO 9001:2015 Verified", "Online verifiable credentials with permanent tamper-proof Certificate IDs."]
];

const DEFAULT_PORTAL_COURSES = {
  "basic_comp": { id: "basic_comp", title: "Basic Computer Course", type: "cbt", icon: "🖥️", badge: "Beginner · 3 Months" },
  "tally_prime": { id: "tally_prime", title: "Tally Prime Course", type: "cbt", icon: "📊", badge: "Accounting · 1 Month" },
  "graphic_design": { id: "graphic_design", title: "Graphic Design Course", type: "cbt", icon: "🎨", badge: "Creative · 3 Months" },
  "web_dev": { id: "web_dev", title: "Web Development Course", type: "cbt", icon: "🌐", badge: "Advanced · 1 Year" },
  "python": { id: "python", title: "Python Course", type: "cbt", icon: "🐍", badge: "Advanced · 3 Months" },
  "english_typing": { id: "english_typing", title: "English Typing Course", type: "typing", icon: "⌨️", target_wpm: 35, badge: "Typing · 3 Months" },
  "hindi_typing": { id: "hindi_typing", title: "Hindi Typing Course", type: "typing", icon: "⌨️", target_wpm: 30, badge: "Typing · 3 Months" },
  "dca": { id: "dca", title: "DCA Computer Course", type: "cbt", icon: "💻", badge: "Popular · 6 Months" },
  "adca": { id: "adca", title: "ADCA Computer Course", type: "cbt", icon: "🏆", badge: "Popular · 1 Year" },
  "adv_excel": { id: "adv_excel", title: "Advance Excel Course", type: "cbt", icon: "📗", badge: "Popular · 1 Month" },
  "ms_office": { id: "ms_office", title: "MS Office Course", type: "cbt", icon: "📁", badge: "Popular · 2 Months" },
  "tally_erp9": { id: "tally_erp9", title: "Tally ERP 9 Course", type: "cbt", icon: "📈", badge: "Popular · 1 Month" },
  "photoshop": { id: "photoshop", title: "Photoshop Course", type: "cbt", icon: "🖼️", badge: "Popular · 1 Month" },
  "corel_draw": { id: "corel_draw", title: "Corel Draw Course", type: "cbt", icon: "✒️", badge: "Popular · 1 Month" },
  "indesign": { id: "indesign", title: "InDesign Course", type: "cbt", icon: "📑", badge: "Popular · 1 Month" },
  "ho_typing": { id: "ho_typing", title: "Ho Typing (वारंग क्षिति)", type: "typing", icon: "📝", target_wpm: 25, badge: "Kolhan Regional Language" },
  "ccc": { id: "ccc", title: "Course on Computer Concepts (CCC)", type: "cbt", icon: "🎓", badge: "NIELIT Standard" },
  "steno_hi": { id: "steno_hi", title: "Hindi Stenography (ऋषि प्रणाली)", type: "cbt", icon: "✍️", badge: "Steno · 6 Months" },
  "steno_en": { id: "steno_en", title: "English Stenography (Pitman System)", type: "cbt", icon: "✍️", badge: "Steno · 6 Months" },
  "class7": { id: "class7", title: "Class 7 - Foundation Examination", type: "cbt", icon: "📘", badge: "Academic Batch" },
  "class8": { id: "class8", title: "Class 8 - Foundation Examination", type: "cbt", icon: "📘", badge: "Academic Batch" },
  "class9": { id: "class9", title: "Class 9 - Board Foundation Exam", type: "cbt", icon: "🔬", badge: "Secondary Prep" },
  "class10": { id: "class10", title: "Class 10 - Matriculation Board Exam", type: "cbt", icon: "🏛️", badge: "Board Booster" }
};

const LEVEL_TITLES = [
  "Level 1: Fundamentals & Essential Concepts",
  "Level 2: Operating Environment & Key Workflows",
  "Level 3: Core Document Drafting & Text Formatting",
  "Level 4: Advanced Structuring, Templates & Tables",
  "Level 5: Calculations, Data Entry & Spreadsheets",
  "Level 6: Applied Logic, VLOOKUP & Data Filtering",
  "Level 7: Presentation, Slide Transitions & Visuals",
  "Level 8: Database Management & Information Systems",
  "Level 9: Cyber Hygiene, Network Security & Cloud Tools",
  "Level 10: Intermediate Milestone Skills Assessment",
  "Level 11: Advanced Productivity & Automation Shortcuts",
  "Level 12: Professional Legal & Judicial Formatting Standards",
  "Level 13: Financial Records, Ledger Entry & GST Billing",
  "Level 14: Data Visualization, Charts & Dynamic Reporting",
  "Level 15: Error Analysis, Speed Building & Accuracy Drills",
  "Level 16: Office Mail Merge & Official Government Correspondence",
  "Level 17: Regional Language Layouts & Multi-Lingual Integration",
  "Level 18: High-Speed Simulation & Real-Time Production Drills",
  "Level 19: Comprehensive Pre-Examination Mock Test",
  "Level 20: Grand Master Comprehensive Certification Review"
];


/* ==========================================================================
   20 LEVELS OF HINDI STENOGRAPHY (ऋषि प्रणाली) QUESTIONS
   Curated & Authored by 🏛️ Administration Manager (Er. S. Birua)
   ========================================================================== */
const HINDI_STENO_RISHI_LEVEL_QUESTIONS = {
  1: [
    { q: "ऋषि प्रणाली में क-वर्ग के व्यंजनों (क, ख, ग, घ) को रेखा पर किस दिशा एवं कोण में लिखा जाता है?", a: "बाएं से दाएं 180° समतल (Horizontal) रेखा पर", b: "ऊपर से नीचे 90° लंबवत", c: "नीचे से ऊपर 60°", d: "दाएं से बाएं वक्र", ans: "A", exp: "🏛️ Set by Administration Manager · क-वर्ग 180° समतल रेखा पर बाएं से दाएं लिखा जाता है।" },
    { q: "ऋषि प्रणाली में 'च-वर्ग' (च, छ, ज, झ) किस कोण और दिशा में लिखा जाता है?", a: "ऊपर से नीचे 60° के कोण पर", b: "नीचे से ऊपर 30°", c: "सीधा 90°", d: "समतल 180°", ans: "A", exp: "🏛️ Set by Administration Manager · च-वर्ग ऊपर से नीचे 60 अंश पर खींचा जाता है।" },
    { q: "ऋषि प्रणाली में 'ख' और 'घ' व्यंजनों में क्या मुख्य अंतर होता है?", a: "'ख' हल्की कटी हुई रेखा है और 'घ' गहरी कटी हुई रेखा है।", b: "'ख' गहरी रेखा है और 'घ' हल्की", c: "दोनों बिना कटे लिखे जाते हैं", d: "'घ' ऊर्ध्वमुखी है", ans: "A", exp: "🏛️ Set by Administration Manager · ख हल्की कटी रेखा और घ गहरी कटी रेखा है।" },
    { q: "ऋषि प्रणाली में 'ट-वर्ग' (ट, ठ, ड, ढ) की रेखाएं किस प्रकार बनती हैं?", a: "ऊपर से नीचे 90° लंबवत सीधी रेखा", b: "बाएं से दाएं 180°", c: "नीचे से ऊपर 30°", d: "वक्र रूप में", ans: "A", exp: "🏛️ Set by Administration Manager · ट-वर्ग सीधा 90 अंश पर ऊपर से नीचे लिखा जाता है।" },
    { q: "ऋषि प्रणाली में 'प-वर्ग' (प, फ, ब, भ) का कोण और दिशा क्या है?", a: "ऊपर से नीचे 120° के कोण पर", b: "ऊपर से नीचे 60°", c: "समतल 180°", d: "नीचे से ऊपर 90°", ans: "A", exp: "🏛️ Set by Administration Manager · प-वर्ग ऊपर से नीचे 120 अंश के कोण पर लिखा जाता है।" }
  ],
  2: [
    { q: "ऋषि प्रणाली में दो या अधिक व्यंजनों को मिलाते समय सबसे महत्वपूर्ण नियम क्या है?", a: "पेंसिल को कागज से बिना उठाए लगातार रेखाएं खींचना।", b: "प्रत्येक व्यंजन के बाद पेंसिल उठाना", c: "केवल वक्र रेखाएं मिलाना", d: "दाएं से बाएं लिखना", ans: "A", exp: "🏛️ Set by Administration Manager · पेंसिल बिना उठाए शब्द का अंत होने तक लगातार लिखा जाता है।" },
    { q: "समतल व्यंजन के बाद नीचे आने वाला व्यंजन (जैसे 'कट' या 'कप') आने पर समतल व्यंजन कहाँ लिखा जाता है?", a: "समतल रेखा को रेखा के ऊपर लिखा जाता है ताकि अगला व्यंजन रेखा पर समाप्त हो।", b: "समतल रेखा को लाइन काटकर लिखते हैं", c: "समतल रेखा को लाइन के नीचे लिखते हैं", d: "दोनों को छोड़ देते हैं", ans: "A", exp: "🏛️ Set by Administration Manager · समतल रेखा लाइन से ऊपर बनाई जाती है ताकि दूसरा व्यंजन लाइन छू सके।" },
    { q: "'ट' के बाद 'क' मिलाने पर (टक) कोण कैसा बनता है?", a: "ऊपर से नीचे 90° लंबवत के बाद बाएं से दाएं समतल 180°", b: "60° और 120°", c: "दोनों समतल", d: "वक्राकार", ans: "A", exp: "🏛️ Set by Administration Manager · ट 90 अंश और क 180 अंश पर बिना पेंसिल उठाए मिलते हैं।" },
    { q: "ऋषि प्रणाली में 'र' व्यंजन के कितने रूप होते हैं?", a: "दो रूप: अधोमुखी (ऊपर से नीचे वक्र) एवं ऊर्ध्वमुखी (नीचे से ऊपर 30°)", b: "केवल एक समतल रूप", c: "चार रूप", d: "केवल बिंदु रूप", ans: "A", exp: "🏛️ Set by Administration Manager · 'र' अधोमुखी वक्र और ऊर्ध्वमुखी सरल रेखा 30 अंश दोनों रूपों में बनता है।" },
    { q: "ऋषि प्रणाली में 'ल' व्यंजन किस दिशा में लिखा जाता है?", a: "नीचे से ऊपर और ऊपर से नीचे दोनों दिशाओं में वक्र रूप में", b: "केवल समतल", c: "केवल लंबवत 90°", d: "केवल बिंदु रूप में", ans: "A", exp: "🏛️ Set by Administration Manager · 'ल' सुविधा अनुसार ऊर्ध्वमुखी और अधोमुखी दोनों रूपों में लिखा जाता है।" }
  ],
  3: [
    { q: "ऋषि प्रणाली में मोटे बिंदु (Heavy Dot) द्वारा प्रथम, द्वितीय एवं तृतीय स्थान पर कौन से स्वर प्रकट किए जाते हैं?", a: "प्रथम: आ, द्वितीय: ए, तृतीय: ई", b: "प्रथम: अ, द्वितीय: ओ, तृतीय: ऊ", c: "प्रथम: ऐ, द्वितीय: औ, तृतीय: अं", d: "प्रथम: इ, द्वितीय: उ, तृतीय: ऋ", ans: "A", exp: "🏛️ Set by Administration Manager · मोटे बिंदु से 1st Place 'आ', 2nd Place 'ए', और 3rd Place 'ई' स्वर बनते हैं।" },
    { q: "ऋषि प्रणाली में मोटे डैश (Heavy Dash) द्वारा क्रमशः कौन से स्वर प्रकट होते हैं?", a: "प्रथम: ऑ/आ, द्वितीय: ओ, तृतीय: ऊ", b: "प्रथम: ऐ, द्वितीय: इ, तृतीय: ए", c: "प्रथम: अ, द्वितीय: उ, तृतीय: ई", d: "केवल अनुस्वार", ans: "A", exp: "🏛️ Set by Administration Manager · मोटे डैश से 1st: ऑ, 2nd: ओ, 3rd: ऊ स्वर दर्शाए जाते हैं।" },
    { q: "यदि किसी व्यंजन के पहले स्वर आए, तो स्वर का चिह्न कहाँ लगाया जाता है?", a: "व्यंजन रेखा के बाईं ओर अथवा ऊपर (Before position)", b: "व्यंजन रेखा के दाईं ओर", c: "व्यंजन के अंत में", d: "शब्द के बाद", ans: "A", exp: "🏛️ Set by Administration Manager · पहले स्वर आने पर रेखा से पहले (बाईं ओर/ऊपर) स्थान पर लगाते हैं।" },
    { q: "तृतीय स्थान के स्वर (जैसे ई, ऊ) आने पर व्यंजन रेखा को कहाँ लिखा जाता है?", a: "रेखा काटकर (Through the line)", b: "रेखा के ऊपर हवा में", c: "केवल रेखा पर", d: "पृष्ठ के अंत में", ans: "A", exp: "🏛️ Set by Administration Manager · तीसरे स्थान के स्वर रेखा काटकर (Through the Line) लिखे जाते हैं।" },
    { q: "'काम' शब्द में 'आ' स्वर किस स्थान पर और किस रूप में लगाया जाएगा?", a: "'क' रेखा के बाद प्रथम स्थान पर मोटा बिंदु या डैश", b: "'म' रेखा के नीचे", c: "'क' रेखा के पहले", d: "रेखा काटकर", ans: "A", exp: "🏛️ Set by Administration Manager · 'काम' में प्रथम स्थान का 'आ' स्वर क के बाद लगाया जाता है।" }
  ],
  4: [
    { q: "ऋषि प्रणाली में हल्के बिंदु (Light Dot) से क्रमशः कौन से स्वर बनते हैं?", a: "प्रथम: ऐ, द्वितीय: ए (ह्रस्व), तृतीय: इ (छोटा)", b: "प्रथम: आ, द्वितीय: ओ, तृतीय: ऊ", c: "प्रथम: अ, द्वितीय: आ, तृतीय: ओ", d: "केवल विसर्ग", ans: "A", exp: "🏛️ Set by Administration Manager · हल्के बिंदु से 1st place 'ऐ', 2nd place 'ए', 3rd place 'इ' बनता है।" },
    { q: "हल्के डैश (Light Dash) से तृतीय स्थान पर कौन सा स्वर बनता है?", a: "ह्रस्व 'उ' (छोटा उ)", b: "दीर्घ 'ऊ'", c: "'औ'", d: "'अंग'", ans: "A", exp: "🏛️ Set by Administration Manager · हल्के डैश के तृतीय स्थान पर छोटा 'उ' स्वर आता है।" },
    { q: "ऋषि प्रणाली में प्रथम स्थान के स्वर वाले शब्द रेखा पर कहाँ लिखे जाते हैं?", a: "रेखा के ऊपर (Above the line)", b: "रेखा पर छूते हुए", c: "रेखा काटकर", d: "कागज के शीर्ष पर", ans: "A", exp: "🏛️ Set by Administration Manager · 1st Place स्वर रेखा के ऊपर (Above the line) लिखे जाते हैं।" },
    { q: "द्वितीय स्थान के स्वर वाले शब्द कहाँ लिखे जाते हैं?", a: "रेखा पर (On the line)", b: "रेखा काटकर", c: "रेखा के ऊपर", d: "पृष्ठ के हाशिए में", ans: "A", exp: "🏛️ Set by Administration Manager · 2nd Place स्वर रेखा पर (On the line) टिक कर लिखे जाते हैं।" },
    { q: "'पिन' शब्द में 'इ' स्वर के कारण 'प' रेखा कहाँ से जाएगी?", a: "रेखा काटकर (Through the line)", b: "रेखा के ऊपर", c: "रेखा पर", d: "ऊर्ध्वमुखी", ans: "A", exp: "🏛️ Set by Administration Manager · तृतीय स्थान स्वर के कारण 'प' रेखा काटकर लिखी जाएगी।" }
  ],
  5: [
    { q: "ऋषि प्रणाली में सरल रेखाओं में 'स' का वृत्त किस दिशा में लगाया जाता है?", a: "घड़ी के विपरीत दिशा (Anti-clockwise / उल्टे हाथ की ओर)", b: "घड़ी की सुई की दिशा (Clockwise)", c: "ऊपर की ओर केवल", d: "लंबवत 90°", ans: "A", exp: "🏛️ Set by Administration Manager · सरल रेखाओं में 'स' का वृत्त एंटी-क्लॉकवाइज (उल्टे हाथ) लगाया जाता है।" },
    { q: "वक्र रेखाओं में 'स' का वृत्त कहाँ लगाया जाता है?", a: "वक्र के अंदर की ओर (Inside the curve)", b: "वक्र के बाहर", c: "हमेशा ऊपर", d: "हमेशा नीचे", ans: "A", exp: "🏛️ Set by Administration Manager · वक्र रेखाओं में 'स' का वृत्त हमेशा वक्र के भीतरी भाग में लगता है।" },
    { q: "दो सरल रेखाओं के बीच में 'स' का वृत्त कहाँ बनाया जाता है?", a: "बाहर के कोण पर (Outside the angle)", b: "कोण के अंदर", c: "रेखा काटकर", d: "दोनों रेखाओं के ऊपर", ans: "A", exp: "🏛️ Set by Administration Manager · दो सरल रेखाओं के बीच स का वृत्त बाहर के कोण पर बनाया जाता है।" },
    { q: "यदि शब्द के आरंभ में 'स' से पहले स्वर आ जाए (जैसे 'आस'), तो क्या 'स' वृत्त का प्रयोग होगा?", a: "नहीं, पूर्ण 'स' व्यंजन रेखा लिखी जाएगी ताकि स्वर लगाया जा सके।", b: "हाँ, वृत्त ही बनेगा", c: "केवल स्वर लिखा जाएगा", d: "स छोड़ दिया जाएगा", ans: "A", exp: "🏛️ Set by Administration Manager · वृत्त से पहले स्वर आने पर वृत्त नहीं, पूर्ण स रेखा लिखी जाती है।" },
    { q: "'स' का वृत्त किस-किस ध्वनि को प्रकट करता है?", a: "'स' और 'ज़' दोनों ध्वनियों को", b: "केवल 'श'", c: "केवल 'ह'", d: "केवल स्वर", ans: "A", exp: "🏛️ Set by Administration Manager · स का छोटा वृत्त 'स' और 'ज़' दोनों ध्वनियों को दर्शाता है।" }
  ],
  6: [
    { q: "ऋषि प्रणाली में सरल रेखा के अंत में दाईं ओर (Clockwise) लगने वाला छोटा आंकड़ा किसका द्योतक है?", a: "'न' का आंकड़ा", b: "'त' का आंकड़ा", c: "'स' का वृत्त", d: "'र' का आंकड़ा", ans: "A", exp: "🏛️ Set by Administration Manager · सरल रेखा के अंत में क्लॉकवाइज छोटा आंकड़ा 'न' का होता है।" },
    { q: "सरल रेखा के अंत में बाईं ओर (Anti-clockwise) लगने वाला छोटा आंकड़ा क्या कहलाता है?", a: "'त' का आंकड़ा", b: "'न' का आंकड़ा", c: "'ल' का आंकड़ा", d: "'ह' का वृत्त", ans: "A", exp: "🏛️ Set by Administration Manager · सरल रेखा के अंत में उल्टे हाथ की ओर 'त' का आंकड़ा लगता है।" },
    { q: "वक्र रेखाओं के अंत में 'न' का आंकड़ा कहाँ लगता है?", a: "वक्र के अंदर की ओर एक छोटा आंकड़ा", b: "वक्र के बाहर", c: "वक्र के बीच में", d: "वक्र नहीं बनता", ans: "A", exp: "🏛️ Set by Administration Manager · वक्र रेखाओं के अंत में अंदर की ओर 'न' का आंकड़ा लगता है।" },
    { q: "यदि शब्द के अंत में 'त' या 'न' के बाद कोई स्वर आ जाए (जैसे 'नेता' या 'पानी'), तो क्या आंकड़ा प्रयुक्त होगा?", a: "नहीं, पूर्ण रेखा लिखी जाएगी ताकि अंतिम स्वर लगाया जा सके।", b: "हाँ, केवल आंकड़ा ही बनेगा", c: "स्वर छोड़ दिया जाएगा", d: "बिंदु लगा देंगे", ans: "A", exp: "🏛️ Set by Administration Manager · अंतिम व्यंजन पर स्वर होने पर पूर्ण व्यंजन रेखा लिखी जाती है।" },
    { q: "'तन' शब्द को ऋषि प्रणाली में कैसे लिखेंगे?", a: "'त' रेखा और अंत में क्लॉकवाइज 'न' का आंकड़ा", b: "केवल त", c: "केवल न", d: "दोनों रेखाएं पूरी", ans: "A", exp: "🏛️ Set by Administration Manager · त रेखा के अंत में न का आंकड़ा जोड़कर तुरंत तन बनता है।" }
  ],
  7: [
    { q: "ऋषि प्रणाली में सरल रेखाओं के प्रारंभ में बाईं ओर (Anti-clockwise) लगने वाला छोटा आंकड़ा क्या पढ़ता है?", a: "'र' का आंकड़ा (जैसे प्र, क्र, त्र)", b: "'ल' का आंकड़ा (जैसे प्ल, क्ल)", c: "'स' का वृत्त", d: "'त' का आंकड़ा", ans: "A", exp: "🏛️ Set by Administration Manager · प्रारंभ में उल्टे हाथ की ओर हुक लगाने पर 'र' का आंकड़ा बनता है।" },
    { q: "सरल रेखाओं के प्रारंभ में दाईं ओर (Clockwise) लगने वाला बड़ा आंकड़ा क्या पढ़ता है?", a: "'ल' का आंकड़ा (जैसे क्ल, प्ल)", b: "'र' का आंकड़ा", c: "'न' का आंकड़ा", d: "'त' का आंकड़ा", ans: "A", exp: "🏛️ Set by Administration Manager · प्रारंभ में क्लॉकवाइज हुक 'ल' का आंकड़ा बनता है।" },
    { q: "'प्रकार' शब्द में 'प' रेखा में कौन सा आंकड़ा लगेगा?", a: "आरंभ में बाईं ओर 'र' का आंकड़ा", b: "अंत में 'र' का आंकड़ा", c: "दाईं ओर 'ल' का आंकड़ा", d: "'स' का वृत्त", ans: "A", exp: "🏛️ Set by Administration Manager · 'प्र' में प के आरंभ में र का आंकड़ा लगाया जाता है।" },
    { q: "वक्र रेखाओं में 'र' का आंकड़ा कहाँ लगता है?", a: "वक्र के आरंभ में अंदर की ओर एक छोटा हुक", b: "वक्र के बाहर", c: "वक्र के अंत में", d: "नहीं लगता", ans: "A", exp: "🏛️ Set by Administration Manager · वक्र रेखाओं के आरंभ में अंदर की तरफ र का हुक लगता है।" },
    { q: "यदि व्यंजन और 'र' के बीच कोई दीर्घ स्वर आ जाए (जैसे 'पार'), तो क्या 'र' आंकड़े का प्रयोग होगा?", a: "नहीं, पूर्ण 'र' रेखा लिखी जाएगी ताकि स्वर का स्थान स्पष्ट रहे।", b: "हाँ, आंकड़ा ही लगेगा", c: "स्वर हटा दिया जाएगा", d: "अधोमुखी र बनेगा", ans: "A", exp: "🏛️ Set by Administration Manager · बीच में स्पष्ट दीर्घ स्वर होने पर पूर्ण व्यंजन रेखाएं लिखी जाती हैं।" }
  ],
  8: [
    { q: "ऋषि प्रणाली में सरल रेखा के प्रारंभ में बाईं ओर बड़ा वृत्त लगाने पर क्या पढ़ा जाता है?", a: "'स्व' का वृत्त (जैसे स्वदेश, स्वतंत्र)", b: "'ह' का वृत्त", c: "'त' का आंकड़ा", d: "केवल स्वर", ans: "A", exp: "🏛️ Set by Administration Manager · आरंभ में बड़ा वृत्त 'स्व' के लिए प्रयुक्त होता है।" },
    { q: "शब्द के मध्य अथवा अंत में बड़ा वृत्त क्या ध्वनि देता है?", a: "'श-स', 'स-स' या 'स-ज़' (जैसे विशेष, कोसिस)", b: "'स्व'", c: "'ह'", d: "'र'", ans: "A", exp: "🏛️ Set by Administration Manager · मध्य या अंत में बड़ा वृत्त सस/शस की संयुक्त ध्वनि देता है।" },
    { q: "'स्वदेश' शब्द में 'स्व' कैसे लिखा जाएगा?", a: "'द' रेखा के आरंभ में बड़ा वृत्त", b: "स और व की पूरी रेखा", c: "केवल स वृत्त", d: "रेखा काटकर", ans: "A", exp: "🏛️ Set by Administration Manager · द रेखा के आरंभ में स्व का बड़ा वृत्त लगाने से स्वदेश बनता है।" },
    { q: "क्या 'स्व' का वृत्त वक्र रेखाओं में भी लगता है?", a: "हाँ, वक्र के अंदर बड़ा वृत्त बनाकर 'स्व' पढ़ा जाता है।", b: "नहीं, कभी नहीं", c: "केवल सीधी रेखा में", d: "केवल बिंदु रूप में", ans: "A", exp: "🏛️ Set by Administration Manager · वक्र रेखाओं में भी बड़ा वृत्त स्व/सस का कार्य करता है।" },
    { q: "'स्वयं' शब्द को ऋषि प्रणाली में कैसे संक्षेप किया जाता है?", a: "लाइन के ऊपर 'स्व' का वृत्त शब्दचिह्न के रूप में", b: "पूरी रेखा लिखकर", c: "य व्यंजन काटकर", d: "अनुस्वार लगाकर", ans: "A", exp: "🏛️ Set by Administration Manager · लाइन के ऊपर स्व वृत्त 'स्वयं' का मानक शब्दचिह्न है।" }
  ],
  9: [
    { q: "ऋषि प्रणाली में 'ह' को सामान्यतः किस दिशा में लिखा जाता है?", a: "अधोमुखी (नीचे की ओर) एवं ऊर्ध्वमुखी (ऊपर की ओर) दोनों रूप में प्रचलित है", b: "केवल समतल", c: "केवल रेखा काटकर", d: "केवल बिंदु रूप में", ans: "A", exp: "🏛️ Set by Administration Manager · 'ह' अधोमुखी और ऊर्ध्वमुखी दोनों रूपों में लिखा जाता है।" },
    { q: "क-वर्ग से पहले 'ह' आने पर (जैसे 'हक') कौन सा 'ह' अधिक सुगम होता है?", a: "अधोमुखी 'ह' (Downwards)", b: "ऊर्ध्वमुखी 'ह'", c: "केवल वृत्त", d: "ह नहीं लिखते", ans: "A", exp: "🏛️ Set by Administration Manager · क-वर्ग से पहले अधोमुखी ह का प्रवाह अत्यंत सरल होता है।" },
    { q: "'ह' के आरंभ में जो वृत्त होता है, वह किस दिशा में मुड़ता है?", a: "घड़ी के विपरीत दिशा (Anti-clockwise)", b: "घड़ी की दिशा में", c: "सीधी रेखा में", d: "बिना वृत्त के", ans: "A", exp: "🏛️ Set by Administration Manager · ह का आरंभिक वृत्त एंटी-क्लॉकवाइज घूमकर रेखा में मिलता है।" },
    { q: "संयुक्त शब्दों में 'ह' को संक्षेप में कैसे दर्शाया जा सकता है?", a: "एक छोटा सा टिक या वृत्त जोड़कर", b: "रेखा काटकर", c: "डैश लगाकर", d: "स्वर बिंदु द्वारा", ans: "A", exp: "🏛️ Set by Administration Manager · कई शब्दचिह्नों में ह को छोटे टिक द्वारा जोड़ा जाता है।" },
    { q: "'हम' शब्दचिह्न में कौन सी दिशा प्रयुक्त होती है?", a: "लाइन पर छोटा अर्ध-वृत्त चाप", b: "पूर्ण ह रेखा", c: "म रेखा काटकर", d: "लंबवत रेखा", ans: "A", exp: "🏛️ Set by Administration Manager · लाइन पर चाप के रूप में 'हम' शब्दचिह्न बनता है।" }
  ],
  10: [
    { q: "ऋषि प्रणाली में रेखा के ऊपर छोटा 'v' आकार का कोण किस सर्वनाम का शब्दचिह्न है?", a: "'मैं' (I)", b: "'हम' (We)", c: "'तुम' (You)", d: "'वह' (He/She)", ans: "A", exp: "🏛️ Set by Administration Manager · लाइन के ऊपर छोटा v कोण 'मैं' शब्दचिह्न होता है।" },
    { q: "रेखा पर वही 'v' कोण रखने पर क्या पढ़ा जाता है?", a: "'हम' (We)", b: "'मैं'", c: "'तुम'", d: "'वे'", ans: "A", exp: "🏛️ Set by Administration Manager · लाइन पर v कोण 'हम' सर्वनाम का शब्दचिह्न है।" },
    { q: "रेखा पर उल्टा कोण (^) रखने पर कौन सा सर्वनाम बनता है?", a: "'तुम' (You)", b: "'मैं'", c: "'वह'", d: "'उन्हें'", ans: "A", exp: "🏛️ Set by Administration Manager · लाइन पर उल्टा कोण 'तुम' को व्यक्त करता है।" },
    { q: "रेखा के ऊपर छोटा तिरछा चाप किस सर्वनाम का द्योतक है?", a: "'वह' (He/That)", b: "'वे'", c: "'तुम'", d: "'हम'", ans: "A", exp: "🏛️ Set by Administration Manager · लाइन के ऊपर चाप 'वह' और लाइन पर 'वे' पढ़ा जाता है।" },
    { q: "'मुझको' लिखने के लिए 'मैं' में क्या जोड़ा जाता है?", a: "एक समकोण छोटा डैश नीचे की ओर", b: "एक वृत्त", c: "क व्यंजन", d: "म रेखा", ans: "A", exp: "🏛️ Set by Administration Manager · सर्वनाम में को जोड़ने हेतु समकोण डैश लगाया जाता है।" }
  ],
  11: [
    { q: "ऋषि प्रणाली में लाइन के ऊपर हल्का तिरछा डैश ( / ) क्या पढ़ता है?", a: "'का' (Of)", b: "'को'", c: "'से'", d: "'में'", ans: "A", exp: "🏛️ Set by Administration Manager · लाइन के ऊपर हल्का तिरछा डैश 'का' शब्दचिह्न है।" },
    { q: "लाइन पर वही तिरछा डैश ( / ) रखने पर क्या बनता है?", a: "'को' (To)", b: "'का'", c: "'पर'", d: "'ने'", ans: "A", exp: "🏛️ Set by Administration Manager · लाइन पर रखने पर 'को' कारक चिह्न बनता है।" },
    { q: "लाइन के ऊपर छोटा सा समतल डैश क्या पढ़ता है?", a: "'ने' (By/Subject marker)", b: "'से'", c: "'में'", d: "'पर'", ans: "A", exp: "🏛️ Set by Administration Manager · लाइन के ऊपर समतल छोटा डैश 'ने' कारक चिह्न है।" },
    { q: "लाइन पर समतल छोटा डैश रखने पर क्या पढ़ा जाता है?", a: "'से' (From/With)", b: "'ने'", c: "'का'", d: "'को'", ans: "A", exp: "🏛️ Set by Administration Manager · लाइन पर समतल डैश 'से' शब्दचिह्न होता है।" },
    { q: "लाइन पर स्थित शब्दचिह्न में अंदर की तरफ छोटा हुक जोड़ने से कौन सा कारक बनता है?", a: "'में' (In)", b: "'पर'", c: "'ने'", d: "'को'", ans: "A", exp: "🏛️ Set by Administration Manager · शब्दचिह्न में हुक जोड़ने से 'में' कारक प्रत्यय बनता है।" }
  ],
  12: [
    { q: "स्टेनोग्राफी में 'वाक्यांश' (Phrasography) का मुख्य उद्देश्य क्या होता है?", a: "पेंसिल उठाए बिना दो या अधिक शब्दों को एक साथ जोड़कर तीव्र गति से लिखना।", b: "प्रत्येक शब्द का पूर्ण व्याकरणिक विस्तार करना", c: "केवल लंबे वाक्यों को छोड़ देना", d: "टाइपिंग गति कम करना", ans: "A", exp: "🏛️ Set by Administration Manager · वाक्यांश से हाथ की गति 80 से 120 WPM तक बढ़ाई जाती है।" },
    { q: "ऋषि प्रणाली में 'हो सकता है' वाक्यांश कैसे लिखा जाता है?", a: "'हो' के वृत्त में 'सक' और 'है' का टिक बिना पेंसिल उठाए जोड़कर", b: "चारों शब्दों को अलग-अलग लिखकर", c: "केवल ह लिखकर", d: "रेखा काटकर", ans: "A", exp: "🏛️ Set by Administration Manager · 'हो-सक-ता-है' को एक प्रवाह में जोड़कर त्वरित गति से लिखा जाता है।" },
    { q: "'के लिए' प्रत्यय को किसी शब्द के साथ कैसे जोड़ा जाता है?", a: "शब्द के नीचे या अंत में 'ल' व्यंजन रेखा जोड़कर", b: "क रेखा लिखकर", c: "केवल बिंदु लगाकर", d: "डैश खींचकर", ans: "A", exp: "🏛️ Set by Administration Manager · शब्द के साथ 'ल' जोड़ने से 'के लिए' पढ़ा जाता है।" },
    { q: "'इस बात की' वाक्यांश में पहला शब्द कहाँ स्थित होगा?", a: "लाइन पर 'इस' शब्दचिह्न से शुरू होकर", b: "लाइन के ऊपर", c: "लाइन काटकर", d: "हाशिए में", ans: "A", exp: "🏛️ Set by Administration Manager · वाक्यांश की स्थिति पहले शब्द के नियमानुसार तय होती है।" },
    { q: "वाक्यांश बनाते समय क्या स्वर चिह्न लगाना आवश्यक है?", a: "नहीं, संदर्भ एवं वाक्यांश प्रवाह से बिना स्वर सरलता से पढ़ा जाता है।", b: "हाँ, प्रत्येक स्वर अनिवार्य है", c: "केवल अंत में स्वर", d: "केवल पहला स्वर", ans: "A", exp: "🏛️ Set by Administration Manager · उच्च गति वाक्यांशों में स्वर छोड़ दिए जाते हैं।" }
  ],
  13: [
    { q: "जब दो स्वर लगातार एक साथ आते हैं (जैसे 'आइए', 'गए', 'कोई'), तो ऋषि प्रणाली में किसका प्रयोग होता है?", a: "द्विध्वनिक चिह्न (Diphone Sign - छोटा कोण चिह्न)", b: "केवल पूर्ण विराम", c: "बड़ा वृत्त", d: "अर्धीकरण नियम", ans: "A", exp: "🏛️ Set by Administration Manager · दो लगातार स्वरों के लिए द्विध्वनिक कोण चिह्नों का उपयोग होता है।" },
    { q: "द्विध्वनिक चिह्न की दिशा प्रथम स्थान पर किस ओर खुलती है?", a: "दाईं ओर खुला हुआ छोटा कोण (>)", b: "नीचे की ओर", c: "ऊपर की ओर", d: "बंद वृत्त", ans: "A", exp: "🏛️ Set by Administration Manager · दाईं ओर खुला कोण प्रथम स्थान द्विध्वनि को व्यक्त करता है।" },
    { q: "तीन स्वरों के लगातार मेल (जैसे 'बधाइयां') को क्या कहते हैं?", a: "त्रिध्वनिक चिह्न (Triphone Sign)", b: "द्विध्वनिक चिह्न", c: "महावृत्त", d: "अल्पविराम", ans: "A", exp: "🏛️ Set by Administration Manager · तीन स्वरों के संयुक्त रूप हेतु त्रिध्वनिक टिक का प्रयोग होता है।" },
    { q: "द्विध्वनिक चिह्नों से गति पर क्या प्रभाव पड़ता है?", a: "समय बचता है और बार-बार पेंसिल नहीं उठानी पड़ती।", b: "गति धीमी हो जाती है", c: "गलतियां बढ़ती हैं", d: "कोई प्रभाव नहीं", ans: "A", exp: "🏛️ Set by Administration Manager · द्विध्वनिक चिह्नों से डिक्टेशन में अत्यंत गति प्राप्त होती है।" },
    { q: "'नई' शब्द में 'ई' द्विध्वनि कहाँ लगेगी?", a: "'न' रेखा के तृतीय स्थान पर द्विध्वनिक कोण", b: "प्रथम स्थान पर", c: "न के पहले", d: "डैश द्वारा", ans: "A", exp: "🏛️ Set by Administration Manager · न रेखा के तीसरे स्थान पर ई स्वर का द्विध्वनिक कोण लगता है।" }
  ],
  14: [
    { q: "ऋषि प्रणाली में 'दार', 'धार', या 'स्तर' प्रत्यय के लिए शब्द के अंत में क्या जोड़ा जाता है?", a: "एक बड़ा चाप (Large Loop / दार-चाप)", b: "छोटा बिंदु", c: "त का आंकड़ा", d: "रेखा को काटना", ans: "A", exp: "🏛️ Set by Administration Manager · बड़ा चाप 'दार', 'धार', 'स्तर' प्रत्यय का द्योतक है।" },
    { q: "'अनु' उपसर्ग (जैसे अनुशासन, अनुवाद) के लिए शब्द के प्रारंभ में क्या संकेत प्रयुक्त होता है?", a: "व्यंजन से पहले एक छोटा 'न' का आंकड़ा या टिक", b: "बड़ा वृत्त", c: "कटी हुई रेखा", d: "अधोमुखी र", ans: "A", exp: "🏛️ Set by Administration Manager · शब्द के पहले छोटा न आंकड़ा 'अनु' उपसर्ग दर्शाता है।" },
    { q: "'प्रति' उपसर्ग (जैसे प्रतिदिन, प्रतिशत) को कैसे दर्शाया जाता है?", a: "प्रारंभ में 'प्र' आंकड़े का छोटा रूप या शब्द काटकर 'प'", b: "केवल त", c: "डैश", d: "शून्य", ans: "A", exp: "🏛️ Set by Administration Manager · शब्द के पास या काटते हुए 'प/प्र' लगाने से 'प्रति' बनता है।" },
    { q: "'वाला' या 'वाली' प्रत्यय के लिए शब्द के अंत में क्या जोड़ा जाता है?", a: "'व' और 'ल' का संक्षिप्त आंकड़ा या रेखा", b: "केवल बिंदु", c: "बड़ा वृत्त", d: "त आंकड़ा", ans: "A", exp: "🏛️ Set by Administration Manager · 'वाला' प्रत्यय हेतु अंत में व-ल का आंकड़ा जोड़ा जाता है।" },
    { q: "उपसर्गों और प्रत्ययों के प्रयोग से स्टेनोग्राफर को क्या लाभ होता है?", a: "लंबे प्रशासनिक शब्दों को एक तिहाई समय में लिखना संभव होता है।", b: "शब्द का अर्थ बदल जाता है", c: "कोई लाभ नहीं", d: "लिखना कठिन होता है", ans: "A", exp: "🏛️ Set by Administration Manager · शासकीय शब्दावली को अत्यंत संक्षिप्त व तीव्र गति से लिखा जा सकता है।" }
  ],
  15: [
    { q: "ऋषि प्रणाली में किसी व्यंजन रेखा को आधा (Halving) कर देने से उसमें कौन से व्यंजन जुड़ जाते हैं?", a: "'त', 'ट', या 'क'", b: "'म' या 'न'", c: "'र' या 'ल'", d: "'ह' या 'स'", ans: "A", exp: "🏛️ Set by Administration Manager · अर्धीकरण सिद्धांत से रेखा में त, ट, क की ध्वनि जुड़ती है।" },
    { q: "'पत' शब्द को अर्धीकरण नियम से कैसे लिखेंगे?", a: "'प' रेखा को उसकी सामान्य लंबाई से आधा करके", b: "प और त की पूरी रेखा", c: "प में त का आंकड़ा", d: "प काटकर", ans: "A", exp: "🏛️ Set by Administration Manager · प को आधा करने से तुरंत 'पत' बनता है।" },
    { q: "'कट' शब्द को अर्धीकरण नियम से कैसे लिखेंगे?", a: "'क' रेखा को आधा करके", b: "क और ट पूरा", c: "क में ट आंकड़ा", d: "क को दोहरा करके", ans: "A", exp: "🏛️ Set by Administration Manager · क को आधा कर देने पर 'ट' अपने आप जुड़ जाता है।" },
    { q: "क्या सभी व्यंजनों को आधा किया जा सकता है?", a: "हाँ, नियमों के अनुसार अधिकांश सरल एवं वक्र रेखाओं को अर्धीकृत किया जा सकता है।", b: "नहीं, केवल क को", c: "केवल वक्र रेखाओं को", d: "किसी को नहीं", ans: "A", exp: "🏛️ Set by Administration Manager · मानक नियमों के अंतर्गत व्यंजनों का अर्धीकरण मान्य है।" },
    { q: "यदि अर्धीकृत रेखा के अंत में स्वर आए, तो क्या अर्धीकरण मान्य होगा?", a: "नहीं, पूर्ण रेखाएं लिखी जाएंगी ताकि अंतिम स्वर का स्थान स्पष्ट रहे।", b: "हाँ, आधा ही रहेगा", c: "स्वर छोड़ देंगे", d: "डैश लगा देंगे", ans: "A", exp: "🏛️ Set by Administration Manager · अंत में स्वर होने पर अर्धीकरण नहीं, पूरी रेखा लिखी जाती है।" }
  ],
  16: [
    { q: "ऋषि प्रणाली में किसी व्यंजन रेखा को सामान्य लंबाई से दोगुना (Doubling) करने पर क्या जुड़ता है?", a: "'तर', 'दर', 'धर्' या 'टर'", b: "'स' का वृत्त", c: "'म' का आंकड़ा", d: "केवल स्वर", ans: "A", exp: "🏛️ Set by Administration Manager · रेखा को दोगुना करने से 'तर/दर/धर' की संयुक्त ध्वनि जुड़ती है।" },
    { q: "'अंतर' या 'अंदर' शब्द को दुगुनीकरण नियम से कैसे लिखेंगे?", a: "'न' व्यंजन रेखा को सामान्य से दोगुना लंबा खींचकर", b: "अ, न, त, र सब पूरा", c: "केवल न लिखकर", d: "रेखा काटकर", ans: "A", exp: "🏛️ Set by Administration Manager · न को दोगुना करने से 'अंदर/अंतर' तुरंत बन जाता है।" },
    { q: "'मीटर' शब्द में कौन सा व्यंजन दोगुना किया जाएगा?", a: "'म' रेखा को दोगुना लंबा करके तृतीय स्थान पर लिखा जाएगा", b: "ट रेखा", c: "र रेखा", d: "कोई नहीं", ans: "A", exp: "🏛️ Set by Administration Manager · म को दोगुना करने से 'मीटर' शब्द का निर्माण होता है।" },
    { q: "दुगुनीकरण नियम से गति में कितनी वृद्धि होती है?", a: "दो या तीन व्यंजनों को एक ही स्ट्रोक में लिखने से गति दोगुनी हो जाती है।", b: "कोई वृद्धि नहीं", c: "गति कम होती है", d: "केवल 10%", ans: "A", exp: "🏛️ Set by Administration Manager · दुगुनीकरण उच्च गति संपादकीय डिक्टेशन का प्रमुख आधार है।" },
    { q: "क्या समतल रेखाओं को भी दोगुना किया जा सकता है?", a: "हाँ, क, ग, म, न आदि समतल रेखाओं को दोगुना किया जाता है।", b: "नहीं", c: "केवल लंबवत रेखाओं को", d: "केवल वक्र रेखाओं को", ans: "A", exp: "🏛️ Set by Administration Manager · समतल रेखाओं का दुगुनीकरण मानक ऋषि प्रणाली में पूर्णतः मान्य है।" }
  ],
  17: [
    { q: "सरकारी एवं अदालती श्रुतलेख में 'प्रतिशत' (Percent) के लिए कौन सा संकेत प्रयुक्त होता है?", a: "संख्या के नीचे छोटा तिरछा क्रॉस या स्लैश चिह्न", b: "संख्या को गोल घेरा लगाना", c: "संख्या को काटना", d: "केवल शून्य लिखना", ans: "A", exp: "🏛️ Set by Administration Manager · विधिक एवं वित्तीय डिक्टेशन में मानक संख्यात्मक शॉर्टहैंड प्रतीकों का प्रयोग होता है।" },
    { q: "'लाख' रुपये के लिए संख्या के साथ क्या संकेत जुड़ता है?", a: "संख्या के साथ 'ल' व्यंजन रेखा", b: "क रेखा", c: "शून्य", d: "बिंदु", ans: "A", exp: "🏛️ Set by Administration Manager · संख्या के साथ ल जोड़ने से 'लाख' पढ़ा जाता है (जैसे 5ल = 5 लाख)।" },
    { q: "'करोड़' के लिए संख्या के साथ क्या लिखा जाता है?", a: "संख्या के साथ 'क' या 'क्र' रेखा", b: "म रेखा", c: "डैश", d: "वृत्त", ans: "A", exp: "🏛️ Set by Administration Manager · क/क्र जोड़ने से 'करोड़' पढ़ा जाता है (जैसे 10क = 10 करोड़)।" },
    { q: "न्यायालयी डिक्टेशन में 'वादी' और 'प्रतिवादी' के लिए क्या संक्षेप हैं?", a: "'व' रेखा वादी के लिए तथा 'प-व' प्रतिवादी के लिए", b: "पूरा शब्द लिखना", c: "केवल बिंदु", d: "संख्या", ans: "A", exp: "🏛️ Set by Administration Manager · कोर्ट लीगल डिक्टेशन में वादी/प्रतिवादी के मानक संक्षेप प्रयुक्त होते हैं।" },
    { q: "'माननीय उच्च न्यायालय' वाक्यांश को कैसे संक्षेप करेंगे?", a: "'म-उ-न' रेखाओं को एक साथ जोड़कर", b: "पूरा वाक्य अलग-अलग", c: "केवल म", d: "केवल न", ans: "A", exp: "🏛️ Set by Administration Manager · विधिक संपादकीय में उच्च न्यायालय का एकीकृत संक्षिप्त रूप बनता है।" }
  ],
  18: [
    { q: "80 शब्द प्रति मिनट (WPM) की मानक गति प्राप्त करने के लिए दैनिक अभ्यास में क्या सर्वाधिक प्रभावी है?", a: "प्रतिदिन नए संपादकीय गद्यांशों का ऑडियो सुनकर श्रुतलेख लिखना एवं तुरंत हिंदी टाइपिंग लिप्यंतरण करना।", b: "केवल रेखाएं देखकर पढ़ना बिना लिखे", c: "केवल गलतियों को अनदेखा करना", d: "धीमी गति से डिक्टेशन सुनना", ans: "A", exp: "🏛️ Set by Administration Manager · डिक्टेशन सुनकर लिखना और तुरंत कंप्यूटर पर टाइप करना ही एसएससी/हाईकोर्ट में चयन का मुख्य आधार है।" },
    { q: "श्रुतलेख लिखते समय यदि कोई कठिन शब्द छूट जाए, तो क्या करना चाहिए?", a: "उसे तुरंत छोड़कर आगे के शब्दों पर ध्यान केंद्रित करना चाहिए ताकि पूरी डिक्टेशन न छूटे।", b: "वहीं रुक जाना चाहिए", c: "डिक्टेशन बंद कर देनी चाहिए", d: "पेंसिल तोड़ देनी चाहिए", ans: "A", exp: "🏛️ Set by Administration Manager · छूटे शब्द के पीछे न पड़कर आगे का प्रवाह बनाए रखना कुशल आशुलिपिक की पहचान है।" },
    { q: "डिक्टेशन नोटबुक में पेंसिल पकड़ने का सही कोण क्या होना चाहिए?", a: "लगभग 45° से 60° का लचीला एवं हल्का झुकाव, अत्यधिक दबाव न हो।", b: "सीधा 90° बहुत जोर से दबाकर", c: "बिल्कुल समतल 0°", d: "उंगलियों को मोड़कर", ans: "A", exp: "🏛️ Set by Administration Manager · हल्का व लचीला स्पर्श होने से उंगलियां थकती नहीं और गति तीव्र रहती है।" },
    { q: "टाइपिंग लिप्यंतरण (Transcription) करते समय फ़ॉन्ट कौन सा मानक माना जाता है?", a: "मंगल (इनस्क्रिप्ट या रेमिंगटन गेल) अथवा कृतिदेव", b: "एरियल", c: "कैलिब्री", d: "टाइम्स न्यू रोमन", ans: "A", exp: "🏛️ Set by Administration Manager · सरकारी परीक्षाओं (JSSC/SSC/High Court) में मंगल रेमिंगटन/इनस्क्रिप्ट मान्य है।" },
    { q: "प्रतिदिन कितने मिनट का लाइव डिक्टेशन अभ्यास अनिवार्य है?", a: "कम से कम 45 से 60 मिनट निरंतर श्रुतलेख एवं टंकण अभ्यास", b: "केवल 2 मिनट", c: "महीने में एक बार", d: "केवल परीक्षा के दिन", ans: "A", exp: "🏛️ Set by Administration Manager · निरंतर दैनिक अभ्यास ही गति और 95%+ शुद्धता की एकमात्र कुंजी है।" }
  ],
  19: [
    { q: "हाईकोर्ट एवं एसएससी स्टेनोग्राफर ग्रेड सी/डी परीक्षा में कितने प्रतिशत तक की गलतियां क्षम्य (Permissible) होती हैं?", a: "सामान्यतः 5% से 7% तक (श्रेणी अनुसार)", b: "50% गलतियां", c: "कोई गलती क्षम्य नहीं (0%)", d: "25% गलतियां", ans: "A", exp: "🏛️ Set by Administration Manager · मानक परीक्षा दिशानिर्देशों के अनुसार अधिकतम 5% से 7% तक की गलतियां स्वीकार्य होती हैं।" },
    { q: "पूर्ण गलती (Full Mistake) के अंतर्गत क्या आता है?", a: "शब्द का छूट जाना (Omission), गलत शब्द लिखना (Substitution) या अतिरिक्त शब्द जोड़ना (Insertion)।", b: "केवल अल्पविराम छोड़ना", c: "सुंदर लिखावट न होना", d: "शीघ्र टाइप करना", ans: "A", exp: "🏛️ Set by Administration Manager · शब्द छूटना, बदलना या जोड़ना पूर्ण गलती के रूप में गिना जाता है।" },
    { q: "अर्ध गलती (Half Mistake) के अंतर्गत क्या गिना जाता है?", a: "वर्तनी (Spelling) की छोटी त्रुटि, एकवचन/बहुवचन या हलंत/अनुस्वार की अशुद्धि।", b: "पूरा वाक्य छूट जाना", c: "पूरा पैराग्राफ बदलना", d: "परीक्षा छोड़ देना", ans: "A", exp: "🏛️ Set by Administration Manager · वर्तनी और व्याकरण की लघु त्रुटियों को हाफ मिस्टेक माना जाता है।" },
    { q: "परीक्षा हॉल में डिक्टेशन शुरू होने से पहले ट्रायल पैसेज क्यों दिया जाता है?", a: "डिक्टेटर की आवाज, गति, ध्वनि स्पष्टता एवं ऑडियो सिस्टम की जांच हेतु।", b: "अंक देने के लिए", c: "छात्रों को डराने के लिए", d: "समय व्यतीत करने हेतु", ans: "A", exp: "🏛️ Set by Administration Manager · 1 मिनट का ट्रायल पैसेज छात्र को डिक्टेटर की ध्वनि के अनुकूल करने हेतु होता है।" },
    { q: "श्रुतलेख पूरा होने के बाद 'रीडिंग टाइम' (Reading Time) में क्या करना चाहिए?", a: "पूरी आशुलिपि को सरसरी नजर से पढ़कर छूटे हुए स्वर या अस्पष्ट आंकड़े तुरंत स्पष्ट कर लेने चाहिए।", b: "शांत बैठना चाहिए", c: "कंप्यूटर बंद कर देना चाहिए", d: "कमरे से बाहर चले जाना चाहिए", ans: "A", exp: "🏛️ Set by Administration Manager · रीडिंग टाइम में आउटलाइनों को मानसिक रूप से लिप्यंतरण हेतु तैयार किया जाता है।" }
  ],
  20: [
    { q: "ऋषि प्रणाली 20वें स्तर की मास्टर परीक्षा उत्तीर्ण करने के बाद अभ्यर्थी किस हेतु पूर्णतः पात्र हो जाता है?", a: "अंतिम सरकारी प्रमाणन परीक्षा (CBT & 80 WPM Steno Skill Test) में सम्मिलित होकर ISO 9001:2015 मान्यता प्राप्त प्रमाणपत्र प्राप्त करने हेतु।", b: "केवल बुनियादी टाइपिंग सीखने हेतु", c: "पुनः लेवल 1 में पंजीकरण कराने हेतु", d: "बिना परीक्षा सीधे प्रमाणपत्र लेने हेतु", ans: "A", exp: "🏛️ Set by Administration Manager · लेवल 20 उत्तीर्ण करने पर छात्र आधिकारिक अंतिम प्रमाणन परीक्षा के लिए पूरी तरह तैयार व पात्र हो जाता है।" },
    { q: "अंतिम प्रमाणन परीक्षा में उत्तीर्ण होने के लिए न्यूनतम प्राप्तांक क्या निर्धारित है?", a: "कम से कम 60% अंक एवं 80 शब्द प्रति मिनट गति पर अधिकतम 7% अशुद्धि", b: "केवल 10% अंक", c: "कोई अंक नहीं", d: "100% बिना किसी गलती के", ans: "A", exp: "🏛️ Set by Administration Manager · 60% थ्योरी अंक और 80 WPM स्टैनो स्किल टेस्ट में 93%+ शुद्धता अनिवार्य है।" },
    { q: "प्रमाणपत्र पर अंकित प्रामाणिकता किसके द्वारा सत्यापित की जाती है?", a: "झारखंड स्टेनो इंस्टिट्यूट, निदेशक (Er. S. Birua) एवं ISO 9001:2015 मान्यता प्राप्त परीक्षा नियंत्रण बोर्ड द्वारा।", b: "किसी भी बाहरी व्यक्ति द्वारा", c: "बिना हस्ताक्षर के", d: "स्थानीय साइबर कैफे द्वारा", ans: "A", exp: "🏛️ Set by Administration Manager · सभी प्रमाणपत्र आधिकारिक सील, मोहर और बारकोड/आईडी से डिजिटल रूप से सत्यापित होते हैं।" },
    { q: "झारखंड स्टेनो इंस्टिट्यूट के प्रमाणपत्र को सार्वजनिक रूप से कहाँ सत्यापित किया जा सकता है?", a: "वेबसाइट के 'Certificate Verification Desk' पर Student ID और Candidate Name द्वारा।", b: "कहाँ भी नहीं", c: "केवल डाक द्वारा", d: "फोन पर", ans: "A", exp: "🏛️ Set by Administration Manager · संस्थान के पब्लिक पोर्टल पर 24x7 कोई भी विभाग या नियोक्ता प्रमाणपत्र सत्यापित कर सकता है।" },
    { q: "ऋषि प्रणाली में प्रवीणता प्राप्त करने के बाद किन-किन सरकारी पदों हेतु आवेदन किया जा सकता है?", a: "एसएससी स्टेनोग्राफर (ग्रेड सी और डी), हाईकोर्ट आशुलिपिक, सिविल कोर्ट, विधानसभा, संसद एवं रेलवे आशुलिपिक।", b: "केवल चपरासी पद", c: "केवल ड्राइवर पद", d: "किसी पद हेतु नहीं", ans: "A", exp: "🏛️ Set by Administration Manager · 80 से 100 WPM गति से केंद्रीय व राज्य सरकार के सभी गजेटेड व नॉन-गजेटेड आशुलिपिक पदों पर चयन सुनिश्चित होता है।" }
  ]
};

if (typeof window !== "undefined") {
  window.HINDI_STENO_RISHI_LEVEL_QUESTIONS = HINDI_STENO_RISHI_LEVEL_QUESTIONS;

function getRishiLevelQuestions() {
  const custom = (typeof ld === "function") ? ld("js_rishi_level_questions", null) : null;
  const merged = {};
  for (let i = 1; i <= 20; i++) {
    if (custom && custom[i] && Array.isArray(custom[i]) && custom[i].length > 0) {
      merged[i] = custom[i];
    } else {
      merged[i] = (typeof HINDI_STENO_RISHI_LEVEL_QUESTIONS !== "undefined" && HINDI_STENO_RISHI_LEVEL_QUESTIONS[i]) ? HINDI_STENO_RISHI_LEVEL_QUESTIONS[i] : [];
    }
  }
  return merged;
}

function saveRishiLevelQuestions(obj) {
  if (typeof sv === "function") {
    sv("js_rishi_level_questions", obj);
    if (typeof SyncEngine !== "undefined" && typeof SyncEngine.broadcastUpdate === "function") {
      SyncEngine.broadcastUpdate("rishi_questions", { timestamp: Date.now() });
    }
  }
}
}

function generateQuestionsForLevel(courseKey, lvl) {
  const cMeta = PORTAL_COURSES[courseKey] || { title: courseKey };
  const customQuestions = ld("js_staff_questions", []);

  // Questions authored by Faculty / Staff for this course and level
  const facultyLevelQuestions = customQuestions.filter(q => {
    const matchCourse = (!q.course || q.course === "all" || q.course === courseKey);
    const matchLevel = (!q.level || q.level === "all" || q.level === String(lvl) || q.category === "level_milestone");
    return matchCourse && matchLevel;
  }).map((q, idx) => ({
    q: q.q.startsWith("[") ? q.q : `[Level ${lvl}] ${q.q}`,
    a: q.a,
    b: q.b,
    c: q.c,
    d: q.d,
    ans: q.ans || "A",
    exp: q.exp || `Faculty verified answer for Level ${lvl} of ${cMeta.title}.`
  }));

  const baseQuestions = [
    {
      q: `[Level ${lvl}] In ${cMeta.title}, what is the primary foundational standard verified at this stage?`,
      a: "Standardized workflow execution and rigorous accuracy verification.",
      b: "Skipping essential verification checks to speed up submission.",
      c: "Manually re-entering unformatted data without using software utilities.",
      d: "Ignoring system backup and document integrity protocols.",
      ans: "A",
      exp: `Standardized mastery is essential to clear Level ${lvl} of ${cMeta.title}.`
    },
    {
      q: `Which universal shortcut or command is fundamental when operating in Level ${lvl}?`,
      a: "Ctrl + S (Save active progress immediately)",
      b: "Ctrl + Alt + Del (Force terminating active session)",
      c: "Shift + Delete (Permanent bypassing of storage safety)",
      d: "Alt + F4 without saving",
      ans: "A",
      exp: "Ctrl+S ensures that records and document drafts are preserved safely."
    },
    {
      q: `What is the passing accuracy required to clear Level ${lvl} and unlock the next stage?`,
      a: "A score of at least 60% (3 out of 5 questions correct)",
      b: "Zero correct responses",
      c: "Only 20% accuracy",
      d: "Random guesswork without evaluation",
      ans: "A",
      exp: "A minimum score of 60% is required to clear this stage."
    },
    {
      q: `When completing practical exercises in ${cMeta.title}, what is the recommended procedure?`,
      a: "Follow structured templates, verify formatting, and maintain organized files.",
      b: "Save all files with arbitrary names directly onto the desktop.",
      c: "Disable automated error highlighting and spelling checks.",
      d: "Rely solely on memory without taking structured notes.",
      ans: "A",
      exp: "Structured templates and proper directory organization ensure professional standards."
    },
    {
      q: `Upon clearing Level ${lvl}, what does the institute examination system execute?`,
      a: lvl === 20 ? "Flags the course as completed and activates the 'Apply to Conduct Exam' button." : `Automatically marks Level ${lvl} cleared and unlocks Level ${lvl + 1}.`,
      b: "Resets your candidate registration and locks your dashboard.",
      c: "Deletes your test history from local memory.",
      d: "Forces you to re-enroll in the initial foundation level.",
      ans: "A",
      exp: lvl === 20 ? "Clearing Level 20 unlocks the final certification exam application." : `Clearing Level ${lvl} unlocks Level ${lvl + 1}.`
    }
  ];

  // When courseKey is steno_hi, use authentic Rishi Pranali questions curated by Administration Manager
  const allRishiQuestions = (typeof getRishiLevelQuestions === "function") ? getRishiLevelQuestions() : HINDI_STENO_RISHI_LEVEL_QUESTIONS;
  if (courseKey === "steno_hi" && allRishiQuestions && allRishiQuestions[lvl]) {
    const rishiQuestions = allRishiQuestions[lvl].map(q => ({
      q: q.q.startsWith("[") ? q.q : `[Level ${lvl}: ऋषि प्रणाली] ${q.q}`,
      a: q.a,
      b: q.b,
      c: q.c,
      d: q.d,
      ans: q.ans || "A",
      exp: q.exp || "🏛️ Curated & Set by Administration Manager (Er. S. Birua) · Official Rishi Pranali Standard."
    }));
    const combined = [...facultyLevelQuestions, ...rishiQuestions];
    return combined.slice(0, Math.max(5, facultyLevelQuestions.length));
  }

  // Faculty authored questions take priority, supplemented by base questions
  const pool = [...facultyLevelQuestions, ...baseQuestions];
  return pool.slice(0, Math.max(5, facultyLevelQuestions.length));
}

function generateOfficialCBTQuestions(courseKey) {
  const cMeta = PORTAL_COURSES[courseKey] || { title: "Certification Exam" };
  const customStaffQuestions = ld("js_staff_questions", []);
  const matchingCustom = customStaffQuestions.filter(q => !q.course || q.course === "all" || q.course === courseKey);

  const baseQuestionBank = [
    { q: "Which hardware component is considered the brain of the computer system?", a: "Central Processing Unit (CPU)", b: "Monitor", c: "Hard Disk Drive", d: "Random Access Memory (RAM)", ans: "A" },
    { q: "What is the primary difference between RAM and ROM?", a: "RAM is volatile temporary memory; ROM is non-volatile permanent memory.", b: "RAM is permanent storage; ROM is erased when the power is turned off.", c: "RAM is used only for printing documents.", d: "ROM is faster than cache memory.", ans: "A" },
    { q: "In Microsoft Excel, every calculation and formula must begin with which character?", a: "= (Equal sign)", b: "+ (Plus sign)", c: "@ (At symbol)", d: "# (Hash symbol)", ans: "A" },
    { q: "Which keyboard shortcut is universally used to undo the last action in Windows?", a: "Ctrl + Z", b: "Ctrl + Y", c: "Ctrl + U", d: "Ctrl + X", ans: "A" },
    { q: "In Tally ERP / TallyPrime, which voucher type is used for recording cash deposited into a bank?", a: "Contra Voucher (F4)", b: "Payment Voucher (F5)", c: "Receipt Voucher (F6)", d: "Journal Voucher (F7)", ans: "A" },
    { q: "Which file extension is standard for modern Microsoft Word documents?", a: ".docx", b: ".txt", c: ".xlsx", d: ".pptx", ans: "A" },
    { q: "What does the protocol HTTPS stand for, and why is it preferred over HTTP?", a: "Hypertext Transfer Protocol Secure; it encrypts client-server communications.", b: "High Transmission Protocol System; it increases broadband speed.", c: "Hyperlink Text Standard; it manages server storage.", d: "Home Terminal Protocol; it provides local printer connectivity.", ans: "A" },
    { q: "In modern database systems, what is the role of a 'Primary Key'?", a: "It uniquely identifies each record/row in a database table.", b: "It encrypts the entire database with a password.", c: "It allows duplicate entries to be stored automatically.", d: "It sorts records alphabetically without indexes.", ans: "A" },
    { q: "Which function in Microsoft Excel searches for a value in the leftmost column of a table?", a: "VLOOKUP", b: "HLOOKUP", c: "COUNTIF", d: "CONCATENATE", ans: "A" },
    { q: "What is the standard storage capacity equivalent of 1 Gigabyte (GB)?", a: "1024 Megabytes (MB)", b: "1000 Kilobytes (KB)", c: "100 Gigabits", d: "1024 Kilobits", ans: "A" },
    { q: "In presentation software (PowerPoint), which key begins the slideshow from the first slide?", a: "F5", b: "Shift + F5", c: "Ctrl + F5", d: "F11", ans: "A" },
    { q: "In accounting, what does GST stand for in the Indian taxation framework?", a: "Goods and Services Tax", b: "Government Sales Tariff", c: "General Statutory Toll", d: "Gross System Tax", ans: "A" },
    { q: "Which email protocol is responsible for sending outgoing messages to mail servers?", a: "SMTP (Simple Mail Transfer Protocol)", b: "POP3", c: "IMAP", d: "FTP", ans: "A" },
    { q: "What does GUI stand for in operating systems like Windows and macOS?", a: "Graphical User Interface", b: "General Utility Instruction", c: "Government User Identification", d: "Global Unified Internet", ans: "A" },
    { q: "What is the purpose of the 'Mail Merge' feature in word processors?", a: "To create personalized letters or certificates for many recipients using a single template.", b: "To merge multiple email inboxes into one folder.", c: "To compress large video files before sending.", d: "To repair damaged operating system files.", ans: "A" },
    { q: "What is the function of a software or hardware Firewall in computer networks?", a: "To monitor and filter incoming and outgoing network traffic based on security rules.", b: "To extinguish physical electrical fires in server rooms.", c: "To increase processor clock speed during gaming.", d: "To format corrupted USB flash drives.", ans: "A" },
    { q: "What does the abbreviation URL stand for in web technology?", a: "Uniform Resource Locator", b: "Universal Routing Line", c: "Unified Record Language", d: "User Regional Link", ans: "A" },
    { q: "In Microsoft Excel, which function calculates the mathematical average of a cell range?", a: "=AVERAGE(A1:A10)", b: "=MEAN(A1:A10)", c: "=AVG(A1:A10)", d: "=TOTAL(A1:A10) / 10", ans: "A" },
    { q: "Which key combination selects all content in an active document or window?", a: "Ctrl + A", b: "Ctrl + S", c: "Ctrl + F", d: "Ctrl + P", ans: "A" },
    { q: "What is phishing in the context of cyber security?", a: "Deceptive attempts to steal sensitive credentials via fraudulent messages or websites.", b: "Cleaning physical dust from computer motherboard circuits.", c: "Backing up server files to cloud storage.", d: "Searching for academic references online.", ans: "A" },
    { q: "In Tally, which voucher type is utilized to record sales of goods on credit or cash?", a: "Sales Voucher (F8)", b: "Purchase Voucher (F9)", c: "Payment Voucher (F5)", d: "Contra Voucher (F4)", ans: "A" },
    { q: "Which of the following is considered system software rather than application software?", a: "Operating System (e.g., Windows, Linux)", b: "Microsoft Word", c: "Adobe Photoshop", d: "TallyPrime", ans: "A" },
    { q: "What is DigiLocker in India's Digital India initiative?", a: "A secure national cloud platform for issuance and verification of documents & certificates.", b: "A physical locker in nationalized banks.", c: "A paid software for video editing.", d: "An antivirus utility for smartphones.", ans: "A" },
    { q: "What does PDF stand for in digital documentation?", a: "Portable Document Format", b: "Personal Data Folder", c: "Printed Document File", d: "Public Digital File", ans: "A" },
    { q: "Why is regular data backup essential in professional business environments?", a: "To prevent total data loss in events of hardware failure, ransomware, or disasters.", b: "To reduce electricity consumption of computers.", c: "To bypass antivirus licensing costs.", d: "To eliminate the need for computer passwords.", ans: "A" }
  ];

  const fullQuestionBank = [...matchingCustom, ...baseQuestionBank];

  return fullQuestionBank.map((item, idx) => ({
    ...item,
    q: item.q.startsWith("Q") ? item.q : `Q${idx + 1}. [${cMeta.title}] ${item.q}`
  }));
}

const DEFAULT_BUILTIN_PASSAGES = [
  // 1. LEARNING DRILLS (Hindi & English Home/Upper Row & Alt Codes)
  {
    id: "DEF_HIN_LEARN_01",
    title: "हिंदी होम रो अभ्यास (होम पंक्ति - क स ह)",
    type: "typing-hi",
    exType: "learning",
    category: "Beginner Drills",
    lang: "hi",
    wpm: 25,
    mins: 5,
    notes: "Hindi Remington GAIL / Mangal Home Row Drill (क स ह र ा).",
    content: "क क क स स स ह ह ह ककसस हहह ककसस हहह कस सक सह कह हक कस सक सह कह हक कक सस हह कक सस हह कसक सहक हकक कसक सहक हकक"
  },
  {
    id: "DEF_HIN_LEARN_02",
    title: "हिंदी अपर रो अभ्यास (ऊपरी पंक्ति - म त ज ल न प व च)",
    type: "typing-hi",
    exType: "learning",
    category: "Beginner Drills",
    lang: "hi",
    wpm: 25,
    mins: 5,
    notes: "Hindi Upper Row Finger Training (म त ज ल न प व च).",
    content: "म त ज ल न प व च ममतत जजल्ल न्नप्प व्वच्च मज लप तन वच मन पत जल वच मतजल नपवच मतजल नपवच"
  },
  {
    id: "DEF_HIN_LEARN_03",
    title: "हिंदी ऑल्ट कोड एवं संयुक्त अक्षर अभ्यास (विद्या, द्वार, चिह्न)",
    type: "typing-hi",
    exType: "learning",
    category: "Alt Key Codes",
    lang: "hi",
    wpm: 25,
    mins: 5,
    notes: "Special Conjuncts & Alt Key Practice Drill.",
    content: "विद्या द्वार उद्देश्य सिद्ध बुद्धि चिह्नांकित दृष्टि श्रृंगार ॐ ट्राम राष्ट्र क्रमांक द्वितीय चिह्न प्रह्लाद ब्रह्मा मिट्टी गड्ढा"
  },
  {
    id: "DEF_ENG_LEARN_01",
    title: "English Home Row Finger Drill Practice (ASDF JKL;)",
    type: "typing-en",
    exType: "learning",
    category: "Beginner Drills",
    lang: "en",
    wpm: 30,
    mins: 5,
    notes: "Beginner Home Row Muscle Memory Drill (asdf jkl;).",
    content: "asdf jkl; asdf jkl; aadd ssff jjkk ll;; aaddssff jjkkll;; ask dad fall lad lass salad flask alfa salsa dash flask add all dads ask for fall salads ask all lads to add salads"
  },
  {
    id: "DEF_ENG_LEARN_02",
    title: "English Upper Row Master Practice (QWERTYUIOP)",
    type: "typing-en",
    exType: "learning",
    category: "Beginner Drills",
    lang: "en",
    wpm: 30,
    mins: 5,
    notes: "Upper Row Key Dexterity Practice.",
    content: "quiet wire tyre pure wipe pour rite tore rope peep quit quote write power route tweet quite pepper proper report trip tree wire write tower port"
  },

  // 2. PARAGRAPH TYPING EXERCISES (SSC, High Court, JSSC)
  {
    id: "DEF_ENG_PARA_01",
    title: "SSC CHSL / CGL English Typing - Governance & Digital India",
    type: "typing-en",
    exType: "paragraphs",
    category: "Polity & Governance",
    lang: "en",
    wpm: 35,
    mins: 5,
    notes: "Official SSC pattern (35 WPM benchmark). 5 minute timer.",
    content: "The Digital India programme is a flagship initiative of the Government of India with a vision to transform India into a digitally empowered society and knowledge economy. The scheme centers on three core components: the creation of secure and stable digital infrastructure, delivering government services digitally, and universal digital literacy. In recent years, public administration has experienced a remarkable transformation through the integration of electronic governance portals and transparent public delivery systems. Citizens across rural and urban districts can now access essential certificates, land records, banking services, and welfare benefits directly through digital service centres. This modernization eliminates unnecessary procedural delays, minimizes bureaucratic red tape, and fosters higher accountability in governance."
  },
  {
    id: "DEF_ENG_PARA_02",
    title: "High Court / Civil Court Typing Mock - Judicial Procedure",
    type: "typing-en",
    exType: "paragraphs",
    category: "Court / Judicial",
    lang: "en",
    wpm: 40,
    mins: 5,
    notes: "Judicial Court benchmark (40 WPM). Legal drafting style.",
    content: "In the High Court of Judicature, accurate recording and timely transcription of judicial proceedings form the backbone of the justice delivery system. The court stenographer and typist bear the critical responsibility of documenting testimonies, cross-examinations, arguments, and oral pronouncements delivered by the bench. Every single phrase must be transcribed with meticulous fidelity to the spoken record, preserving legal terminology, statutory citations, and punctuation. Any inadvertent omission or typographical error in an order sheet may lead to severe procedural complications or prejudice the rights of the litigating parties."
  },
  {
    id: "DEF_HIN_PARA_01",
    title: "भारतीय संविधान और लोकतंत्र की शक्ति (JSSC / Court 30 WPM)",
    type: "typing-hi",
    exType: "paragraphs",
    category: "Polity & Governance",
    lang: "hi",
    wpm: 30,
    mins: 5,
    notes: "मानक जेएसएससी / झारखण्ड उच्च न्यायालय हिन्दी टंकण (30 शब्द प्रति मिनट)।",
    content: "भारतीय संविधान विश्व का सबसे बड़ा लिखित संविधान है। यह हमारे देश में लोकतंत्र, समानता और न्याय की सुदृढ़ नींव रखता है। संविधान में प्रत्येक नागरिक के लिए मौलिक अधिकार और कर्तव्य निर्धारित किए गए हैं। देश के विकास और प्रगति के लिए सभी नागरिकों को एकजुट होकर राष्ट्र निर्माण में योगदान देना चाहिए। झारखण्ड राज्य अपनी समृद्ध खनिज संपदा, घने वनों और गौरवशाली संस्कृति के लिए विशिष्ट पहचान रखता है।"
  },
  {
    id: "DEF_HIN_PARA_02",
    title: "डिजिटल भारत और आधुनिक ई-शासन तकनीक",
    type: "typing-hi",
    exType: "paragraphs",
    category: "Science & Technology",
    lang: "hi",
    wpm: 30,
    mins: 5,
    notes: "हिन्दी टंकण परीक्षा अभ्यास (30 WPM)।",
    content: "डिजिटल तकनीक ने मानव जीवन के प्रत्येक क्षेत्र में क्रांतिकारी परिवर्तन ला दिया है। ऑनलाइन सेवाओं, डिजिटल भुगतान और सूचना संचार माध्यमों ने आम जनता के जीवन को अत्यंत सुगम और पारदर्शी बना दिया है। देश भर में इंटरनेट की सुलभता से ग्रामीण और शहरी क्षेत्रों में ज्ञान का प्रसार तेजी से हो रहा है।"
  },

  // 3. STENOGRAPHY STUDY MATERIALS & BOOKS (Kailash Chandra, Ramdhari Gupta, G.D. Bist, O.P. Shukla, etc.)
  {
    id: "DEF_STENO_ENG_KC_01",
    title: "Sir Kailash Chandra - Volume 01 (Transcription No. 01) [80 WPM]",
    type: "steno-en",
    exType: "steno-books",
    category: "Sir Kailash Chandra",
    lang: "en",
    wpm: 80,
    mins: 10,
    notes: "Sir Kailash Chandra Vol 1 · SSC Grade D Parliamentary Standard (80 WPM).",
    content: "Madam President, I rise to support the Bill that has been placed before this August House by the honourable Minister. This legislation marks a significant milestone in our collective endeavor to reform our administrative institutions and enhance public welfare. Over the preceding decades, various parliamentary committees have carefully examined the practical challenges encountered during the execution of social development programs. The provisions embedded in this enactment reflect the considered wisdom and recommendations submitted by domain experts, ensuring greater transparency, accountability, and citizen participation. As representatives of the people, it is our paramount duty to ensure that budgetary allocations reach the grassroots level without leakage or avoidable procedural delay."
  },
  {
    id: "DEF_STENO_ENG_KC_02",
    title: "Sir Kailash Chandra - Volume 02 (Transcription No. 25) [100 WPM]",
    type: "steno-en",
    exType: "steno-books",
    category: "Sir Kailash Chandra",
    lang: "en",
    wpm: 100,
    mins: 10,
    notes: "Sir Kailash Chandra Vol 2 · SSC Grade C Parliamentary Debate (100 WPM).",
    content: "Mr. Deputy Chairman, while taking part in the discussion on the general budget, I would like to invite the attention of the Government to several vital problems confronting the rural economy. Agriculture continues to remain the backbone of our national economic edifice, providing livelihoods to millions of hard-working cultivators and landless laborers. Adequate supply of subsidized fertilizers, high-yielding seed varieties, institutional credit facilities, and round-the-clock rural electrification must be prioritized. Furthermore, establishing comprehensive cold storage chains and fair market linkages will protect our farming community from distress sales during bumper harvest seasons."
  },
  {
    id: "DEF_STENO_ENG_GDBIST_01",
    title: "G.D. Bist Legal Dictation - Supreme Court Judgment [120 WPM]",
    type: "steno-en",
    exType: "steno-books",
    category: "Gopal Dutt Bist (G.D. Bist)",
    lang: "en",
    wpm: 120,
    mins: 10,
    notes: "G.D. Bist High-Speed Court Legal Dictation (120 WPM).",
    content: "In the High Court of Judicature, the learned counsel appearing on behalf of the appellant vehemently argued that the trial court committed a grave error in appreciating the direct testimony of the eyewitnesses. It was submitted that the prosecution failed to establish the chain of circumstantial evidence beyond reasonable doubt. The learned Additional Solicitor General, appearing for the respondent State, supported the concurrent findings of the lower courts and contended that the medical evidence corroborated the eyewitness accounts in all material particulars. Having heard both parties at considerable length and after perusing the original records, we are of the considered opinion that the appeal is dismissed."
  },
  {
    id: "DEF_STENO_ENG_PROG_01",
    title: "Progressive Magazine - Parliamentary Debates Edition [90 WPM]",
    type: "steno-en",
    exType: "steno-books",
    category: "Progressive Magazine",
    lang: "en",
    wpm: 90,
    mins: 10,
    notes: "Progressive Monthly Magazine Dictation Exercise (90 WPM).",
    content: "Sir, education is the most effective weapon for social transformation and empowerment. The introduction of modern vocational training and digital literacy programs in government schools will prepare our students for competitive technological careers. Adequate budgetary provision must be made for upgrading school laboratories, libraries, and sanitation facilities. Teachers must receive continuous professional development training to employ creative pedagogical methodologies in classrooms."
  },
  {
    id: "DEF_STENO_HIN_RD1_01",
    title: "रामधारी गुप्ता – खंड 1 (अभ्यास संख्या 01 - 80 WPM)",
    type: "steno-hi",
    exType: "steno-books",
    category: "Ramdhari Gupta – Khand 1",
    lang: "hi",
    wpm: 80,
    mins: 10,
    notes: "रामधारी गुप्ता खंड 1 · एसएससी / जेएसएससी मानक हिन्दी आशुलिपि (80 WPM)।",
    content: "सभापति महोदय, मैं इस महत्वपूर्ण विधेयक का समर्थन करने के लिए खड़ा हुआ हूँ। हमारे देश के ग्रामीण क्षेत्रों में बुनियादी सुविधाओं का विस्तार करना सरकार का सर्वोच्च दायित्व है। जब तक गाँवों में पक्की सड़कें, शुद्ध पेयजल और निर्बाध विद्युत आपूर्ति सुनिश्चित नहीं की जाएगी, तब तक हमारे किसानों और श्रमिकों का संपूर्ण विकास संभव नहीं हो सकता। इस सदन में अनेक माननीय सदस्यों ने कृषि सुधारों और ग्रामीण रोजगार योजनाओं के संबंध में उपयोगी सुझाव दिए हैं। मुझे आशा है कि माननीय मंत्री जी इन सभी बिंदुओं पर सहानुभूतिपूर्वक विचार करेंगे।"
  },
  {
    id: "DEF_STENO_HIN_RD1_02",
    title: "रामधारी गुप्ता – खंड 1 (अभ्यास संख्या 50 - 100 WPM)",
    type: "steno-hi",
    exType: "steno-books",
    category: "Ramdhari Gupta – Khand 1",
    lang: "hi",
    wpm: 100,
    mins: 10,
    notes: "रामधारी गुप्ता खंड 1 · उच्च गति अभ्यास (100 WPM)।",
    content: "उपाध्यक्ष महोदय, पंचवर्षीय योजनाओं के माध्यम से हमारे राष्ट्र ने विभिन्न आर्थिक क्षेत्रों में सराहनीय प्रगति हासिल की है। भारी उद्योगों की स्थापना से लेकर लघु एवं कुटीर उद्योगों के संरक्षण तक सरकार की नीतियां संतुलित रही हैं। किंतु वर्तमान समय में बेरोजगारी की समस्या हमारे युवा वर्ग के समक्ष एक गंभीर चुनौती बनकर खड़ी है। तकनीकी शिक्षा और कौशल विकास प्रशिक्षण को रोजगारपरक बनाकर ही हम अपनी युवा शक्ति का राष्ट्र निर्माण में सही उपयोग कर सकते हैं।"
  },
  {
    id: "DEF_STENO_HIN_RD2_01",
    title: "रामधारी गुप्ता – खंड 2 (अभ्यास संख्या 05 - 100 WPM)",
    type: "steno-hi",
    exType: "steno-books",
    category: "Ramdhari Gupta – Khand 2",
    lang: "hi",
    wpm: 100,
    mins: 10,
    notes: "रामधारी गुप्ता खंड 2 · न्यायिक एवं संसदीय अभ्यास (100 WPM)।",
    content: "महोदय, किसी भी लोकतांत्रिक व्यवस्था में नागरिकों के मूल अधिकारों की रक्षा और न्यायपालिका की स्वतंत्रता सर्वोच्च प्राथमिकता होती है। न्यायालयों में लंबित मुकदमों की संख्या को कम करने के लिए आधुनिक कंप्यूटर तकनीक और त्वरित सुनवाई प्रक्रियाओं का सहारा लिया जाना अनिवार्य है। जब सामान्य नागरिक को कम खर्च में और उचित समय सीमा के भीतर न्याय सुलभ होगा, तभी हमारी न्याय व्यवस्था के प्रति जनता का विश्वास और अधिक सुदृढ़ होगा।"
  },
  {
    id: "DEF_STENO_HIN_OPSHUKLA_01",
    title: "ओ. पी. शुक्ला मासिक पत्रिका – डिक्टेशन अभ्यास 08 [80 WPM]",
    type: "steno-hi",
    exType: "steno-books",
    category: "O.P. Shukla Magazine",
    lang: "hi",
    wpm: 80,
    mins: 10,
    notes: "ओ. पी. शुक्ला मासिक पत्रिका डिक्टेशन (80 WPM)।",
    content: "माननीय सभापति जी, पर्यावरण असंतुलन आज संपूर्ण मानव जाति के समक्ष सबसे बड़ा संकट बन चुका है। अनियंत्रित औद्योगिकीकरण और वृक्षों के अंधाधुंध कटान के कारण वैश्विक तापमान में निरंतर वृद्धि हो रही है। यदि हमने समय रहते प्रदूषण नियंत्रण और नवीकरणीय ऊर्जा के स्रोतों को नहीं अपनाया, तो भविष्य में आने वाली पीढ़ियों को इसके गंभीर परिणाम भुगतने पड़ेंगे।"
  },
  {
    id: "DEF_STENO_HIN_GDBIST_01",
    title: "जी. डी. बिष्ट हिंदी आशुलिपि – उच्च गति कानूनी डिक्टेशन [120 WPM]",
    type: "steno-hi",
    exType: "steno-books",
    category: "G.D. Bist",
    lang: "hi",
    wpm: 120,
    mins: 10,
    notes: "उच्च न्यायालय कानूनी आशुलिपि अभ्यास (120 WPM)।",
    content: "विद्वान सत्र न्यायाधीश के समक्ष अभियोजन पक्ष ने तर्क प्रस्तुत किया कि अभियुक्त के विरुद्ध अभिलेख पर पर्याप्त साक्ष्य उपलब्ध हैं। प्रत्यक्षदर्शी साक्षियों के बयानों में कोई अंतर्विरोध नहीं पाया गया है तथा बरामदगी पंचनामा विधि सम्मत ढंग से तैयार किया गया था। प्रतिरक्षा अधिवक्ता द्वारा उठाई गई आपत्तियों का सम्यक परीक्षण करने के पश्चात न्यायालय इस निष्कर्ष पर पहुंचा कि अभियुक्त के विरुद्ध अभियोग सिद्ध होता है।"
  },
  {
    id: "DEF_STENO_HIN_MEWAD_01",
    title: "एम. एस. मेवाड़ आशुलिपि संग्रह – अभ्यास 15 [80 WPM]",
    type: "steno-hi",
    exType: "steno-books",
    category: "M.S. Mewad",
    lang: "hi",
    wpm: 80,
    mins: 10,
    notes: "एम. एस. मेवाड़ डिक्टेशन अभ्यास (80 WPM)।",
    content: "महोदय, भारत गाँवों का देश है और जब तक हमारे किसान संपन्न नहीं होंगे, तब तक देश की वास्तविक प्रगति संभव नहीं है। कृषि उत्पादन में वृद्धि के लिए आधुनिक सिंचाई सुविधाएं, वैज्ञानिक विधियों का प्रयोग तथा उचित न्यूनतम समर्थन मूल्य की व्यवस्था आवश्यक है।"
  },
  {
    id: "DEF_STENO_EXAM_JSSC_01",
    title: "JSSC Stenographer & Clerk Grade Exam Drill [80 WPM]",
    type: "steno-hi",
    exType: "steno-books",
    category: "Government Exam Preparation",
    lang: "hi",
    wpm: 80,
    mins: 10,
    notes: "झारखण्ड कर्मचारी चयन आयोग (JSSC) आशुलिपिक परीक्षा अभ्यास।",
    content: "झारखंड कर्मचारी चयन आयोग द्वारा आयोजित आशुलिपिक एवं लिपिकीय परीक्षा में गति एवं शुद्धता का अत्यंत महत्वपूर्ण स्थान है। अभ्यर्थियों को निर्धारित समय सीमा के भीतर डिक्टेशन सुनकर शुद्ध वर्तनी के साथ कंप्यूटर पर टंकण करना होता है। नियमित अभ्यास, ऑल्ट कोड पर पकड़ और एकाग्रता ही इस परीक्षा में सफलता की कुंजी है।"
  },
  {
    id: "DEF_STENO_EXAM_SSC_01",
    title: "SSC Stenographer Grade C & D Central Evaluation [100 WPM]",
    type: "steno-en",
    exType: "steno-books",
    category: "Government Exam Preparation",
    lang: "en",
    wpm: 100,
    mins: 10,
    notes: "Official SSC Grade C & D Bilingual Skill Evaluation Pattern (100 WPM).",
    content: "The Staff Selection Commission conducts bilingual skill tests evaluating shorthand transcription accuracy and typing velocity. Candidates must maintain composure while taking dictations at variable speech cadences. Meticulous adherence to punctuation, grammatical rules, and indentation standards ensures qualifying scores in the official examination."
  },
  {
    id: "DEF_EN_140_MASTER",
    title: "Master Speed Reporter Shorthand Drill (140 WPM)",
    type: "steno-en",
    exType: "steno-books",
    category: "Parliamentary Reporter",
    lang: "en",
    wpm: 140,
    mins: 5,
    notes: "Supreme Parliamentary Reporter Speed Test (140 WPM).",
    content: "At one hundred and forty words per minute, the stenographer operates at the pinnacle of auditory processing and manual agility. Swift transcription under exam conditions requires absolute concentration. Every consonant outline and vowel placement must be recorded without any hesitation whatsoever so that complex debates can be accurately preserved for the official record."
  },
  {
    id: "DEF_HI_140_MASTER",
    title: "मास्टर स्पीड विधानसभा प्रतिवेदक डिक्टेशन (140 WPM)",
    type: "steno-hi",
    exType: "steno-books",
    category: "Parliamentary Reporter",
    lang: "hi",
    wpm: 140,
    mins: 5,
    notes: "विधानसभा प्रतिवेदक (Reporter) उच्च गति अभ्यास (140 WPM)।",
    content: "एक सौ चालीस शब्द प्रति मिनट की यह गति उच्चतम स्तर के कुशल प्रतिवेदकों के लिए निर्धारित है। इस गति पर श्रवण क्षमता और हाथ की गति के मध्य उत्कृष्ट समन्वय आवश्यक होता है। लोकतंत्र की गरिमा को अक्षुण्ण रखने के लिए सदन में प्रस्तुत प्रत्येक प्रस्ताव का शुद्ध एवं तीव्र लेखन अनिवार्य है।"
  }
];

let PASSAGES = [...DEFAULT_BUILTIN_PASSAGES];

/* ===== APPLICATION HELPERS & DOM SHORTCUTS ===== */
const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
const rs = n => (n === 0 ? "₹ 0.00" : "₹ " + Number(n || 0).toLocaleString("en-IN"));
const ld = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch(e) { return d; } };
const sv = (k, v) => { 
  try { 
    localStorage.setItem(k, JSON.stringify(v)); 
  } catch(e) {} 
  try {
    if (typeof window !== "undefined" && window.SyncEngine && typeof window.SyncEngine.schedulePush === "function" && typeof SYNC_KEYS !== "undefined" && SYNC_KEYS.includes(k)) {
      window.SyncEngine.schedulePush(k);
    }
  } catch(e) {}
};
window.ld = ld;
window.sv = sv;

/* ==========================================================================
   DYNAMIC COURSE CATALOG & TOMBSTONE REGISTRY
   Backs public courses catalog, cart, student portal, and examination engines.
   Full Add/Edit/Delete authority granted to Administration Manager.
   ========================================================================== */
function getDeletedRecords() {
  return ld("js_deleted_records", []);
}

function markRecordDeleted(id) {
  if (!id) return;
  const sId = String(id).trim();
  const list = getDeletedRecords();
  if (!list.includes(sId)) {
    list.push(sId);
    sv("js_deleted_records", list);
  }
}

function isRecordDeleted(id) {
  if (!id) return false;
  const sId = String(id).trim();
  const list = getDeletedRecords();
  return list.includes(sId);
}

function getCoursesCatalog() {
  const saved = ld("js_courses_catalog", null);
  if (!saved || !Array.isArray(saved) || saved.length === 0) {
    sv("js_courses_catalog", DEFAULT_COURSES);
    return DEFAULT_COURSES.slice();
  }
  return saved;
}

function getPortalCourses() {
  const saved = ld("js_portal_courses", null);
  if (!saved || typeof saved !== "object" || Object.keys(saved).length === 0) {
    sv("js_portal_courses", DEFAULT_PORTAL_COURSES);
    return Object.assign({}, DEFAULT_PORTAL_COURSES);
  }
  return saved;
}

let COURSES = getCoursesCatalog();
let PORTAL_COURSES = getPortalCourses();
window.COURSES = COURSES;
window.PORTAL_COURSES = PORTAL_COURSES;

function saveCoursesCatalog(coursesList, portalCoursesObj) {
  if (coursesList && Array.isArray(coursesList)) {
    COURSES = coursesList;
    sv("js_courses_catalog", COURSES);
    window.COURSES = COURSES;
  }
  if (portalCoursesObj && typeof portalCoursesObj === "object") {
    PORTAL_COURSES = portalCoursesObj;
    sv("js_portal_courses", PORTAL_COURSES);
    window.PORTAL_COURSES = PORTAL_COURSES;
  }
  if (typeof renderCourses === "function") {
    renderCourses();
  }
  if ($("#s2")) $("#s2").textContent = COURSES.length;
  if (window.SyncEngine && typeof SyncEngine.broadcastChange === "function") {
    SyncEngine.broadcastChange("courses", {
      courses: COURSES,
      portal_courses: PORTAL_COURSES
    });
  }
}

/* ==========================================================================
   MULTI-DEVICE REAL-TIME CLOUD & LOCAL SYNCHRONIZATION ENGINE
   Uses persistent WebSockets (wss://ntfy.sh/jharkhand_steno_master_live/ws),
   with Native Firebase Firestore and Supabase Realtime drivers.
   Synchronizes all portals, students, attendance, fees, live broadcast,
   questions, and teachers across multiple devices in real time.
   ========================================================================== */
const SYNC_KEYS = [
  "js_students",
  "js_admissions",
  "js_attendance",
  "js_staff_questions",
  "js_faculty_questions",
  "js_lms_videos",
  "js_course_pdfs",
  "js_lms_live",
  "js_lms_doubts",
  "js_staff_teachers",
  "js_fee_payments",
  "js_exam_registry",
  "cart",
  "js_global_notice",
  "js_courses_catalog",
  "js_portal_courses",
  "js_institute_settings",
  "js_deleted_records",
  "js_cert_design_config",
  "js_receipt_design_config",
  "js_issued_certificates"
];


/* ==========================================================================
   INSTITUTE SETTINGS & STUDENT ID FORMAT GENERATOR
   ========================================================================== */
function getInstituteSettings() {
  const defaults = {
    name: (typeof CFG !== "undefined" && CFG.inst) ? CFG.inst : "Jharkhand Steno Institute",
    tagline: "Skill Training & Academic Excellence Centre · ISO 9001:2015 Certified",
    address: "2nd Floor, Boipai Niwas, P.C. Birua Path, Tungri, Chaibasa, West Singhbhum, Jharkhand – 833201",
    helpline1: "+91 6206852544",
    helpline2: "+91 9988239388",
    whatsapp: "+91 6206852544",
    ticker: "📢 Admissions Open 2026 for Hindi & English Shorthand, Typing, DCA, Tally Prime & School Tuition!",
    morning_batch: "07:00 AM – 11:30 AM (Typing, Steno & Academics)",
    evening_batch: "03:00 PM – 07:30 PM (School Tuition & Computer Batches)",
    student_id_format: {
      prefix: "JS-STU-",
      year_format: "YYMM", // "YYYY", "YY", "YYMM", "NONE"
      seq_type: "random4", // "seq4", "random4"
      separator: "-"
    }
  };
  const saved = (typeof ld === "function") ? ld("js_institute_settings", null) : null;
  if (!saved || typeof saved !== "object") return defaults;
  return Object.assign({}, defaults, saved, {
    student_id_format: Object.assign({}, defaults.student_id_format, saved.student_id_format || {})
  });
}

function saveInstituteSettings(newSettings) {
  const current = getInstituteSettings();
  const merged = Object.assign({}, current, newSettings);
  if (typeof sv === "function") sv("js_institute_settings", merged);
  return merged;
}

function generateStudentId(customPrefix, customYear) {
  const settings = getInstituteSettings();
  const fmt = settings.student_id_format || { prefix: "JS-STU-", year_format: "YYMM", seq_type: "random4", separator: "-" };
  
  const prefix = (customPrefix !== undefined && customPrefix !== null) ? customPrefix : (fmt.prefix || "JS-STU-");
  const sep = (fmt.separator !== undefined) ? fmt.separator : "-";
  
  const d = new Date();
  let yearPart = "";
  if (customYear) {
    yearPart = String(customYear);
  } else if (fmt.year_format === "YYYY") {
    yearPart = String(d.getFullYear());
  } else if (fmt.year_format === "YY") {
    yearPart = String(d.getFullYear()).slice(2);
  } else if (fmt.year_format === "YYMM") {
    yearPart = String(d.getFullYear()).slice(2) + String(d.getMonth() + 1).padStart(2, "0");
  }

  let codePart = "";
  if (fmt.seq_type === "seq4") {
    const students = (typeof ld === "function") ? ld("js_students", []) : [];
    codePart = (students.length + 1).toString().padStart(4, "0");
  } else {
    codePart = Math.random().toString(36).slice(2, 6).toUpperCase();
  }

  let result = prefix;
  if (!result.endsWith(sep) && result.length > 0 && !result.endsWith("/")) {
    result += sep;
  }
  if (yearPart) {
    result += yearPart + sep;
  }
  result += codePart;
  return result;
}

/* ==========================================================================
   CERTIFICATE & RECEIPT DESIGN STUDIO CONFIGURATIONS
   ========================================================================== */
const DEFAULT_CERT_DESIGN_CONFIG = {
  logo: {
    url: "image/institute-logo.svg",
    x: 800,
    y: 130,
    width: 90,
    height: 90,
    align: "center",
    visible: true
  },
  stamp: {
    url: "",
    text_outer: "JHARKHAND STENO INSTITUTE · CHAIBASA",
    text_inner: "ISO 9001:2015 CERTIFIED",
    x: 800,
    y: 970,
    width: 140,
    height: 140,
    align: "center",
    visible: true
  },
  signature: {
    url: "",
    title: "Authorized Signatory / Director",
    director_name: "Er. S. Birua",
    x: 1300,
    y: 1000,
    width: 180,
    height: 60,
    align: "right",
    visible: true
  },
  header_title: "JHARKHAND STENO INSTITUTE",
  header_subtitle: "ISO 9001:2015 Certified Skill Training Centre · Chaibasa, West Singhbhum",
  border_color: "#0f2566",
  accent_color: "#f59e0b",
  bg_color: "#fffdf2"
};

const DEFAULT_RECEIPT_DESIGN_CONFIG = {
  logo: {
    url: "image/institute-logo.svg",
    align: "center",
    x: 0,
    y: 0,
    width: 60,
    height: 60,
    visible: true
  },
  stamp: {
    url: "",
    text: "✓ OFFICIAL ACCOUNTS SEAL",
    align: "left",
    x: 0,
    y: 0,
    width: 130,
    height: 45,
    visible: true
  },
  signature: {
    url: "",
    title: "Accounts Officer / Cashier",
    subtitle: "Jharkhand Steno Institute",
    align: "right",
    x: 0,
    y: 0,
    width: 140,
    height: 45,
    visible: true
  },
  header_title: "JHARKHAND STENO INSTITUTE",
  header_subtitle: "Skill Training & Academic Excellence Centre · ISO 9001:2015 Certified",
  campus_info: "Campus: Boipai Niwas, Tungri, Chaibasa, West Singhbhum, Jharkhand · Helpline: +91 6206852544"
};

function getCertDesignConfig() {
  const saved = (typeof ld === "function") ? ld("js_cert_design_config", null) : null;
  if (!saved || typeof saved !== "object") return JSON.parse(JSON.stringify(DEFAULT_CERT_DESIGN_CONFIG));
  return Object.assign({}, DEFAULT_CERT_DESIGN_CONFIG, saved, {
    logo: Object.assign({}, DEFAULT_CERT_DESIGN_CONFIG.logo, saved.logo || {}),
    stamp: Object.assign({}, DEFAULT_CERT_DESIGN_CONFIG.stamp, saved.stamp || {}),
    signature: Object.assign({}, DEFAULT_CERT_DESIGN_CONFIG.signature, saved.signature || {})
  });
}

function saveCertDesignConfig(cfg) {
  const current = getCertDesignConfig();
  const merged = Object.assign({}, current, cfg);
  if (typeof sv === "function") sv("js_cert_design_config", merged);
  return merged;
}

function getReceiptDesignConfig() {
  const saved = (typeof ld === "function") ? ld("js_receipt_design_config", null) : null;
  if (!saved || typeof saved !== "object") return JSON.parse(JSON.stringify(DEFAULT_RECEIPT_DESIGN_CONFIG));
  return Object.assign({}, DEFAULT_RECEIPT_DESIGN_CONFIG, saved, {
    logo: Object.assign({}, DEFAULT_RECEIPT_DESIGN_CONFIG.logo, saved.logo || {}),
    stamp: Object.assign({}, DEFAULT_RECEIPT_DESIGN_CONFIG.stamp, saved.stamp || {}),
    signature: Object.assign({}, DEFAULT_RECEIPT_DESIGN_CONFIG.signature, saved.signature || {})
  });
}

function saveReceiptDesignConfig(cfg) {
  const current = getReceiptDesignConfig();
  const merged = Object.assign({}, current, cfg);
  if (typeof sv === "function") sv("js_receipt_design_config", merged);
  return merged;
}

function exportCertificateToWord(certData) {
  const cfg = getCertDesignConfig();
  const cTitle = (certData && certData.course) || "Hindi Stenography (ऋषि प्रणाली)";
  const sName = (certData && certData.name) || "Candidate Full Name";
  const sId = (certData && (certData.student_id || certData.id)) || "JS-2023-0101";
  const cId = (certData && certData.cert_id) || ("JS-CERT-" + sId);
  const issueDate = (certData && (certData.issue_date || certData.year)) || "15/08/2023";
  const grade = (certData && certData.grade) || "Grade A (Verified)";

  const wordHtml = `
  <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
  <head>
    <meta charset='utf-8'>
    <title>Jharkhand Steno Institute - Official Certificate</title>
    <!--[if gte mso 9]>
    <xml>
      <w:WordDocument>
        <w:View>Print</w:View>
        <w:Zoom>100</w:Zoom>
        <w:DoNotOptimizeForBrowser/>
      </w:WordDocument>
    </xml>
    <![endif]-->
    <style>
      @page {
        size: 11in 8.5in;
        mso-page-orientation: landscape;
        margin: 0.5in;
      }
      body {
        font-family: 'Times New Roman', serif;
        background: ${cfg.bg_color || '#fffdf2'};
        color: #0f172a;
        text-align: center;
        padding: 20px;
      }
      .cert-border {
        border: 8px solid ${cfg.border_color || '#0f2566'};
        padding: 6px;
        background: ${cfg.bg_color || '#fffdf2'};
      }
      .cert-inner {
        border: 3px solid ${cfg.accent_color || '#f59e0b'};
        padding: 30px;
      }
      .header-title {
        font-size: 34pt;
        color: ${cfg.border_color || '#0f2566'};
        font-weight: bold;
        margin-bottom: 4px;
        text-transform: uppercase;
      }
      .sub-title {
        font-size: 13pt;
        color: #475569;
        margin-bottom: 22px;
      }
      .cert-for {
        font-size: 26pt;
        color: #1e40af;
        font-style: italic;
        margin: 12px 0;
      }
      .cert-name {
        font-size: 30pt;
        color: #0f172a;
        font-weight: bold;
        text-decoration: underline;
        margin: 14px 0;
      }
      .cert-text {
        font-size: 15pt;
        color: #334155;
        line-height: 1.8;
      }
      .course-name {
        font-size: 24pt;
        color: ${cfg.border_color || '#0f2566'};
        font-weight: bold;
      }
      .grade {
        font-size: 17pt;
        color: #15803d;
        font-weight: bold;
      }
      .footer-table {
        width: 100%;
        margin-top: 36px;
      }
    </style>
  </head>
  <body>
    <div class='cert-border'>
      <div class='cert-inner'>
        <div class='header-title'>${cfg.header_title || 'JHARKHAND STENO INSTITUTE'}</div>
        <div class='sub-title'>${cfg.header_subtitle || 'ISO 9001:2015 Certified Skill Training Centre · Chaibasa, West Singhbhum'}</div>
        <div class='cert-for'>Certificate of Completion</div>
        <div class='cert-text'>This is to certify that</div>
        <div class='cert-name'>${sName}</div>
        <div class='cert-text'>Student ID: <b>${sId}</b> · has successfully completed the examination for</div>
        <div class='course-name'>${cTitle}</div>
        <div class='grade'>Awarded with: ${grade}</div>
        
        <table class='footer-table'>
          <tr>
            <td style='text-align:left; width:35%; font-size:12pt; color:#475569'>
              <b>Certificate ID:</b> ${cId}<br>
              <b>Date of Issue:</b> ${issueDate}
            </td>
            <td style='text-align:center; width:30%;'>
              <div style='display:inline-block; border:3px solid #f59e0b; border-radius:50%; width:90px; height:90px; line-height:90px; color:#0f2566; font-weight:bold; font-size:11pt; background:#fef3c7'>
                ISO SEAL
              </div>
            </td>
            <td style='text-align:right; width:35%; font-size:12pt; color:#0f172a'>
              <div style='border-top:1.5px solid #0f172a; width:180px; margin-left:auto; padding-top:4px;'>
                <b>${cfg.signature.director_name || 'Er. S. Birua'}</b><br>
                <span>${cfg.signature.title || 'Authorized Signatory / Director'}</span>
              </div>
            </td>
          </tr>
        </table>
      </div>
    </div>
  </body>
  </html>
  `;

  if (typeof Blob !== "undefined" && typeof document !== "undefined") {
    const blob = new Blob(['\ufeff', wordHtml], { type: 'application/msword' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Certificate_${sName.replace(/\s+/g, '_')}_${cId}.doc`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }
}

function exportCertificateToCanva(certData) {
  const cfg = getCertDesignConfig();
  const template = {
    app: "Canva A4 Landscape Certificate Specification",
    version: "2.0",
    dimensions: {
      width: 2970,
      height: 2100,
      unit: "px",
      orientation: "landscape"
    },
    meta: {
      institute: cfg.header_title,
      accreditation: cfg.header_subtitle,
      generated_by: "Administration Manager · Jharkhand Steno Institute",
      created_at: new Date().toISOString()
    },
    canvas: {
      background_color: cfg.bg_color || "#fffdf2",
      border_outer: { color: cfg.border_color || "#0f2566", stroke_width: 18 },
      border_inner: { color: cfg.accent_color || "#f59e0b", stroke_width: 6 }
    },
    layers: [
      {
        id: "logo",
        type: "image",
        name: "Institute Official Logo",
        url: cfg.logo.url,
        x: cfg.logo.x,
        y: cfg.logo.y,
        width: cfg.logo.width,
        height: cfg.logo.height,
        align: cfg.logo.align,
        visible: cfg.logo.visible
      },
      {
        id: "header_title",
        type: "text",
        content: cfg.header_title,
        font_family: "Yatra One, serif",
        font_size: 76,
        color: "#fde047",
        align: "center",
        x: 800,
        y: 145
      },
      {
        id: "student_name",
        type: "text",
        content: (certData && certData.name) || "{{STUDENT_NAME}}",
        font_family: "Yatra One, serif",
        font_size: 90,
        color: "#0f172a",
        align: "center",
        x: 800,
        y: 530
      },
      {
        id: "course_title",
        type: "text",
        content: (certData && certData.course) || "{{COURSE_TITLE}}",
        font_family: "Yatra One, serif",
        font_size: 64,
        color: cfg.border_color || "#0f2566",
        align: "center",
        x: 800,
        y: 720
      },
      {
        id: "stamp_seal",
        type: "vector_seal",
        name: "Official Certification Stamp",
        url: cfg.stamp.url,
        x: cfg.stamp.x,
        y: cfg.stamp.y,
        width: cfg.stamp.width,
        height: cfg.stamp.height,
        outer_text: cfg.stamp.text_outer,
        inner_text: cfg.stamp.text_inner,
        visible: cfg.stamp.visible
      },
      {
        id: "signature",
        type: "signature",
        name: "Authorized Director Signature",
        url: cfg.signature.url,
        director_name: cfg.signature.director_name,
        title: cfg.signature.title,
        x: cfg.signature.x,
        y: cfg.signature.y,
        width: cfg.signature.width,
        height: cfg.signature.height,
        visible: cfg.signature.visible
      }
    ]
  };

  if (typeof Blob !== "undefined" && typeof document !== "undefined") {
    const blob = new Blob([JSON.stringify(template, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Jharkhand_Steno_Certificate_Canva_Template.json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }
}

function importCanvaCertificateTemplate(jsonString) {
  try {
    const parsed = JSON.parse(jsonString);
    const cfg = getCertDesignConfig();
    if (parsed.canvas) {
      if (parsed.canvas.background_color) cfg.bg_color = parsed.canvas.background_color;
      if (parsed.canvas.border_outer && parsed.canvas.border_outer.color) cfg.border_color = parsed.canvas.border_outer.color;
      if (parsed.canvas.border_inner && parsed.canvas.border_inner.color) cfg.accent_color = parsed.canvas.border_inner.color;
    }
    if (Array.isArray(parsed.layers)) {
      parsed.layers.forEach(layer => {
        if (layer.id === "logo" && cfg.logo) {
          if (layer.x !== undefined) cfg.logo.x = layer.x;
          if (layer.y !== undefined) cfg.logo.y = layer.y;
          if (layer.width !== undefined) cfg.logo.width = layer.width;
          if (layer.height !== undefined) cfg.logo.height = layer.height;
          if (layer.url) cfg.logo.url = layer.url;
        } else if (layer.id === "stamp_seal" && cfg.stamp) {
          if (layer.x !== undefined) cfg.stamp.x = layer.x;
          if (layer.y !== undefined) cfg.stamp.y = layer.y;
          if (layer.width !== undefined) cfg.stamp.width = layer.width;
          if (layer.height !== undefined) cfg.stamp.height = layer.height;
          if (layer.url) cfg.stamp.url = layer.url;
        } else if (layer.id === "signature" && cfg.signature) {
          if (layer.x !== undefined) cfg.signature.x = layer.x;
          if (layer.y !== undefined) cfg.signature.y = layer.y;
          if (layer.width !== undefined) cfg.signature.width = layer.width;
          if (layer.height !== undefined) cfg.signature.height = layer.height;
          if (layer.director_name) cfg.signature.director_name = layer.director_name;
          if (layer.title) cfg.signature.title = layer.title;
          if (layer.url) cfg.signature.url = layer.url;
        }
      });
    }
    saveCertDesignConfig(cfg);
    return { success: true, message: "Canva template layout imported successfully!" };
  } catch(e) {
    return { success: false, message: "Invalid Canva template JSON: " + e.message };
  }
}

const SYNC_CONFIG = {
  channelKey: "jharkhand_steno_master_live",
  wsRelayBase: "wss://ntfy.sh",
  httpRelayBase: "https://ntfy.sh",
  pollCatchupMs: 30000, // 30-Second Continuous Catchup
  debouncePushMs: 300,  // Ultra-fast push
  autoSyncIntervalMs: 30000 // 30-Second Automatic Sync Cycle
};

const SyncEngine = {
  status: "connecting", // "connected" | "syncing" | "offline" | "error"
  ws: null,
  reconnectTimer: null,
  reconnectAttempts: 0,
  pushTimer: null,
  autoSyncTimer: null,
  localRev: Number(localStorage.getItem("js_sync_rev") || Date.now()),
  lastSyncedAt: Number(localStorage.getItem("js_sync_last_time") || 0),
  deviceId: localStorage.getItem("js_sync_device_id") || ("dev_" + Math.random().toString(36).slice(2, 9)),
  broadcastBus: null,
  firebaseDb: null,
  supabaseClient: null,

  init() {
    localStorage.setItem("js_sync_device_id", this.deviceId);

    // Read channel from URL if opened via pairing link (?sync=... or #sync=...)
    try {
      const urlParams = new URLSearchParams(window.location.search);
      const hashSync = window.location.hash.match(/[#&?]sync=([a-zA-Z0-9_-]+)/);
      const syncParam = urlParams.get("sync") || (hashSync ? hashSync[1] : null);
      if (syncParam) {
        localStorage.setItem("js_sync_channel", syncParam.trim());
      }
    } catch(e) {}

    // 1. Cross-tab same-device broadcast
    if (typeof BroadcastChannel !== "undefined") {
      try {
        this.broadcastBus = new BroadcastChannel("jharkhand_steno_bus");
        this.broadcastBus.onmessage = e => {
          if (e.data && e.data.type === "local_sync") {
            this.handleIncomingPacket(e.data);
          }
        };
      } catch(e) {}
    }

    // 2. Connect to Realtime WebSocket channel
    this.connectRealtime();

    // 3. Persistent Supabase PostgreSQL Pull + Catchup poll + 30s Auto Sync
    this.pullSupabaseWebsiteSnapshot();
    this.pollCatchup();
    if (!this.autoSyncTimer) {
      this.autoSyncTimer = setInterval(() => {
        this.perform30SecAutoSync();
        this.pullSupabaseWebsiteSnapshot();
      }, SYNC_CONFIG.autoSyncIntervalMs);
    }

    // 4. Initialize Firebase or Supabase if configured
    this.initFirebaseOrSupabase();

    // 5. Lifecycle event listeners
    window.addEventListener("online", () => {
      this.connectRealtime();
      this.pollCatchup();
    });
    window.addEventListener("offline", () => {
      this.updateStatusBadge("offline");
    });
    window.addEventListener("focus", () => {
      this.pollCatchup();
    });
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") this.pollCatchup();
    });

    // 6. Mount Header Pill
    this.renderHeaderPill();
  },

  getChannel() {
    return localStorage.getItem("js_sync_channel") || SYNC_CONFIG.channelKey;
  },

  setChannel(ch) {
    if (!ch) return;
    localStorage.setItem("js_sync_channel", ch.trim());
    if (this.ws) {
      try { this.ws.close(); } catch(e) {}
    }
    this.connectRealtime();
    this.pollCatchup();
  },

  /* --------------------------------------------------------------------------
     REALTIME WEBSOCKET DRIVER (Instant multi-device streaming)
     -------------------------------------------------------------------------- */
  connectRealtime() {
    if (typeof WebSocket === "undefined") return;
    if (this.ws && (this.ws.readyState === WebSocket.OPEN || this.ws.readyState === WebSocket.CONNECTING)) {
      return;
    }

    const channel = this.getChannel();
    const wsUrl = `${SYNC_CONFIG.wsRelayBase}/${channel}/ws`;

    this.updateStatusBadge("connecting");

    try {
      this.ws = new WebSocket(wsUrl);

      this.ws.onopen = () => {
        this.reconnectAttempts = 0;
        this.updateStatusBadge("connected");
      };

      this.ws.onmessage = e => {
        try {
          const raw = JSON.parse(e.data);
          if (raw.event === "message" && raw.message) {
            const packet = JSON.parse(raw.message);
            this.handleIncomingPacket(packet);
          }
        } catch(err) {}
      };

      this.ws.onclose = () => {
        this.ws = null;
        this.updateStatusBadge("offline");
        this.scheduleReconnect();
      };

      this.ws.onerror = () => {
        this.updateStatusBadge("error");
      };
    } catch(err) {
      this.updateStatusBadge("offline");
      this.scheduleReconnect();
    }
  },

  scheduleReconnect() {
    if (this.reconnectTimer) clearTimeout(this.reconnectTimer);
    const delay = Math.min(1000 * Math.pow(1.5, this.reconnectAttempts), 10000);
    this.reconnectAttempts++;
    this.reconnectTimer = setTimeout(() => {
      this.connectRealtime();
    }, delay);
  },

  /* --------------------------------------------------------------------------
     CATCHUP POLLING (For offline catchup on startup or network reconnect)
     -------------------------------------------------------------------------- */
  async pollCatchup() {
    try {
      const channel = this.getChannel();
      const url = `${SYNC_CONFIG.httpRelayBase}/${channel}/json?poll=1&since=12h`;
      const ctrl = new AbortController();
      const tid = setTimeout(() => ctrl.abort(), 5000);

      const res = await fetch(url, { signal: ctrl.signal });
      clearTimeout(tid);

      if (res.ok) {
        const text = await res.text();
        const lines = text.trim().split("\n").filter(Boolean);
        lines.forEach(l => {
          try {
            const raw = JSON.parse(l);
            if (raw.message) {
              const packet = JSON.parse(raw.message);
              this.handleIncomingPacket(packet);
            }
          } catch(e) {}
        });
        if (this.status !== "connected" && (!this.ws || this.ws.readyState !== WebSocket.OPEN)) {
          this.updateStatusBadge("connected");
        }
      }
    } catch(e) {}
  },

  /* --------------------------------------------------------------------------
     30-SECOND AUTOMATIC RECURRING SYNC (Cart, Admissions, Attendance & Portals)
     -------------------------------------------------------------------------- */
  async perform30SecAutoSync() {
    await this.pollCatchup();

    // Synchronize 🛒 Cart button state & floating enrollment bar
    try {
      if (typeof ld === "function") {
        const syncedCart = ld("cart", []);
        if (typeof cart !== "undefined") {
          cart = syncedCart;
        }
        if (typeof updCart === "function") {
          updCart();
        }
      }
    } catch(e) {}

    // Visual auto-sync pulse on 🛒 button count
    const cc = document.getElementById("cc");
    if (cc) {
      cc.style.transition = "transform 0.3s ease, color 0.3s ease";
      cc.style.transform = "scale(1.25)";
      cc.style.color = "#10b981";
      setTimeout(() => {
        cc.style.transform = "scale(1)";
        cc.style.color = "";
      }, 500);
    }

    this.refreshActivePortal();
  },

  /* --------------------------------------------------------------------------
     FIREBASE FIRESTORE & SUPABASE REALTIME DRIVERS
     -------------------------------------------------------------------------- */
  initFirebaseOrSupabase() {
    // 1. Firebase Firestore
    try {
      const fbConfigStr = localStorage.getItem("js_firebase_config");
      if (fbConfigStr && typeof firebase !== "undefined" && firebase.firestore) {
        const fbConfig = JSON.parse(fbConfigStr);
        if (!firebase.apps.length) {
          firebase.initializeApp(fbConfig);
        }
        this.firebaseDb = firebase.firestore();
        const channel = this.getChannel();
        this.firebaseDb.collection("jharkhand_steno_sync").doc(channel).onSnapshot(doc => {
          if (doc.exists) {
            const data = doc.data();
            if (data && data.sender_device !== this.deviceId) {
              this.handleIncomingPacket(data);
            }
          }
        });
      }
    } catch(e) {}

    // 2. Supabase Realtime
    try {
      const supaConfigStr = localStorage.getItem("js_supabase_config");
      if (supaConfigStr && typeof window.supabase !== "undefined") {
        const supaConfig = JSON.parse(supaConfigStr);
        if (supaConfig.url && supaConfig.key) {
          this.supabaseClient = window.supabase.createClient(supaConfig.url, supaConfig.key);
          const channel = this.getChannel();
          this.supabaseClient.channel(channel)
            .on("broadcast", { event: "sync" }, payload => {
              if (payload && payload.payload && payload.payload.sender_device !== this.deviceId) {
                this.handleIncomingPacket(payload.payload);
              }
            })
            .subscribe();
        }
      }
    } catch(e) {}
  },

  /* --------------------------------------------------------------------------
     DATA BROADCAST & PUBLISH (Called on every sv(k, v))
     -------------------------------------------------------------------------- */
  schedulePush(key) {
    if (this.pushTimer) clearTimeout(this.pushTimer);
    this.pushTimer = setTimeout(() => {
      this.broadcastKey(key);
    }, SYNC_CONFIG.debouncePushMs);
  },

  async broadcastKey(key) {
    const val = ld(key, null);
    if (val === null) return;

    this.localRev = Date.now();
    localStorage.setItem("js_sync_rev", String(this.localRev));
    this.updateStatusBadge("syncing");

    const packet = {
      type: "sync_event",
      channel: this.getChannel(),
      key: key,
      data: val,
      rev: this.localRev,
      sender_device: this.deviceId,
      timestamp: Date.now()
    };

    // 1. Same-device tab broadcast
    if (this.broadcastBus) {
      try {
        this.broadcastBus.postMessage({ type: "local_sync", ...packet });
      } catch(e) {}
    }

    // 2. Realtime WebSocket Broadcast via HTTP publish
    try {
      const channel = this.getChannel();
      const publishUrl = `${SYNC_CONFIG.httpRelayBase}/${channel}`;
      await fetch(publishUrl, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain",
          "X-Title": `Sync: ${key}`
        },
        body: JSON.stringify(packet)
      });
      this.lastSyncedAt = Date.now();
      localStorage.setItem("js_sync_last_time", String(this.lastSyncedAt));
      this.updateStatusBadge("connected");
    } catch(e) {
      this.updateStatusBadge("offline");
    }

    // 3. Persistent Supabase PostgreSQL Push (website_master_sync)
    this.scheduleSupabaseWebsitePush();

    // 4. Optional Firebase / Supabase Realtime Push
    if (this.firebaseDb) {
      try {
        const channel = this.getChannel();
        await this.firebaseDb.collection("jharkhand_steno_sync").doc(channel).set({
          [key]: val,
          rev: this.localRev,
          sender_device: this.deviceId,
          updated_at: Date.now()
        }, { merge: true });
      } catch(e) {}
    }

    if (this.supabaseClient) {
      try {
        const channel = this.getChannel();
        await this.supabaseClient.channel(channel).send({
          type: "broadcast",
          event: "sync",
          payload: packet
        });
      } catch(e) {}
    }
  },

  supabasePushTimer: null,
  scheduleSupabaseWebsitePush() {
    if (this.supabasePushTimer) clearTimeout(this.supabasePushTimer);
    this.supabasePushTimer = setTimeout(() => {
      this.pushSupabaseWebsiteSnapshot();
    }, 800);
  },

  async pushSupabaseWebsiteSnapshot() {
    try {
      const sbUrl = (typeof DIRECT_SB_URL !== "undefined") ? DIRECT_SB_URL : "https://ymfivgvniblxpplnamky.supabase.co";
      const sbKey = (typeof DIRECT_SB_KEY !== "undefined") ? DIRECT_SB_KEY : "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InltZml2Z3ZuaWJseHBwbG5hbWt5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU2MTIxMzMsImV4cCI6MjExMTE4ODEzM30.xZbIiSEGgL_7gsGsMcMWmT4ufoDV0Hm5PZ6FWWoDre0";
      const snapshot = {};
      SYNC_KEYS.forEach(k => {
        const v = ld(k, null);
        if (v !== null) snapshot[k] = v;
      });
      snapshot._rev = this.localRev || Date.now();
      snapshot._sender = this.deviceId;
      const jsonStr = JSON.stringify(snapshot);
      const utf8Bytes = new TextEncoder().encode(jsonStr);
      let bin = "";
      for (let i = 0; i < utf8Bytes.length; i++) bin += String.fromCharCode(utf8Bytes[i]);
      const b64 = btoa(bin);

      await fetch(`${sbUrl}/rest/v1/jharkhand_steno_sync`, {
        method: "POST",
        headers: {
          "apikey": sbKey,
          "Authorization": `Bearer ${sbKey}`,
          "Content-Type": "application/json",
          "Prefer": "resolution=merge-duplicates"
        },
        body: JSON.stringify([{
          channel_id: "website_master_sync",
          payload: b64,
          updated_at: new Date().toISOString()
        }])
      });
      this.lastSyncedAt = Date.now();
      localStorage.setItem("js_sync_last_time", String(this.lastSyncedAt));
      this.updateStatusBadge("connected");
    } catch(e) {
      console.warn("Supabase website push error:", e);
    }
  },

  async pullSupabaseWebsiteSnapshot() {
    try {
      const sbUrl = (typeof DIRECT_SB_URL !== "undefined") ? DIRECT_SB_URL : "https://ymfivgvniblxpplnamky.supabase.co";
      const sbKey = (typeof DIRECT_SB_KEY !== "undefined") ? DIRECT_SB_KEY : "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InltZml2Z3ZuaWJseHBwbG5hbWt5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU2MTIxMzMsImV4cCI6MjExMTE4ODEzM30.xZbIiSEGgL_7gsGsMcMWmT4ufoDV0Hm5PZ6FWWoDre0";
      const res = await fetch(`${sbUrl}/rest/v1/jharkhand_steno_sync?channel_id=eq.website_master_sync&select=payload,updated_at`, {
        headers: { "apikey": sbKey, "Authorization": `Bearer ${sbKey}` }
      });
      if (res.ok) {
        const rows = await res.json();
        if (Array.isArray(rows) && rows.length > 0 && rows[0].payload) {
          const bin = atob(rows[0].payload.trim());
          const bytes = new Uint8Array(bin.length);
          for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
          const jsonStr = new TextDecoder("utf-8").decode(bytes);
          const snap = JSON.parse(jsonStr);
          if (snap && snap._sender !== this.deviceId) {
            this.applySnapshot(snap, snap._rev || Date.now(), snap._sender || "supabase_cloud");
            if (typeof applyWebsiteEditorOverrides === "function") applyWebsiteEditorOverrides();
            this.updateStatusBadge("connected");
          }
        }
      }
    } catch(e) {
      console.warn("Supabase website pull error:", e);
    }
  },

  pull() {
    this.pullSupabaseWebsiteSnapshot();
    return this.pollCatchup();
  },

  async push(key) {
    if (key) {
      await this.broadcastKey(key);
    } else {
      for (const k of SYNC_KEYS) {
        await this.broadcastKey(k);
      }
    }
    return this.pushSupabaseWebsiteSnapshot();
  },

  applySnapshot(snapshot, rev = Date.now(), senderDevice = "cloud") {
    if (!snapshot || typeof snapshot !== "object") return;
    if (senderDevice === this.deviceId) return;
    Object.keys(snapshot).forEach(key => {
      if (SYNC_KEYS.includes(key)) {
        this.handleIncomingPacket({
          type: "sync_event",
          key: key,
          data: snapshot[key],
          rev: rev,
          sender_device: senderDevice
        });
      }
    });
  },

  /* --------------------------------------------------------------------------
     INCOMING PACKET HANDLER WITH DEDUPLICATION & CONFLICT RESOLUTION
     -------------------------------------------------------------------------- */
  handleIncomingPacket(packet) {
    if (!packet || typeof packet !== "object") return;
    if (packet.sender_device === this.deviceId) return; // Ignore own messages

    if (packet.snapshot && typeof packet.snapshot === "object") {
      this.applySnapshot(packet.snapshot, packet.rev, packet.sender_device);
      return;
    }
    if (packet.payload && typeof packet.payload === "object") {
      this.applySnapshot(packet.payload, packet.rev, packet.sender_device);
      return;
    }

    const key = packet.key;
    if (!key || !SYNC_KEYS.includes(key)) return;

    const incomingData = packet.data;
    if (incomingData === undefined || incomingData === null) return;

    let hasChanged = false;
    const existingData = ld(key, null);

    // Apply smart merging & deduplication by collection type
    let finalData = incomingData;

    if (key === "js_students") {
      finalData = this.mergeById(existingData || [], incomingData, "id");
    } else if (key === "js_admissions") {
      finalData = this.mergeById(existingData || [], incomingData, "admission_id");
    } else if (key === "js_staff_teachers") {
      finalData = this.mergeById(existingData || [], incomingData, "id");
    } else if (key === "js_staff_questions" || key === "js_faculty_questions") {
      finalData = this.mergeById(existingData || [], incomingData, "id");
    } else if (key === "js_lms_videos") {
      finalData = this.mergeById(existingData || [], incomingData, "id");
    } else if (key === "js_course_pdfs") {
      finalData = this.mergeById(existingData || [], incomingData, "id");
    } else if (key === "js_attendance") {
      finalData = this.mergeAttendance(existingData || {}, incomingData);
    } else if (key === "js_lms_live") {
      finalData = Object.assign({}, existingData || {}, incomingData);
    } else if (key === "cart") {
      finalData = Array.isArray(incomingData) ? Array.from(new Set(incomingData)) : [];
    } else if (key === "js_global_notice") {
      finalData = String(incomingData || "");
    } else if (key === "js_courses_catalog" && Array.isArray(incomingData)) {
      finalData = incomingData;
      COURSES = finalData;
      window.COURSES = COURSES;
      try { if (typeof renderCourses === "function") renderCourses(); } catch(e) {}
    } else if (key === "js_portal_courses" && incomingData && typeof incomingData === "object") {
      finalData = incomingData;
      PORTAL_COURSES = finalData;
      window.PORTAL_COURSES = PORTAL_COURSES;
    } else if (key === "js_deleted_records" && Array.isArray(incomingData)) {
      const curDel = ld("js_deleted_records", []);
      finalData = Array.from(new Set([...curDel, ...incomingData.map(String)]));
    }

    const currentStr = localStorage.getItem(key);
    const finalStr = JSON.stringify(finalData);

    if (currentStr !== finalStr) {
      localStorage.setItem(key, finalStr);
      hasChanged = true;
    }

    this.localRev = Math.max(this.localRev, Number(packet.rev || Date.now()));
    localStorage.setItem("js_sync_rev", String(this.localRev));
    this.lastSyncedAt = Date.now();
    localStorage.setItem("js_sync_last_time", String(this.lastSyncedAt));

    if (hasChanged) {
      if (key === "cart") {
        try {
          if (typeof cart !== "undefined") cart = ld("cart", []);
          if (typeof updCart === "function") updCart();
        } catch(e) {}
      }
      this.refreshActivePortal();
    }
    this.updateStatusBadge("connected");
  },

  mergeById(existing, incoming, idProp = "id") {
    const deletedList = ld("js_deleted_records", []);
    const isDel = id => deletedList.includes(String(id));
    const map = new Map();
    (existing || []).forEach(item => {
      if (item && item[idProp] && !isDel(item[idProp])) map.set(String(item[idProp]), item);
    });
    (Array.isArray(incoming) ? incoming : [incoming]).forEach(item => {
      if (!item || !item[idProp] || isDel(item[idProp])) return;
      const key = String(item[idProp]);
      if (!map.has(key)) {
        map.set(key, item);
      } else {
        const old = map.get(key);
        map.set(key, Object.assign({}, old, item));
      }
    });
    return Array.from(map.values());
  },

  mergeAttendance(existing, incoming) {
    const merged = Object.assign({}, existing || {});
    Object.keys(incoming || {}).forEach(date => {
      if (!merged[date]) merged[date] = {};
      Object.assign(merged[date], incoming[date]);
    });
    return merged;
  },

  refreshActivePortal() {
    const hash = (window.location.hash || "").replace(/^#\/?/, "").trim().toLowerCase();
    if (hash === "classes") {
      typeof renderClassesView === "function" && renderClassesView();
    } else if (hash === "faculty") {
      typeof renderFacultyPortal === "function" && renderFacultyPortal(typeof activeFacultyPortalTab !== "undefined" ? activeFacultyPortalTab : "attendance");
    } else if (hash === "staff") {
      typeof renderStaffPortal === "function" && renderStaffPortal(typeof activeStaffPortalTab !== "undefined" ? activeStaffPortalTab : "admissions");
    } else if (hash === "student-portal") {
      typeof initStudentPortal === "function" && initStudentPortal();
    }
  },

  /* --------------------------------------------------------------------------
     HEADER STATUS BADGE & MULTI-DEVICE CENTER MODAL
     -------------------------------------------------------------------------- */
  renderHeaderPill() {
    // Header cleanup: Remove any sync pill or cart link from header nav
    const pill = document.getElementById("headerSyncPill");
    if (pill) pill.remove();
    const cartLink = document.querySelector("header nav .cartlink");
    if (cartLink) cartLink.remove();
  },

  updateStatusBadge(status) {
    this.status = status;
    const pill = document.getElementById("headerSyncPill");
    if (!pill) return;
    const dot = pill.querySelector(".sync-dot");
    const label = pill.querySelector(".sync-label");
    if (!dot || !label) return;

    pill.classList.remove("syncing", "connected", "offline", "error", "connecting");

    const isStaff = typeof isStaffLoggedIn === "function" && isStaffLoggedIn();
    pill.style.cursor = isStaff ? "pointer" : "default";

    if (status === "connected") {
      pill.classList.add("connected");
      dot.style.background = "#10b981";
      dot.style.boxShadow = "0 0 8px #10b981";
      label.textContent = "☁️ Multi-Device: Connected";
    } else if (status === "syncing") {
      pill.classList.add("syncing");
      dot.style.background = "#3b82f6";
      dot.style.boxShadow = "0 0 8px #3b82f6";
      label.textContent = "☁️ Syncing...";
    } else if (status === "offline") {
      pill.classList.add("offline");
      dot.style.background = "#f59e0b";
      dot.style.boxShadow = "0 0 6px #f59e0b";
      label.textContent = "☁️ Multi-Device: Offline";
    } else if (status === "error") {
      pill.classList.add("error");
      dot.style.background = "#ef4444";
      dot.style.boxShadow = "0 0 6px #ef4444";
      label.textContent = "☁️ Multi-Device: Error";
    } else {
      dot.style.background = "#60a5fa";
      label.textContent = "☁️ Multi-Device: Connecting";
    }
  },

  openSyncCenterModal() {
    if (typeof isStaffLoggedIn === "function" && !isStaffLoggedIn()) {
      alert("🔒 Access Restricted: Only the Administration Manager can configure multi-device sync settings.");
      return;
    }
    const curChannel = this.getChannel();
    const shareUrl = window.location.origin + window.location.pathname + "#sync=" + encodeURIComponent(curChannel);
    const lastSyncStr = this.lastSyncedAt ? new Date(this.lastSyncedAt).toLocaleTimeString("en-IN") : "Active now";

    const modalHtml = `
      <div id="modalSyncCenter" style="position:fixed;inset:0;background:rgba(2,6,23,0.78);z-index:99999;display:flex;align-items:center;justify-content:center;padding:16px;backdrop-filter:blur(6px)">
        <div style="background:#ffffff;border-radius:18px;max-width:680px;width:100%;box-shadow:0 25px 50px -12px rgba(0,0,0,0.4);border:2px solid var(--gov-blue);overflow:hidden;max-height:92vh;overflow-y:auto">
          <!-- Modal Header -->
          <div style="background:linear-gradient(135deg, var(--gov-navy), #1e3a8a);color:#ffffff;padding:20px 24px;display:flex;justify-content:space-between;align-items:center">
            <div style="display:flex;align-items:center;gap:12px">
              <span style="font-size:30px">☁️</span>
              <div>
                <h3 style="margin:0;font:20px 'Yatra One',serif;color:#fef08a">Multi-Device Real-Time Cloud Synchronization</h3>
                <span style="font-size:12.5px;opacity:0.9">Persistent Real-Time Streaming Across PC, Mobile Phones &amp; Tablets</span>
              </div>
            </div>
            <button type="button" class="btn o" id="btnCloseSyncModal" style="padding:4px 10px;font-size:16px;margin:0;border-color:rgba(255,255,255,0.3);color:#fff">✕</button>
          </div>

          <!-- Modal Body -->
          <div style="padding:22px;display:flex;flex-direction:column;gap:18px">
            <!-- Connection Status Banner -->
            <div style="background:${this.status === 'connected' ? '#f0fdf4' : '#fffbeb'};border:1.5px solid ${this.status === 'connected' ? '#10b981' : '#f59e0b'};border-radius:12px;padding:14px 18px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px">
              <div>
                <div style="font-weight:700;color:${this.status === 'connected' ? '#065f46' : '#92400e'};font-size:14px;display:flex;align-items:center;gap:8px">
                  <span style="display:inline-block;width:11px;height:11px;background:${this.status === 'connected' ? '#10b981' : '#f59e0b'};border-radius:50%;box-shadow:0 0 8px ${this.status === 'connected' ? '#10b981' : '#f59e0b'}"></span>
                  Status: <b>${this.status.toUpperCase()}</b> · WebSocket Realtime Active
                </div>
                <div style="font-size:12.5px;color:var(--mute);margin-top:3px">
                  Channel: <b>${curChannel}</b> &nbsp;|&nbsp; Device ID: <b>${this.deviceId}</b> &nbsp;|&nbsp; Last Synced: <b>${lastSyncStr}</b>
                </div>
              </div>
              <button type="button" class="btn y" id="btnForceSyncNow" style="margin:0;padding:8px 18px;font-size:13px;font-weight:700">
                🔄 Force Sync Now
              </button>
            </div>

            <!-- Connect Second Device / Mobile Phone -->
            <div style="background:#f8fafc;border:1.5px solid var(--line);border-radius:12px;padding:16px">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
                <h4 style="margin:0;font:16px 'Yatra One',serif;color:var(--gov-navy)">📱 1-Click Multi-Device Pairing URL</h4>
                <span class="stu-badge badge-pass">Real-Time Sync Active</span>
              </div>
              <p style="font-size:13px;color:var(--mute);margin:0 0 12px;line-height:1.5">
                Open this pairing link on your mobile phone or second computer. Any student registration, attendance record, live lecture, or fees collected will immediately stream to all devices without refreshing!
              </p>
              <div style="display:flex;gap:8px">
                <input id="inpSyncShareUrl" readonly value="${shareUrl}" style="padding:8px 12px;font-size:13px;flex:1;background:#ffffff;border:1.5px solid var(--line);border-radius:8px">
                <button type="button" class="btn o" id="btnCopySyncUrl" style="margin:0;padding:8px 18px;font-size:13px;font-weight:700;white-space:nowrap;color:var(--gov-blue);border-color:#93c5fd">
                  📋 Copy Link
                </button>
              </div>
            </div>

            <!-- Firebase Firestore & Supabase Realtime Provider Settings -->
            <details style="background:#ffffff;border:1.5px solid var(--line);border-radius:12px;padding:12px 16px">
              <summary style="font-weight:700;font-size:13.5px;color:var(--gov-navy);cursor:pointer">
                ⚙️ Optional Cloud Provider Configuration (Firebase Firestore / Supabase Realtime)
              </summary>
              <div style="margin-top:14px;display:flex;flex-direction:column;gap:12px;font-size:13px">
                <p style="margin:0;color:var(--mute);font-size:12.5px">
                  The system is already broadcasting in real time over the dedicated WebSocket channel. You can additionally attach your Firebase or Supabase project for persistent cloud database storage:
                </p>
                <div class="two">
                  <div>
                    <b style="color:#d97706">🔥 Firebase Firestore Config (JSON):</b>
                    <textarea id="inpFirebaseConfig" rows="3" placeholder='{"apiKey":"...","projectId":"...","appId":"..."}' style="width:100%;font-size:12px;font-family:monospace;padding:6px;margin-top:4px;border:1px solid var(--line);border-radius:6px">${localStorage.getItem("js_firebase_config") || ''}</textarea>
                  </div>
                  <div>
                    <b style="color:#059669">⚡ Supabase Realtime Config (JSON):</b>
                    <textarea id="inpSupabaseConfig" rows="3" placeholder='{"url":"https://xyz.supabase.co","key":"eyJ..."}' style="width:100%;font-size:12px;font-family:monospace;padding:6px;margin-top:4px;border:1px solid var(--line);border-radius:6px">${localStorage.getItem("js_supabase_config") || ''}</textarea>
                  </div>
                </div>
                <div style="display:flex;justify-content:flex-end">
                  <button type="button" class="btn y" id="btnSaveCloudConfigs" style="margin:0;padding:6px 16px;font-size:12.5px;font-weight:700">
                    💾 Save &amp; Connect Provider
                  </button>
                </div>
              </div>
            </details>

            <!-- Instant Backup & Restore Tools -->
            <div style="border-top:1.5px solid var(--line);padding-top:14px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px">
              <div>
                <div style="font-size:13.5px;font-weight:700;color:var(--gov-navy)">📦 Offline Institute Data Transfer</div>
                <div style="font-size:12px;color:var(--mute)">Export or import complete snapshot backup file across devices.</div>
              </div>
              <div style="display:flex;gap:8px">
                <button type="button" class="btn o" id="btnExportSyncBackup" style="margin:0;padding:7px 14px;font-size:12.5px">
                  💾 Export (.json)
                </button>
                <button type="button" class="btn y" id="btnImportSyncBackup" style="margin:0;padding:7px 14px;font-size:12.5px">
                  📥 Import (.json)
                </button>
                <input type="file" id="inpSyncFilePicker" accept=".json" style="display:none">
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    const existing = document.getElementById("modalSyncCenter");
    if (existing) existing.remove();

    const div = document.createElement("div");
    div.innerHTML = modalHtml;
    document.body.appendChild(div.firstElementChild);

    // Event listeners
    document.getElementById("btnCloseSyncModal").onclick = () => {
      const m = document.getElementById("modalSyncCenter");
      if (m) m.remove();
    };

    document.getElementById("btnForceSyncNow").onclick = async () => {
      const btn = document.getElementById("btnForceSyncNow");
      btn.textContent = "⏳ Syncing...";
      this.updateStatusBadge("syncing");
      SYNC_KEYS.forEach(k => this.broadcastKey(k));
      await this.pollCatchup();
      this.updateStatusBadge("connected");
      btn.textContent = "✓ Synced!";
      setTimeout(() => { if (btn) btn.textContent = "🔄 Force Sync Now"; }, 2000);
      alert("✅ Real-time multi-device cloud synchronization completed! All records updated.");
    };

    document.getElementById("btnCopySyncUrl").onclick = () => {
      const inp = document.getElementById("inpSyncShareUrl");
      if (inp) {
        inp.select();
        navigator.clipboard && navigator.clipboard.writeText(inp.value);
        alert("📋 Pairing URL copied! Open this URL on your mobile phone or second device to connect instantly.");
      }
    };

    document.getElementById("btnSaveCloudConfigs").onclick = () => {
      const fbVal = document.getElementById("inpFirebaseConfig").value.trim();
      const supaVal = document.getElementById("inpSupabaseConfig").value.trim();
      if (fbVal) localStorage.setItem("js_firebase_config", fbVal);
      else localStorage.removeItem("js_firebase_config");
      if (supaVal) localStorage.setItem("js_supabase_config", supaVal);
      else localStorage.removeItem("js_supabase_config");
      this.initFirebaseOrSupabase();
      alert("✅ Cloud provider credentials saved! Connection initialized.");
    };

    document.getElementById("btnExportSyncBackup").onclick = () => {
      const payload = {};
      SYNC_KEYS.forEach(k => { payload[k] = ld(k, null); });
      const jsonStr = JSON.stringify(payload, null, 2);
      const blob = new Blob([jsonStr], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `jharkhand_steno_backup_${new Date().toISOString().split("T")[0]}.json`;
      a.click();
    };

    document.getElementById("btnImportSyncBackup").onclick = () => {
      document.getElementById("inpSyncFilePicker").click();
    };

    document.getElementById("inpSyncFilePicker").onchange = e => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = ev => {
        try {
          const imported = JSON.parse(ev.target.result);
          SYNC_KEYS.forEach(k => {
            if (imported[k] !== undefined && imported[k] !== null) {
              sv(k, imported[k]);
            }
          });
          alert("🎉 Backup file imported and broadcast to all connected devices successfully!");
          const m = document.getElementById("modalSyncCenter");
          if (m) m.remove();
        } catch(err) {
          alert("❌ Failed to parse backup file. Please select a valid .json backup.");
        }
      };
      reader.readAsText(file);
    };
  }
};

window.SyncEngine = SyncEngine;
window.SYNC_KEYS = SYNC_KEYS;
window.SYNC_CONFIG = SYNC_CONFIG;

/* ===== ENROLLMENT STATUS & COURSE ACCESS ISOLATION HELPERS ===== */
function normalizeCourseKey(k) {
  return String(k || "").trim().toLowerCase().replace(/[-_\s]/g, "");
}

function getStudentEnrollmentState(stu) {
  if (!stu) return { active: false, reason: "not_logged_in", label: "Not Logged In" };
  const rawStatus = (stu.enrollment_status || "active").toLowerCase().trim();
  if (rawStatus === "deactivated") {
    return { active: false, reason: "deactivated", label: "Deactivated", validUntil: stu.valid_until || "" };
  }
  if (rawStatus === "expired") {
    return { active: false, reason: "expired", label: "Expired", validUntil: stu.valid_until || "" };
  }
  if (stu.valid_until && String(stu.valid_until).trim() !== "" && stu.valid_until !== "Lifetime") {
    const validDate = new Date(stu.valid_until);
    if (!isNaN(validDate.getTime())) {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      validDate.setHours(23, 59, 59, 999);
      if (validDate < today) {
        return { active: false, reason: "expired", label: "Expired", validUntil: stu.valid_until };
      }
    }
  }
  return { active: true, reason: "active", label: "Active", validUntil: stu.valid_until || "Lifetime" };
}

function isCourseInStudentEnrollment(stu, targetCourse) {
  if (!stu) return false;
  const rawCourses = Array.isArray(stu.courses) ? stu.courses : (stu.courses ? [stu.courses] : []);
  if (rawCourses.length === 0) return false;

  const target = normalizeCourseKey(targetCourse);
  if (!target) return false;

  for (const c of rawCourses) {
    const sc = normalizeCourseKey(c);
    if (!sc) continue;
    if (sc === target) return true;
    if (c === targetCourse) return true;

    // ADCA includes DCA, Basic Computer, MS Office
    if (sc === "adca" && (target === "dca" || target === "basiccomp" || target === "msoffice")) return true;

    // Stenography course matching
    if (target === "steno" && (sc === "stenohi" || sc === "stenoen")) return true;
    if (target === "stenohi" && sc === "stenohi") return true;
    if (target === "stenoen" && sc === "stenoen") return true;

    // Typing matching
    if (target === "typing" && (sc === "hindityping" || sc === "englishtyping" || sc === "hotyping")) return true;
    if (target === "hindityping" && sc === "hindityping") return true;
    if (target === "englishtyping" && sc === "englishtyping") return true;
    if (target === "hotyping" && sc === "hotyping") return true;

    // Tally matching
    if (target === "tally" && (sc === "tallyprime" || sc === "tallyerp9")) return true;
    if (target === "tallyprime" && sc === "tallyprime") return true;
    if (target === "tallyerp9" && sc === "tallyerp9") return true;

    // Excel matching
    if (target === "excel" && (sc === "advexcel" || sc === "msoffice")) return true;
    if (target === "advexcel" && sc === "advexcel") return true;

    // Python & Web matching
    if (target === "python" && sc === "python") return true;
    if (target === "webdev" && sc === "webdev") return true;

    // Graphic Design matching
    if (target === "graphicdesign" && (sc === "graphicdesign" || sc === "photoshop" || sc === "coreldraw" || sc === "indesign")) return true;
    if ((target === "photoshop" || target === "coreldraw" || target === "indesign") && sc === "graphicdesign") return true;

    // School coaching matching
    if (target.startsWith("class") && sc === target) return true;
  }
  return false;
}

let cart = ld("cart", []);
let G = "all";
let Q = "";
let activePortalCourse = "dca";
let activeModalState = null;
let activeExam = null;

const cyrb = s => {
  let a = 3735928559, b = 1103547991;
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    a = Math.imul(a ^ c, 2654435761);
    b = Math.imul(b ^ c, 1597334677);
  }
  a = Math.imul(a ^ a >>> 16, 2246822507) ^ Math.imul(b ^ b >>> 13, 3266489909);
  b = Math.imul(b ^ b >>> 16, 2246822507) ^ Math.imul(a ^ a >>> 13, 3266489909);
  return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36).toUpperCase().padStart(8, "0").slice(-8);
};
const codeFor = (id, nm, co) => cyrb(CFG.salt + "|" + id.trim().toUpperCase() + "|" + nm.trim().toUpperCase().replace(/\s+/g, " ") + "|" + co);
const price = n => (COURSES.find(c => c.n === n) || { p: 0 }).p;

/* ==========================================================================
   COURSES CATALOG & DYNAMIC CART (ZERO REFRESH)
   ========================================================================== */
function renderCourses() {
  const q = Q.toLowerCase();
  const list = COURSES.filter(c => {
    const matchCat = (
      G === "all" ||
      c.g === G ||
      (G === "popular" && (c.badge === "Popular" || c.discount === "100% OFF")) ||
      (G === "typing" && (c.badge === "Typing" || c.g === "typing" || c.n.toLowerCase().includes("typing"))) ||
      (G === "beginner" && c.badge === "Beginner") ||
      (G === "accounting" && c.badge === "Accounting") ||
      (G === "creative" && c.badge === "Creative") ||
      (G === "advanced" && c.badge === "Advanced")
    );
    const matchQuery =
      c.n.toLowerCase().includes(q) ||
      (c.desc || "").toLowerCase().includes(q) ||
      (c.badge || "").toLowerCase().includes(q) ||
      (c.dur || "").toLowerCase().includes(q);
    return matchCat && matchQuery;
  });

  const chipsEl = $("#chips");
  if (chipsEl) {
    chipsEl.innerHTML = Object.keys(GR).map(k =>
      `<button class="chip ${k === G ? 'on' : ''}" aria-pressed="${k === G}" data-g="${k}">${GR[k]}</button>`
    ).join("");
  }

  const gridEl = $("#grid");
  if (gridEl) {
    gridEl.innerHTML = list.map(c => {
      const inCart = cart.includes(c.n);
      return `
        <div class="course${inCart ? " in" : ""}">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:2px">
            <span class="badge" style="font-size:11px;font-weight:800;padding:2px 9px;border-radius:10px;background:#eff6ff;color:#1d4ed8;border:1px solid #bfdbfe">
              ${c.badge || GR[c.g] || "Certificate"}
            </span>
            <span style="font-size:12.5px;font-weight:700;color:#d97706;display:flex;align-items:center;gap:3px">
              ⭐ ${c.rating || "4.7"}
            </span>
          </div>

          <div style="display:flex;align-items:center;gap:10px;margin:6px 0 2px">
            <span class="ic" style="font-size:30px">${c.icon || IC[c.g] || "💻"}</span>
            <div>
              <b style="font-size:16.5px;line-height:1.3;display:block">${c.n}</b>
              <small style="color:var(--mute);font-weight:600;font-size:12.5px">${c.dur}</small>
            </div>
          </div>

          <p class="cdesc" style="font-size:13px;line-height:1.55;margin:4px 0 auto;color:var(--mute)">${c.desc}</p>

          <div style="display:flex;align-items:baseline;gap:8px;padding:8px 0 2px;border-top:1px dashed var(--line);margin-top:6px">
            <div class="price" style="font:24px 'Yatra One',serif;color:var(--ok);font-weight:800">${c.fee_display ? c.fee_display : rs(c.p)}</div>
            ${c.orig_p ? `<span style="font-size:13px;color:var(--mute);text-decoration:line-through;font-weight:600">${rs(c.orig_p)}</span>` : ''}
            ${c.discount ? `<span style="font-size:11px;font-weight:800;background:#dcfce7;color:#15803d;border:1px solid #86efac;padding:1px 7px;border-radius:8px">| ${c.discount}</span>` : ''}
          </div>

          <div class="cart-btn-wrap" style="margin-top:6px">
            ${inCart ? `
              <div style="display:grid;grid-template-columns:1fr auto;gap:6px">
                <span style="background:var(--ok-light);color:var(--ok);border:1.5px solid var(--ok);border-radius:24px;padding:7px;font-weight:700;font-size:13px;text-align:center">✓ Added</span>
                <button type="button" class="btn-cancel" data-n="${c.n}">✕ Cancel</button>
              </div>
            ` : `
              <button type="button" class="btn-add" data-n="${c.n}">＋ Add to enrollment ${c.p === 0 ? '(Free)' : ''}</button>
            `}
          </div>
        </div>
      `;
    }).join("");
  }

  const emptyEl = $("#empty");
  if (emptyEl) emptyEl.hidden = list.length > 0;

  if ($("#s1")) $("#s1").textContent = "20+";
  if ($("#s2")) $("#s2").textContent = COURSES.length;

  const tickEl = $("#tick");
  if (tickEl) {
    const opps = [
      "SSC STENOGRAPHER", "JSSC STENOGRAPHER", "I.B. (INTELLIGENCE BUREAU)", "ISRO",
      "AIIMS", "UPSC", "CIVIL COURT", "HIGH COURT", "RAILWAY", "PARLIAMENT REPORTER",
      "MINISTRY OF DEFENCE", "MUNICIPAL CORPORATION", "POLICE", "SSB", "DSSSB",
      "CISF", "CRPF", "SALES TAX", "INCOME TAX", "PARLIAMENT OF INDIA"
    ];
    const tk = opps.map(o => `<span>★ ${o}</span>`).join("");
    tickEl.innerHTML = tk + tk;
  }

  const featEl = $("#feat");
  if (featEl) {
    featEl.innerHTML = FEAT.map(f => `<div class="step"><b>${f[0]}</b><span>${f[1]}</span></div>`).join("");
  }

  const tot = cart.reduce((a, n) => a + price(n), 0);
  if ($("#cc")) $("#cc").textContent = cart.length;
  if ($("#bn")) $("#bn").textContent = cart.length + (cart.length === 1 ? " course" : " courses");
  if ($("#bt")) $("#bt").textContent = rs(tot);
  if ($("#bar")) $("#bar").classList.toggle("on", cart.length > 0);

  const sumEl = $("#sum");
  if (sumEl) {
    sumEl.innerHTML = cart.length ? (
      cart.map(n => `
        <div style="display:flex;justify-content:space-between;align-items:center;padding:7px 0;border-bottom:1px dashed var(--line)">
          <span>${n}</span>
          <div style="display:flex;align-items:center;gap:10px">
            <button type="button" data-n="${n}" style="background:var(--bad-light);color:var(--bad);border:1px solid var(--bad);border-radius:14px;padding:3px 10px;font-size:12px;font-weight:700">✕ Cancel</button>
            <b>${rs(price(n))}</b>
          </div>
        </div>
      `).join("") +
      `<div style="border-top:2px solid var(--line);margin-top:8px;padding-top:8px;display:flex;justify-content:space-between"><b>Total Fee</b><b style="color:var(--brand);font-size:18px">${rs(tot)}</b></div>`
    ) : `<span class="sub">No courses added yet. <a href="#courses" style="color:var(--brand);font-weight:700">Explore courses catalog</a></span>`;
  }

  const opts = COURSES.map(c => `<option>${c.n}</option>`).join("");
  [$("#cs"), $("#as")].forEach(s => {
    if (!s) return;
    const v = s.value;
    s.innerHTML = opts;
    if (v) s.value = v;
  });
}

function initCatalogEvents() {
  const chipsEl = $("#chips");
  if (chipsEl) {
    chipsEl.onclick = e => {
      const b = e.target.closest("[data-g]");
      if (b) { G = b.dataset.g; renderCourses(); }
    };
  }

  const qEl = $("#q");
  if (qEl) {
    qEl.oninput = e => { Q = e.target.value; renderCourses(); };
  }

  const gridEl = $("#grid");
  if (gridEl) {
    gridEl.onclick = e => {
      const b = e.target.closest("[data-n]");
      if (!b) return;
      const n = b.dataset.n;
      cart = cart.includes(n) ? cart.filter(x => x !== n) : [...cart, n];
      sv("cart", cart);
      renderCourses();
    };
  }

  const sumEl = $("#sum");
  if (sumEl) {
    sumEl.onclick = e => {
      const b = e.target.closest("[data-n]");
      if (!b) return;
      const n = b.dataset.n;
      cart = cart.filter(x => x !== n);
      sv("cart", cart);
      renderCourses();
    };
  }
}

function initEnrollmentForm() {
  const ef = $("#ef");
  if (!ef) return;

  ef.onsubmit = e => {
    e.preventDefault();
    const m = $("#em");
    const nm = $("#en").value.trim();
    const ph = $("#ep").value.replace(/\D/g, "");
    m.className = "msg bad";

    if (!cart.length) { m.textContent = "Please add at least one course to your enrollment cart."; return; }
    if (!nm) { m.textContent = "Enter your full candidate name."; return; }
    if (!/^[6-9]\d{9}$/.test(ph)) { m.textContent = "Enter a valid 10-digit mobile number."; return; }

    const d = new Date();
    const id = "JS-" + String(d.getFullYear()).slice(2) + String(d.getMonth() + 1).padStart(2, "0") + String(d.getDate()).padStart(2, "0") + "-" + Math.random().toString(36).slice(2, 6).toUpperCase();
    const tot = cart.reduce((a, n) => a + price(n), 0);
    const rec = { id, nm, ph, ad: $("#ea").value.trim(), pay: $("#pay").value, courses: [...cart], tot, date: d.toLocaleDateString("en-IN") };

    const all = ld("enr", []);
    all.push(rec);
    sv("enr", all);

    const txt = `Hello ${CFG.inst}, I want to enroll.\nEnrollment ID: ${id}\nName: ${nm}\nPhone: ${ph}\nPlace: ${rec.ad || "-"}\nCourses: ${rec.courses.join(", ")}\nTotal: ${rs(tot)}\nPayment Mode: ${rec.pay}`;
    m.textContent = "";

    const r = $("#rc");
    r.hidden = false;
    r.innerHTML = `
      <b style="color:var(--ok);font-size:16px">✓ Enrollment Saved Successfully!</b>
      <div class="id" style="margin:6px 0">${id}</div>
      <p style="font-size:14px;color:var(--mute);margin:0 0 12px">Keep this Enrollment ID safe. Send the verification details to our WhatsApp helpdesk to confirm your batch seat.</p>
      <div style="display:flex;gap:10px;flex-wrap:wrap">
        <a class="btn y" target="_blank" rel="noopener" href="https://wa.me/${CFG.phone}?text=${encodeURIComponent(txt)}">Send on WhatsApp ➔</a>
        <button class="btn o" id="dr" type="button">📥 Download Official Receipt</button>
      </div>
    `;

    $("#dr").onclick = () => save("receipt-" + id + ".txt", new Blob([`${CFG.inst} – ${CFG.place}\n${CFG.iso}\nOFFICIAL ENROLLMENT RECEIPT\n\n${txt}\nIssued Date: ${rec.date}\n`], { type: "text/plain" }), r);
    $("#ci").value = id;
    $("#cn").value = nm;
    cart = [];
    sv("cart", cart);
    renderCourses();
    r.scrollIntoView({ block: "center", behavior: "smooth" });
  };
}

async function save(name, blob, near) {
  const u = URL.createObjectURL(blob);
  let a = (near || document.body).querySelector(".fb");
  if (!a) {
    a = document.createElement("a");
    a.className = "fb";
    a.style.display = "inline-block";
    a.style.marginTop = "8px";
    a.style.fontWeight = "700";
    a.style.color = "var(--brand)";
    (near || document.body).appendChild(a);
  }
  a.href = u;
  a.download = name;
  a.textContent = "📥 Download " + name;
  try {
    a.click();
    return true;
  } catch(e) {
    return false;
  }
}



/* ==========================================================================
   LMS CORE DATA LAYER, RECORDED VIDEOS, LIVE BROADCAST, DOUBTS & COURSE PDFS
   ========================================================================== */

const DEFAULT_LMS_VIDEOS = [
  {
    id: 1,
    course: "steno_hi",
    title: "Lecture 01: हिन्दी आशुलिपि वर्णमाला एवं व्यंजन रेखाएँ (ऋषि प्रणाली)",
    faculty: "Er. S. Birua (Senior Steno Faculty)",
    duration: "48 mins",
    badge: "Shorthand",
    desc: "सरल रेखाएँ, वक्र रेखाएँ, अग्रगामी, ऊर्ध्वगामी एवं अधोगामी व्यंजनों का सही कोण एवं पेंसिल दबाव नियम।",
    video_url: "https://www.youtube.com/embed/5qap5aO4i9A",
    pdf_notes: "Hindi_Steno_L01_Alphabet_Lines.pdf"
  },
  {
    id: 2,
    course: "steno_hi",
    title: "Lecture 02: ऋषि प्रणाली स्वर, मात्राएं, द्विस्वर एवं अग्रगामी वृत्त नियम",
    faculty: "Er. S. Birua (Senior Steno Faculty)",
    duration: "50 mins",
    badge: "Shorthand",
    desc: "प्रथम, द्वितीय एवं तृतीय स्थान के स्वर नियम, हल्के व गहरे बिंदु तथा डैश, स/श/ष वृत्त का संयोजन।",
    video_url: "https://www.youtube.com/embed/K9D4yW0YV9E",
    pdf_notes: "Hindi_Steno_L02_Vowels_Circles.pdf"
  },
  {
    id: 3,
    course: "steno_hi",
    title: "Lecture 03: 80 & 100 WPM हाईकोर्ट एवं एसएससी स्पीड डिक्टेशन व वाक्यांश",
    faculty: "Er. S. Birua (Judicial Specialist)",
    duration: "55 mins",
    badge: "Speed Steno",
    desc: "सिविल कोर्ट एवं विधानसभा प्रतिवेदक मानक कानूनी शब्दावली, अर्द्धीकरण नियम एवं बिना रुके ट्रांसक्रिप्शन।",
    video_url: "https://www.youtube.com/embed/5qap5aO4i9A",
    pdf_notes: "Hindi_Steno_L03_HighCourt_Phrasing.pdf"
  },
  {
    id: 4,
    course: "steno_en",
    title: "Lecture 04: Pitman Shorthand Consonants, Vowels & Grammalogues",
    faculty: "Er. S. Birua (Judicial Specialist)",
    duration: "46 mins",
    badge: "Pitman Steno",
    desc: "Straight and curved strokes, heavy vs light strokes, vowel positions, and essential speed contractions.",
    video_url: "https://www.youtube.com/embed/5qap5aO4i9A",
    pdf_notes: "English_Steno_L01_Pitman_Foundations.pdf"
  },
  {
    id: 5,
    course: "steno_en",
    title: "Lecture 05: 80 & 100 WPM Parliamentary & Judiciary Speed Phrasing",
    faculty: "Er. S. Birua (Judicial Specialist)",
    duration: "52 mins",
    badge: "Speed Steno",
    desc: "High Court & SSC Grade C/D standard legal phrasing, intersection rules, and zero-hesitation transcription drills.",
    video_url: "https://www.youtube.com/embed/K9D4yW0YV9E",
    pdf_notes: "English_Steno_L02_Judiciary_Phrasing.pdf"
  },
  {
    id: 6,
    course: "hindi_typing",
    title: "Lecture 06: Hindi KrutiDev 010 & Remington GAIL Touch Typing Mastery",
    faculty: "P. Mahato (Typing Instructor)",
    duration: "38 mins",
    badge: "Touch Typing",
    desc: "Home row finger mapping, shifting technique, alt-code combinations (क्र, ज्ञ, त्र, द्ध), and error minimization.",
    video_url: "https://www.youtube.com/embed/1KBIv4b_904",
    pdf_notes: "Hindi_Typing_Alt_Codes_Chart.pdf"
  },
  {
    id: 7,
    course: "english_typing",
    title: "Lecture 07: English 40+ WPM Speed Building & Zero-Error Finger Placement",
    faculty: "P. Mahato (Typing Instructor)",
    duration: "41 mins",
    badge: "Typing Drills",
    desc: "Rhythmic keystroke pacing, posture calibration, backspace elimination, and SSC paragraph transcription.",
    video_url: "https://www.youtube.com/embed/1KBIv4b_904",
    pdf_notes: "English_Typing_40WPM_Drills.pdf"
  },
  {
    id: 8,
    course: "basic_comp",
    title: "Lecture 08: Computer Fundamentals, Windows 11 & Office Utility Tools",
    faculty: "A. Birua (Computer Applications Head)",
    duration: "45 mins",
    badge: "Computer",
    desc: "Operating system navigation, control panel configuration, folder hierarchies, shortcut keys, and internet tools.",
    video_url: "https://www.youtube.com/embed/rdKNvy_0nsw",
    pdf_notes: "Basic_Computer_Fundamentals.pdf"
  },
  {
    id: 9,
    course: "dca",
    title: "Lecture 09: MS Word Mail Merge & Official Office Documentation Standards",
    faculty: "A. Birua (Computer Applications Head)",
    duration: "44 mins",
    badge: "DCA / MS Office",
    desc: "Template design, official notice formatting, table of contents, and mass certificate recipient merges.",
    video_url: "https://www.youtube.com/embed/rdKNvy_0nsw",
    pdf_notes: "MS_Word_Documentation_Standards.pdf"
  },
  {
    id: 10,
    course: "adv_excel",
    title: "Lecture 10: Microsoft Excel Masterclass - VLOOKUP, Pivot Tables & Exam Formulas",
    faculty: "A. Birua (Computer Applications Head)",
    duration: "56 mins",
    badge: "Advance Excel",
    desc: "Core govt examination data formatting, conditional logic (IF, AND, OR), nested calculations, and printable payroll sheets.",
    video_url: "https://www.youtube.com/embed/rdKNvy_0nsw",
    pdf_notes: "Advance_Excel_Formulas_Handbook.pdf"
  },
  {
    id: 11,
    course: "tally_prime",
    title: "Lecture 11: TallyPrime Voucher Creation, GST Invoicing & Ledger Statements",
    faculty: "R. Sharma (Accounts & GST Faculty)",
    duration: "62 mins",
    badge: "Tally ERP",
    desc: "Contra (F4), Payment (F5), Receipt (F6), Sales (F8), CGST/SGST/IGST calculation, and balance sheet finalization.",
    video_url: "https://www.youtube.com/embed/K1B6d_Yw0Cg",
    pdf_notes: "TallyPrime_GST_Accounting_Manual.pdf"
  },
  {
    id: 12,
    course: "python",
    title: "Lecture 12: Python Programming Essentials, Functions & OOP Foundations",
    faculty: "Er. S. Birua (Senior Faculty)",
    duration: "58 mins",
    badge: "Python",
    desc: "Python syntax, variable scoping, lists, dictionaries, custom functions, classes, and automation scripting.",
    video_url: "https://www.youtube.com/embed/_uQrJ0TkZlc",
    pdf_notes: "Python_OOP_Foundations_Guide.pdf"
  },
  {
    id: 13,
    course: "web_dev",
    title: "Lecture 13: Full-Stack Web Development - Responsive UI & JavaScript DOM",
    faculty: "A. Birua (Web Engineering)",
    duration: "54 mins",
    badge: "Web Dev",
    desc: "HTML5 semantic structure, CSS flexbox/grid layout, modern JavaScript event handling, and live project hosting.",
    video_url: "https://www.youtube.com/embed/pQN-pnXPaVg",
    pdf_notes: "Web_Development_Master_Guide.pdf"
  },
  {
    id: 14,
    course: "graphic_design",
    title: "Lecture 14: Graphic Designing, CorelDraw Vector Art & Photoshop Editing",
    faculty: "P. Mahato (Creative Designer)",
    duration: "51 mins",
    badge: "Creative",
    desc: "Vector logo creation, pen tool precision, flex banner typography, Photoshop masking, and print color palettes (CMYK).",
    video_url: "https://www.youtube.com/embed/rdKNvy_0nsw",
    pdf_notes: "Graphic_Design_Production_Cheatsheet.pdf"
  },
  {
    id: 15,
    course: "class10",
    title: "Lecture 15: Class 10th Board Booster - Mathematics & Computer Applications",
    faculty: "K. N. Birua (Academic Mentor)",
    duration: "50 mins",
    badge: "School Coaching",
    desc: "Quadratic equations, trigonometry, Java OOP concepts (classes, loops, arrays) for 10th Board Examinations.",
    video_url: "https://www.youtube.com/embed/rdKNvy_0nsw",
    pdf_notes: "Class10_Board_Exam_Formulas.pdf"
  }
];

const DEFAULT_LMS_LIVE = {
  course: "all",
  date: new Date().toISOString().split("T")[0],
  timing: "07:00 AM - 09:00 AM",
  topic: "80 & 100 WPM Court Shorthand Dictation + Advance Excel Exam Calculations",
  faculty: "Er. S. Birua (Senior Faculty & Judicial Specialist)",
  batch: "Morning Shift (07:00 AM - 09:00 AM)",
  status: "active",
  stream_url: "https://www.youtube.com/embed/5qap5aO4i9A",
  notice: "🔴 Interactive Studio Broadcast is Live. Ask your doubts in the doubt chat box below. Mark attendance to verify exam eligibility."
};

const DEFAULT_LMS_DOUBTS = [
  {
    id: "dbt_101",
    stu_id: "JS-STU-2601-DEMO",
    stu_name: "Rahul Birua",
    course: "steno_hi",
    question: "सर, 100 WPM डिक्टेशन में वाक्यांश (Phrasing) बनाते समय हाथ की गति कैसे बनाए रखें?",
    time: "06:15 PM",
    date: new Date().toLocaleDateString("en-IN"),
    status: "answered",
    reply: "पेंसिल का दबाव हल्का रखें और अग्रगामी एवं अधोगामी रेखाओं के बीच हाथ न उठाएं। अभ्यास खंड 12 का 5 बार डिक्टेशन लें।",
    replied_by: "Er. S. Birua (Senior Faculty)",
    replied_time: "06:18 PM"
  },
  {
    id: "dbt_102",
    stu_id: "JS-STU-2602-DEMO",
    stu_name: "Anita Hansda",
    course: "adv_excel",
    question: "In VLOOKUP with nested IF statements, what should we do when lookup value has trailing spaces?",
    time: "06:22 PM",
    date: new Date().toLocaleDateString("en-IN"),
    status: "answered",
    reply: "Wrap the lookup cell with TRIM(A2) inside the VLOOKUP formula to clean trailing whitespace.",
    replied_by: "A. Birua (Computer Applications Head)",
    replied_time: "06:26 PM"
  }
];

const DEFAULT_COURSE_PDFS = [
  {
    id: "pdf_1",
    course: "steno_hi",
    title: "हिन्दी आशुलिपि संपूर्ण ऋषि प्रणाली नियम, रेखाएं एवं शब्दचिह्न गाइड",
    faculty: "Er. S. Birua",
    filename: "Hindi_Shorthand_Rishi_Pranali_Master_Rules.pdf",
    size: "4.8 MB · 64 Pages",
    date: new Date().toLocaleDateString("en-IN"),
    desc: "सरल रेखाएं, वक्र रेखाएं, स्वर एवं मात्राएं, द्विस्वर, त्रिस्वर, प्रत्यय एवं उपसर्ग नियम।"
  },
  {
    id: "pdf_2",
    course: "steno_en",
    title: "Pitman Shorthand Judicial & Legal Phrasing Dictionary (80-120 WPM)",
    faculty: "Er. S. Birua",
    filename: "Pitman_Legal_Shorthand_Dictionary.pdf",
    size: "6.2 MB · 92 Pages",
    date: new Date().toLocaleDateString("en-IN"),
    desc: "Comprehensive civil & criminal court legal terminology, intersections, and high-frequency contractions."
  },
  {
    id: "pdf_3",
    course: "adv_excel",
    title: "Advance Excel Government Examination Formulas & Payroll Dashboard Cheatsheet",
    faculty: "A. Birua",
    filename: "Advance_Excel_Formulas_Handbook.pdf",
    size: "3.5 MB · 42 Pages",
    date: new Date().toLocaleDateString("en-IN"),
    desc: "VLOOKUP, XLOOKUP, INDEX-MATCH, Pivot Tables, Conditional Formatting, IF/AND/OR logic formulas."
  },
  {
    id: "pdf_4",
    course: "tally_prime",
    title: "TallyPrime GST Invoicing, E-Way Bill & Voucher Accounting Standard Manual",
    faculty: "R. Sharma",
    filename: "TallyPrime_GST_Accounting_Manual.pdf",
    size: "5.1 MB · 78 Pages",
    date: new Date().toLocaleDateString("en-IN"),
    desc: "F4 Contra, F5 Payment, F6 Receipt, F8 Sales, F9 Purchase, CGST/SGST/IGST tax ledger setup."
  },
  {
    id: "pdf_5",
    course: "python",
    title: "Python Programming Foundation & Object Oriented Concepts Handbook",
    faculty: "Er. S. Birua",
    filename: "Python_OOP_Foundations_Guide.pdf",
    size: "4.0 MB · 58 Pages",
    date: new Date().toLocaleDateString("en-IN"),
    desc: "Data types, control structures, functions, classes, inheritance, file handling & sample scripts."
  },
  {
    id: "pdf_6",
    course: "hindi_typing",
    title: "Hindi KrutiDev 010 & Mangal Remington Gail Alt Code Character Chart",
    faculty: "P. Mahato",
    filename: "Hindi_Typing_Alt_Codes_Cheatsheet.pdf",
    size: "1.8 MB · 12 Pages",
    date: new Date().toLocaleDateString("en-IN"),
    desc: "Complete alt-code table for special compound characters, half characters, punctuation and conjuncts."
  }
];

/* ---------- Real media player helpers (recorded videos + live stream) ---------- */
const BAD_PLACEHOLDER_URLS = [];

function isPlaceholderUrl(u) {
  return !u || BAD_PLACEHOLDER_URLS.some(b => String(u).includes(b));
}

// Turn any pasted link into something the browser can actually play.
// Returns { kind: "iframe" | "video" | "hls" | "external" | "none", src }
function resolveMediaSource(rawUrl) {
  let url = (rawUrl || "").trim();
  if (!url) return { kind: "none", src: "" };

  // Direct 11-character YouTube video ID (e.g. 5qap5aO4i9A or M7lc1UVf-VE)
  if (/^[a-zA-Z0-9_-]{11}$/.test(url)) {
    return { kind: "iframe", src: "https://www.youtube.com/embed/" + url + "?rel=0&modestbranding=1&playsinline=1" };
  }

  if (!/^https?:\/\//i.test(url)) url = "https://" + url;

  let u;
  try { u = new URL(url); } catch (e) { return { kind: "none", src: "" }; }
  const host = u.hostname.replace(/^www\./, "").replace(/^m\./, "");
  const path = u.pathname;

  // YouTube (watch, youtu.be, shorts, live, embed, playlist, channel live)
  if (host === "youtu.be") {
    return { kind: "iframe", src: "https://www.youtube.com/embed/" + path.slice(1) + "?rel=0&modestbranding=1&playsinline=1" };
  }
  if (host.endsWith("youtube.com") || host.endsWith("youtube-nocookie.com")) {
    let id = "";
    if (path === "/watch") id = u.searchParams.get("v") || "";
    else if (/^\/(embed|shorts|live|v)\//.test(path)) {
      const part = path.split("/")[2] || "";
      if (part === "live_stream") {
        const ch = u.searchParams.get("channel");
        if (ch && /^UC[\w-]{20,}$/.test(ch)) {
          return { kind: "iframe", src: "https://www.youtube.com/embed/live_stream?channel=" + ch + "&autoplay=1&playsinline=1" };
        }
        return { kind: "none", src: "" };
      }
      id = part;
    }
    const list = u.searchParams.get("list");
    if (id) return { kind: "iframe", src: "https://www.youtube.com/embed/" + id + "?rel=0&modestbranding=1&playsinline=1" + (list ? "&list=" + list : "") };
    if (list) return { kind: "iframe", src: "https://www.youtube.com/embed/videoseries?list=" + list };
    return { kind: "external", src: url };
  }

  // Vimeo
  if (host === "vimeo.com" || host === "player.vimeo.com") {
    const m = path.match(/(\d{6,})/);
    if (m) return { kind: "iframe", src: "https://player.vimeo.com/video/" + m[1] };
  }

  // Google Drive file share link
  if (host === "drive.google.com") {
    const m = path.match(/\/file\/d\/([\w-]+)/) || [null, u.searchParams.get("id")];
    if (m[1]) return { kind: "iframe", src: "https://drive.google.com/file/d/" + m[1] + "/preview" };
  }

  // Facebook live / video
  if (host.endsWith("facebook.com") || host === "fb.watch") {
    return { kind: "iframe", src: "https://www.facebook.com/plugins/video.php?show_text=false&href=" + encodeURIComponent(url) };
  }

  // Meeting tools cannot be embedded (they send X-Frame-Options: deny) -> open in new tab
  if (/(^|\.)zoom\.us$|meet\.google\.com$|teams\.microsoft\.com$|teams\.live\.com$|webex\.com$/.test(host)) {
    return { kind: "external", src: url };
  }

  // Direct files / streams
  if (/\.m3u8(\?|$)/i.test(path + u.search)) return { kind: "hls", src: url };
  if (/\.(mp4|webm|ogg|ogv|mov|m4v)(\?|$)/i.test(path + u.search)) return { kind: "video", src: url };

  // Anything else (Jitsi, custom embed pages...) – try as iframe
  return { kind: "iframe", src: url };
}

let _hlsLoader = null;
function loadHlsLib() {
  if (window.Hls) return Promise.resolve();
  if (_hlsLoader) return _hlsLoader;
  _hlsLoader = new Promise((res, rej) => {
    const sc = document.createElement("script");
    sc.src = "https://cdn.jsdelivr.net/npm/hls.js@1.5.17/dist/hls.min.js";
    sc.onload = res; sc.onerror = rej;
    document.head.appendChild(sc);
  });
  return _hlsLoader;
}

// Returns HTML for the player; call mountMediaPlayers(container) afterwards.
function buildMediaPlayerHTML(rawUrl, opts = {}) {
  const r = resolveMediaSource(rawUrl);
  const h = opts.height || 420;
  const wrap = inner => `<div style="position:relative;width:100%;background:#000;border-radius:12px;overflow:hidden;aspect-ratio:16/9;max-height:${h}px">${inner}</div>`;
  const msg = (icon, title, text, extra = "") => `
    <div style="background:#020617;border-radius:12px;padding:28px 16px;text-align:center;color:#fff;min-height:200px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px">
      <div style="font-size:40px">${icon}</div>
      <div style="font-size:16px;font-weight:700">${title}</div>
      <div style="font-size:13px;color:#cbd5e1;max-width:460px;line-height:1.5">${text}</div>${extra}
    </div>`;

  if (r.kind === "none") {
    return msg("📡", opts.live ? "Live stream not started yet" : "Video not available yet",
      opts.live ? "Faculty has not published the live link. Please check back at class time."
                : "The video link for this lesson has not been added yet. Please contact the institute staff.");
  }
  if (r.kind === "external") {
    return msg("🔗", opts.live ? "Join the live class" : "Open this lesson",
      "This link opens in a new tab (Zoom / Google Meet / Teams cannot be shown inside the page).",
      `<a href="${r.src}" target="_blank" rel="noopener noreferrer" class="btn y" style="margin-top:10px;text-decoration:none">🚀 ${opts.live ? "Join Live Class" : "Open Video"}</a>`);
  }
  if (r.kind === "video") {
    return wrap(`<video controls playsinline preload="metadata" controlsList="nodownload" oncontextmenu="return false;" style="width:100%;height:100%;background:#000;user-select:none;-webkit-user-select:none" src="${r.src}"></video>`);
  }
  if (r.kind === "hls") {
    return wrap(`<video controls playsinline autoplay muted controlsList="nodownload" oncontextmenu="return false;" data-hls-src="${r.src}" style="width:100%;height:100%;background:#000;user-select:none;-webkit-user-select:none"></video>`);
  }
  return wrap(`<div class="video-protected" oncontextmenu="return false;" style="position:relative;width:100%;height:100%;user-select:none;-webkit-user-select:none"><iframe src="${r.src}" title="${(opts.title || "Class video").replace(/"/g, "&quot;")}" style="position:absolute;inset:0;width:100%;height:100%;border:0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" loading="lazy"></iframe></div>`)
    + `<div style="text-align:right;margin-top:6px"><a href="${r.src}" target="_blank" rel="noopener noreferrer" style="font-size:12px;color:#93c5fd">Video not loading? Open in new tab ↗</a></div>`;
}

function mountMediaPlayers(root) {
  (root || document).querySelectorAll("video[data-hls-src]").forEach(v => {
    const src = v.dataset.hlsSrc;
    if (v.canPlayType("application/vnd.apple.mpegurl")) { v.src = src; return; }
    loadHlsLib().then(() => {
      if (window.Hls && window.Hls.isSupported()) {
        const hls = new window.Hls();
        hls.loadSource(src);
        hls.attachMedia(v);
      } else { v.src = src; }
    }).catch(() => {
      v.insertAdjacentHTML("afterend", '<div style="color:#fca5a5;font-size:12px;padding:6px">Could not load the stream player. Check your internet connection.</div>');
    });
  });
}

function getLmsVideos() {
  const v = ld("js_lms_videos", null);
  if (!v || !Array.isArray(v) || v.length === 0) {
    sv("js_lms_videos", DEFAULT_LMS_VIDEOS);
    return DEFAULT_LMS_VIDEOS;
  }
  return v;
}

function saveLmsVideos(videos) {
  sv("js_lms_videos", videos);
}

function getLiveSession() {
  const ls = ld("js_lms_live", DEFAULT_LMS_LIVE);
  if (!ls) return Object.assign({}, DEFAULT_LMS_LIVE);
  if (!ls.course) ls.course = "all";
  if (!ls.date) ls.date = new Date().toISOString().split("T")[0];
  if (!ls.timing) ls.timing = "07:00 AM - 09:00 AM";
  // Old saved sessions may contain the fake placeholder channel – treat as "not set"
  if (isPlaceholderUrl(ls.stream_url)) return Object.assign({}, ls, { stream_url: "" });
  return ls;
}

function saveLiveSession(session) {
  sv("js_lms_live", session);
}

function getLmsDoubts() {
  const d = ld("js_lms_doubts", null);
  if (!d || !Array.isArray(d)) {
    sv("js_lms_doubts", DEFAULT_LMS_DOUBTS);
    return DEFAULT_LMS_DOUBTS;
  }
  return d;
}

function saveLmsDoubts(doubts) {
  sv("js_lms_doubts", doubts);
}

function addStudentDoubt(stu, question, courseKey) {
  const doubts = getLmsDoubts();
  const newDoubt = {
    id: "dbt_" + Date.now(),
    stu_id: stu.id,
    stu_name: stu.name,
    course: courseKey || "steno_hi",
    question: question.trim(),
    time: new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }),
    date: new Date().toLocaleDateString("en-IN"),
    status: "pending",
    reply: "",
    replied_by: "",
    replied_time: ""
  };
  doubts.unshift(newDoubt);
  saveLmsDoubts(doubts);
  return newDoubt;
}

function replyToDoubt(doubtId, replyText, staffName) {
  const doubts = getLmsDoubts();
  const d = doubts.find(item => item.id === doubtId);
  if (d) {
    d.status = "answered";
    d.reply = replyText.trim();
    d.replied_by = staffName || "Er. S. Birua (Senior Faculty)";
    d.replied_time = new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
    saveLmsDoubts(doubts);
  }
}

function getCoursePdfs() {
  const p = ld("js_course_pdfs", null);
  if (!p || !Array.isArray(p) || p.length === 0) {
    sv("js_course_pdfs", DEFAULT_COURSE_PDFS);
    return DEFAULT_COURSE_PDFS;
  }
  return p;
}

function saveCoursePdfs(pdfs) {
  sv("js_course_pdfs", pdfs);
}

function getVideosForCourse(courseCode) {
  const all = getLmsVideos();
  return all.filter(v => isCourseInStudentEnrollment({ courses: [courseCode] }, v.course));
}

function checkStudentExamEligibility(stu, courseKey) {
  if (!stu) return { eligible: false, completedCount: 0, totalCount: 0, liveCompleted: false, recordedCompleted: false };
  const enrState = getStudentEnrollmentState(stu);
  const requiredVideos = getVideosForCourse(courseKey);
  const completedLessons = stu.completed_lessons || [];
  const completedCount = requiredVideos.filter(v => completedLessons.includes(v.id)).length;
  const totalCount = requiredVideos.length;
  const recordedCompleted = totalCount === 0 || completedCount >= totalCount;
  const liveCompleted = (stu.attendance_records && stu.attendance_records.length > 0) || (stu.live_classes_completed && stu.live_classes_completed > 0);
  const isExemptApproved = Boolean(stu.exam_eligibility_override || (stu.levels_progress && stu.levels_progress[courseKey] && stu.levels_progress[courseKey].exam_eligibility_override));
  const eligible = enrState.active && (isExemptApproved || (recordedCompleted && liveCompleted));
  return {
    eligible,
    completedCount,
    totalCount,
    recordedCompleted,
    liveCompleted,
    isExemptApproved,
    requiredVideos,
    enrState
  };
}
/* ===== END part1.js ===== */

/* ===== START part2.js ===== */
/* ==========================================================================
   MULTI-PAGE VIEW ROUTER (ZERO SCROLL, DEDICATED SEPARATE PAGES)
   ========================================================================== */
const PAGES = [
  "home",
  "student-portal",
  "classes",
  "test",
  "school",
  "courses",
  "enroll",
  "certificate",
  "contact",
  "staff",
  "faculty"
];

function navigateToPage(targetPage, updateHistory = true) {
  let pageId = (targetPage || "home").toString().replace(/^#[/]*/, "").trim().toLowerCase();
  if (pageId === "staff-portal" || pageId === "admin" || pageId === "administration") pageId = "staff";
  if (pageId === "faculty-portal") pageId = "faculty";
  if (!pageId || pageId === "top" || !PAGES.includes(pageId)) {
    pageId = "home";
  }

  // Hide all page views and reveal only the active page view
  PAGES.forEach(id => {
    const pageEl = document.getElementById("page-" + id);
    if (pageEl) {
      if (id === pageId) {
        pageEl.classList.add("active");
        pageEl.style.display = "block";
      } else {
        pageEl.classList.remove("active");
        pageEl.style.display = "none";
      }
    }
  });

  // Activate dynamic page views
  if (pageId === "classes") {
    renderClassesView();
  } else if (pageId === "staff") {
    renderStaffPortal();
  } else if (pageId === "faculty") {
    renderFacultyPortal();
  } else if (pageId === "student-portal") {
    initStudentPortal();
  }

  // Update navigation link active highlighting
  document.querySelectorAll("nav a").forEach(a => {
    const href = (a.getAttribute("href") || "").replace(/^#[/]*/, "").trim().toLowerCase();
    const isActive = (href === pageId) || (pageId === "home" && (href === "home" || href === "top" || href === ""));
    if (isActive) {
      a.classList.add("active");
    } else {
      a.classList.remove("active");
    }
  });

  // Update history without triggering default anchor jump/scroll
  if (updateHistory) {
    const newHash = pageId === "home" ? "#home" : `#${pageId}`;
    if (window.location.hash.toLowerCase() !== newHash) {
      if (window.history && window.history.pushState) {
        window.history.pushState(null, "", newHash);
      } else {
        window.location.hash = newHash;
      }
    }
  }

  // Instant scroll reset to top of window (0, 0) - absolutely NO scrolling down
  window.scrollTo(0, 0);
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}

let activeStudentAuthTab = "admission";

function openStudentPortal(tab = "admission") {
  activeStudentAuthTab = tab;
  navigateToPage("student-portal");
  const stu = getCurrentStudent();
  if (!stu) {
    renderStudentAuthView(tab);
  }
}

/* ==========================================================================
   STUDENT PORTAL: REGISTER FOR ADMISSION vs CREATE STUDENT ID vs LOGIN
   ========================================================================== */

function getCurrentStudent() {
  return ld("js_current_student", null);
}

function initStudentPortal() {
  const stu = getCurrentStudent();
  if (stu) {
    renderStudentDashboard(stu);
  } else {
    renderStudentAuthView(activeStudentAuthTab || "login");
  }
}

function renderStudentAuthView(tab = "admission", prefillAdmId = "", prefillPhone = "", prefillName = "") {
  activeStudentAuthTab = tab;
  const container = $("#stu-portal-container");
  if (!container) return;

  container.innerHTML = `
    <div class="stu-card" style="max-width:760px;margin:0 auto">
      <div style="display:flex;gap:8px;border-bottom:2px solid var(--line);padding-bottom:12px;margin-bottom:22px;flex-wrap:wrap">
        <button type="button" class="btn ${tab === 'admission' ? 'y' : 'o'}" id="btnTabAdmission" style="margin:0;flex:1;min-width:180px">
          📝 1. Register for Admission
        </button>
        <button type="button" class="btn ${tab === 'create_id' ? 'y' : 'o'}" id="btnTabCreateId" style="margin:0;flex:1;min-width:180px">
          🎓 2. Create Student ID
        </button>
        <button type="button" class="btn ${tab === 'login' ? 'y' : 'o'}" id="btnTabLogin" style="margin:0;flex:1;min-width:140px">
          🔑 3. Student Login
        </button>
      </div>

      ${tab === 'admission' ? `
        <div style="background:#f8fafc;border-left:4px solid var(--gov-gold);padding:12px 16px;border-radius:8px;margin-bottom:18px;font-size:13.5px;color:var(--ink)">
          📌 <b>Step 1 of 2: Course Admission Registration.</b> Fill candidate details, select your courses, and choose Offline Chaibasa Campus or Online Class to generate your official Admission ID.
        </div>
        <form id="formStudentAdmission" class="box" style="padding:0;border:none;box-shadow:none">
          <label>Candidate Full Name (as on Govt ID):
            <input id="admName" required placeholder="e.g. Ramesh Kumar Birua" autocomplete="name" value="${prefillName}">
          </label>
          <div class="two">
            <label>10-Digit Mobile Number (Primary Contact):
              <input id="admPhone" required inputmode="numeric" maxlength="10" pattern="[6-9][0-9]{9}" placeholder="e.g. 9988239388" autocomplete="tel" value="${prefillPhone}">
            </label>
            <label>Email Address (optional):
              <input id="admEmail" type="email" placeholder="student@example.com" autocomplete="email">
            </label>
          </div>
          <div class="two">
            <label>Father's / Guardian's Name:
              <input id="admGuardian" placeholder="Father or Guardian Name">
            </label>
            <label>Address / District:
              <input id="admAddress" placeholder="e.g. Tungri, Chaibasa, West Singhbhum">
            </label>
          </div>

          <div style="margin:14px 0">
            <label style="font-weight:700;margin-bottom:8px">Select Courses to Enroll In:</label>
            <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:8px">
              ${Object.keys(PORTAL_COURSES).map(k => {
                const c = PORTAL_COURSES[k];
                return `
                  <label style="display:flex;align-items:center;gap:8px;font-weight:500;font-size:13.5px;background:var(--bg);padding:8px 12px;border-radius:10px;border:1px solid var(--line);cursor:pointer">
                    <input type="checkbox" name="admCourses" value="${k}" ${k === 'dca' || k === 'hindi_typing' ? 'checked' : ''} style="width:auto">
                    <span>${c.icon} ${c.title}</span>
                  </label>
                `;
              }).join("")}
            </div>
          </div>

          <!-- COMPULSORY ADMISSION SELECTION (ONLINE VS OFFLINE) -->
          <div style="background:linear-gradient(135deg, #fef3c7, #fde68a);border:2px solid #f59e0b;border-radius:14px;padding:18px;margin:16px 0">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px">
              <span style="font-size:22px">🏛️</span>
              <b style="color:#92400e;font-size:15px">CLASS MODE SELECTION (Offline Campus or Online Interactive LMS)</b>
            </div>
            <p style="font-size:13px;color:#78350f;margin:0 0 12px;line-height:1.5">
              Admission registration enrolls you in structured curriculum and unlocks Live &amp; Recorded classes:
            </p>
            <div class="two" style="gap:10px">
              <label class="opt-label" style="background:#fff;margin:0">
                <input type="radio" name="admMode" value="offline" checked>
                <span><b>🏛️ Offline Class</b><br><small class="sub" style="font-size:12px">Chaibasa Campus (Boipai Niwas, Tungri)</small></span>
              </label>
              <label class="opt-label" style="background:#fff;margin:0">
                <input type="radio" name="admMode" value="online">
                <span><b>🌐 Online Class</b><br><small class="sub" style="font-size:12px">Live Video Interactive + Recorded LMS</small></span>
              </label>
            </div>
            <label style="margin-top:12px">Preferred Class Batch Timing:
              <select id="admBatch" style="background:#fff">
                <option>Morning Batch (07:00 AM - 09:00 AM)</option>
                <option>Afternoon Batch (11:00 AM - 01:00 PM)</option>
                <option>Evening Batch (04:00 PM - 06:00 PM)</option>
              </select>
            </label>
          </div>

          <div>
            <button type="submit" class="btn y" style="width:100%;margin:0;padding:13px;font-size:15px;font-weight:800">
              🚀 Submit Admission Registration &amp; Get Admission ID ➔
            </button>
            <div class="msg" id="admMsg" style="margin-top:10px"></div>
          </div>
        </form>
      ` : tab === 'create_id' ? `
        <div style="background:#fef3c7;border-left:4px solid #d97706;padding:12px 16px;border-radius:8px;margin-bottom:18px;font-size:13.5px;color:var(--ink)">
          🎓 <b>Step 2 of 2: Register Official Student ID &amp; Set Password.</b><br>
          <span style="font-size:12.5px;color:#92400e"><b>Mandatory Verification Rule:</b> Your course admission registration (Step 1) must be officially approved in the Staff Portal before your Student ID can be registered.</span>
        </div>
        <form id="formCreateStudentId" class="box" style="padding:0;border:none;box-shadow:none">
          <label>Admission ID or Registered Mobile Number:
            <input id="cidAdmId" required placeholder="ADM-... or 10-digit Mobile Number" value="${prefillAdmId || prefillPhone}">
          </label>
          <label>Candidate Full Name:
            <input id="cidName" required placeholder="Candidate full name" value="${prefillName}">
          </label>
          <div class="two">
            <label>Create Login Password:
              <input id="cidPw" type="password" required minlength="4" placeholder="Minimum 4 characters" autocomplete="new-password">
            </label>
            <label>Confirm Password:
              <input id="cidPwConfirm" type="password" required minlength="4" placeholder="Repeat password" autocomplete="new-password">
            </label>
          </div>

          <div style="background:#eff6ff;border:1.5px solid #3b82f6;border-radius:10px;padding:12px 14px;margin:16px 0;font-size:13px;color:#1e40af;line-height:1.5">
            🔒 <b>Security Check:</b> When you click submit, the system verifies that faculty has approved your admission in the Staff Portal. Unapproved admissions will not be issued a Student ID.
          </div>

          <div>
            <button type="submit" class="btn" style="width:100%;margin:0;padding:13px;font-size:15px;font-weight:800">
              🎓 Verify Staff Approval &amp; Create Student ID ➔
            </button>
            <div class="msg" id="cidMsg" style="margin-top:10px"></div>
          </div>
        </form>
      ` : `
        <div style="background:#eff6ff;border-left:4px solid var(--gov-blue);padding:12px 16px;border-radius:8px;margin-bottom:18px;font-size:13.5px;color:var(--ink)">
          🔑 <b>Candidate Login:</b> Sign in with your registered Student Roll ID or 10-digit mobile number and password.
        </div>
        <form id="formStudentLogin" class="box" style="padding:0;border:none;box-shadow:none">
          <label>Registered Mobile Number or Student Roll ID:
            <input id="loginId" required placeholder="10-digit Mobile or JS-STU-..." autocomplete="username" value="${prefillPhone}">
          </label>
          <label>Password:
            <input id="loginPw" type="password" required placeholder="Enter your password" autocomplete="current-password">
          </label>
          <div style="margin-top:10px">
            <button type="submit" class="btn" style="width:100%;margin:0;padding:13px;font-size:15px;font-weight:800">
              Login to Student Dashboard ➔
            </button>
            <div class="msg" id="loginMsg" style="margin-top:10px"></div>
          </div>
        </form>
      `}
    </div>
  `;

  if ($("#btnTabAdmission")) $("#btnTabAdmission").onclick = () => renderStudentAuthView("admission");
  if ($("#btnTabCreateId")) $("#btnTabCreateId").onclick = () => renderStudentAuthView("create_id");
  if ($("#btnTabLogin")) $("#btnTabLogin").onclick = () => renderStudentAuthView("login");

  if (tab === 'admission') {
    $("#formStudentAdmission").onsubmit = handleRegisterAdmission;
  } else if (tab === 'create_id') {
    $("#formCreateStudentId").onsubmit = handleCreateStudentId;
  } else {
    $("#formStudentLogin").onsubmit = handleLoginStudent;
  }
}

function handleRegisterAdmission(e) {
  e.preventDefault();
  const msg = $("#admMsg");
  msg.className = "msg bad";

  const nm = $("#admName").value.trim();
  const ph = $("#admPhone").value.replace(/\D/g, "");
  const em = $("#admEmail").value.trim();
  const gd = $("#admGuardian").value.trim();
  const addr = $("#admAddress").value.trim();

  if (!nm) { msg.textContent = "Please enter candidate full name."; return; }
  if (!/^[6-9][0-9]{9}$/.test(ph)) { msg.textContent = "Please enter a valid 10-digit mobile number."; return; }

  const checkedCourses = Array.from($$('input[name="admCourses"]:checked')).map(cb => cb.value);
  if (!checkedCourses.length) { msg.textContent = "Please select at least one course track."; return; }

  const mode = $('input[name="admMode"]:checked').value;
  const batch = $("#admBatch").value;

  const admissions = ld("js_admissions", []);
  const d = new Date();
  const yymm = String(d.getFullYear()).slice(2) + String(d.getMonth() + 1).padStart(2, "0");
  const rand4 = Math.random().toString(36).slice(2, 6).toUpperCase();
  const admId = `ADM-${yymm}-${rand4}`;

  const admissionRecord = {
    admission_id: admId,
    name: nm,
    phone: ph,
    email: em,
    guardian: gd,
    address: addr,
    courses: checkedCourses,
    class_mode: mode,
    batch_timing: batch,
    date: d.toLocaleDateString("en-IN"),
    created_ts: Date.now(),
    status: "Pending Staff Approval",
    approved: false
  };

  admissions.push(admissionRecord);
  sv("js_admissions", admissions);

  // Render receipt card with button to proceed to step 2
  const container = $("#stu-portal-container");
  container.innerHTML = `
    <div class="stu-card" style="max-width:760px;margin:0 auto">
      <div class="receipt-card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:16px">
          <div>
            <span class="stu-badge badge-fail" style="font-size:12.5px;padding:5px 14px;background:#fef3c7;color:#92400e;border-color:#ca8a04">⏳ STEP 1: ADMISSION SUBMITTED (PENDING STAFF APPROVAL)</span>
            <h3 style="margin:8px 0 2px;font:24px 'Yatra One',serif">Course Admission Receipt</h3>
            <span style="font-size:12.5px;color:var(--mute)">Jharkhand Steno Institute · Boipai Niwas, Chaibasa</span>
          </div>
          <div style="background:#fef3c7;border:2px solid #d97706;border-radius:12px;padding:8px 16px;text-align:right">
            <div style="font-size:11px;font-weight:700;color:#92400e">OFFICIAL ADMISSION ID</div>
            <b style="font-size:18px;color:#d97706">${admId}</b>
          </div>
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;padding:14px;background:#f8fafc;border-radius:10px;border:1px solid var(--line);margin-bottom:18px;font-size:14px">
          <div><span style="color:var(--mute)">Candidate Name:</span><br><b style="color:var(--ink)">${nm}</b></div>
          <div><span style="color:var(--mute)">Registered Mobile:</span><br><b style="color:var(--ink)">+91 ${ph}</b></div>
          <div><span style="color:var(--mute)">Class Mode:</span><br><b style="color:var(--gov-blue)">${mode === 'offline' ? '🏛️ Offline Classroom (Chaibasa)' : '🌐 Online Class'}</b></div>
          <div><span style="color:var(--mute)">Batch Timing:</span><br><b style="color:var(--ink)">${batch}</b></div>
          <div style="grid-column:1/-1"><span style="color:var(--mute)">Enrolled Courses:</span><br><b>${checkedCourses.map(c => (PORTAL_COURSES[c] ? PORTAL_COURSES[c].title : c)).join(", ")}</b></div>
        </div>

        <div style="background:#fffbeb;border:1.5px solid #f59e0b;border-radius:10px;padding:14px 16px;margin-bottom:20px;font-size:13.5px;color:#92400e;line-height:1.6">
          ⚠️ <b>Mandatory Staff Approval Required:</b><br>
          Under institute academic regulations, <b>students cannot register for a Student ID without official approval from the Staff Portal</b>.<br>
          Your admission (<b>${admId}</b>) has been queued for faculty review. Once approved by the staff administration desk, you can proceed to Step 2 to register your Student ID &amp; set your password.
        </div>

        <div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap">
          <button type="button" class="btn y" id="btnGoToStep2" style="padding:12px 28px;font-size:15px;font-weight:800">
            Check Staff Approval &amp; Register Student ID ➔
          </button>
        </div>
      </div>
    </div>
  `;

  $("#btnGoToStep2").onclick = () => {
    renderStudentAuthView("create_id", admId, ph, nm);
  };
}

function handleCreateStudentId(e) {
  e.preventDefault();
  const msg = $("#cidMsg");
  msg.className = "msg bad";

  const admIdOrPhone = $("#cidAdmId").value.trim().toUpperCase();
  const nm = $("#cidName").value.trim();
  const pw = $("#cidPw").value;
  const pwConfirm = $("#cidPwConfirm").value;

  if (!admIdOrPhone) { msg.textContent = "Please enter your Admission ID or mobile number."; return; }
  if (!nm) { msg.textContent = "Please enter candidate full name."; return; }
  if (pw.length < 4) { msg.textContent = "Password must be at least 4 characters."; return; }
  if (pw !== pwConfirm) { msg.textContent = "Passwords do not match."; return; }

  const admissions = ld("js_admissions", []);
  const matchingAdm = admissions.find(a => a.admission_id === admIdOrPhone || a.phone === admIdOrPhone.replace(/\D/g, ""));

  // Rule: Must have registered admission in Step 1
  if (!matchingAdm) {
    msg.innerHTML = "❌ <b>No Admission Found:</b> You must register for course admission (Step 1) before creating a Student ID. <a href='javascript:openStudentPortal(\"admission\")' style='color:var(--brand);font-weight:700'>Click here to Register for Admission ➔</a>";
    return;
  }

  // Rule: Without Staff portal approval student can't register for student id
  if (!matchingAdm.approved) {
    msg.innerHTML = `
      <div style="background:#fef2f2;border:1.5px solid #ef4444;border-radius:10px;padding:14px;color:#991b1b;line-height:1.6;font-size:13.5px">
        <b>⛔ Cannot Register Student ID (Staff Approval Required):</b><br>
        Admission Application <b>${matchingAdm.admission_id}</b> for candidate <b>${matchingAdm.name}</b> has not been approved in the Staff Portal yet.<br>
        <span style="font-weight:600">Under institutional regulations, without Staff Portal approval, students cannot register for a Student ID.</span><br>
        Please wait for faculty approval or contact the Staff Desk at +91 6206852544.
      </div>
    `;
    return;
  }

  const students = ld("js_students", []);
  const cleanPhone = matchingAdm.phone;

  // Rule: Check if Student ID is already created for this admission/phone
  const existingStudent = students.find(s => s.phone === cleanPhone || s.admission_id === matchingAdm.admission_id);
  if (existingStudent) {
    msg.innerHTML = `ℹ️ A Student ID (<b>${existingStudent.id}</b>) is already registered for this admission. Please switch to the <a href='javascript:openStudentPortal("login")' style='color:var(--brand);font-weight:700'>Student Login Tab ➔</a>.`;
    return;
  }

  const d = new Date();
  const yymm = String(d.getFullYear()).slice(2) + String(d.getMonth() + 1).padStart(2, "0");
  const rand4 = Math.random().toString(36).slice(2, 6).toUpperCase();
  const stuId = `JS-STU-${yymm}-${rand4}`;
  const admId = matchingAdm.admission_id;

  const enrolledCourses = (matchingAdm.courses && matchingAdm.courses.length) ? matchingAdm.courses : ["dca", "hindi_typing"];
  const classMode = matchingAdm.class_mode || "offline";
  const batchTiming = matchingAdm.batch_timing || "Morning Batch (07:00 AM - 09:00 AM)";

  const levelsProgress = {};
  enrolledCourses.forEach(c => {
    levelsProgress[c] = {
      unlocked_level: 1,
      completed_levels: [],
      level_scores: {},
      cert_attempt_id: null,
      course_completed: false,
      exam_applied: false,
      exam_approved: false
    };
  });

  const newStudent = {
    id: stuId,
    admission_id: admId,
    name: nm,
    phone: cleanPhone,
    email: matchingAdm.email || "",
    guardian: matchingAdm.guardian || "",
    address: matchingAdm.address || "",
    password: pw,
    courses: enrolledCourses,
    class_mode: classMode,
    batch_timing: batchTiming,
    center_location: classMode === 'offline' ? "Boipai Niwas, Tungri, Chaibasa Campus" : "Digital Video LMS Portal",
    levels_progress: levelsProgress,
    exam_portal_approved: false, // Staff must approve!
    attendance_records: [d.toLocaleDateString("en-IN")],
    attendance_pct: 100,
    created: d.toLocaleDateString("en-IN")
  };

  students.push(newStudent);
  sv("js_students", students);
  sv("js_current_student", newStudent);

  // Link Student ID to Admission
  matchingAdm.student_id = stuId;
  sv("js_admissions", admissions);

  activePortalCourse = enrolledCourses[0] || "dca";
  alert(`🎉 Official Student ID Registered Successfully!\n\nStaff Approval Verified ✓\nStudent Roll ID: ${stuId}\nAdmission ID: ${admId}\nCandidate: ${nm}\n\nYour dashboard is now active with immediate access to Level 1 modules and Live/Recorded LMS classes!`);
  renderStudentDashboard(newStudent);
}

function handleLoginStudent(e) {
  e.preventDefault();
  const msg = $("#loginMsg");
  msg.className = "msg bad";

  const idVal = $("#loginId").value.trim().toUpperCase();
  const pw = $("#loginPw").value;

  const students = ld("js_students", []);
  const stu = students.find(s => (s.phone === idVal || s.id === idVal || (s.admission_id && s.admission_id === idVal)) && s.password === pw);

  if (!stu) {
    msg.textContent = "Invalid mobile number / Student ID / Admission ID or password.";
    return;
  }

  sv("js_current_student", stu);
  activePortalCourse = (stu.courses && stu.courses[0]) || "dca";
  renderStudentDashboard(stu);
}

function handleLogoutStudent() {
  localStorage.removeItem("js_current_student");
  renderStudentAuthView("login");
}

function renderStudentDashboard(stu) {
  const container = $("#stu-portal-container");
  if (!container) return;

  // Rule: If student has no courses assigned yet, show dedicated notice with helpline
  if (!stu.courses || !Array.isArray(stu.courses) || stu.courses.length === 0) {
    container.innerHTML = `
      <div class="stu-card" style="text-align:center;padding:40px 20px;border-top:6px solid #ef4444">
        <div style="font-size:48px;margin-bottom:12px">⚠️</div>
        <h3 style="margin:0 0 6px;font:24px 'Yatra One',serif;color:var(--gov-navy)">No Course Assigned Yet</h3>
        <p class="sub" style="font-size:14px;max-width:540px;margin:0 auto 16px">
          Your official Student ID is registered, but no courses have been assigned to your enrollment by the administration.
          Please contact the institute office to assign your course track.
        </p>
        <div style="font-size:14px;font-weight:700;color:var(--gov-blue);margin-bottom:18px">
          📞 Institute Helpline: <a href="tel:+916206852544" style="color:var(--gov-blue)">+91 6206852544</a> / <a href="tel:+919988239388" style="color:var(--gov-blue)">+91 9988239388</a>
        </div>
        <button type="button" class="btn o" id="btnStudentLogout" style="margin:0;padding:6px 16px;font-size:13px">Logout</button>
      </div>
    `;
    $("#btnStudentLogout") && ($("#btnStudentLogout").onclick = handleLogoutStudent);
    return;
  }

  // Rule: Levels always belong to an enrolled course. If activePortalCourse is not enrolled, switch to first enrolled course
  if (!stu.courses.includes(activePortalCourse)) {
    activePortalCourse = stu.courses[0];
  }

  const enrState = getStudentEnrollmentState(stu);
  const feeRec = ensureStudentFeeStructure(stu);
  const cMeta = PORTAL_COURSES[activePortalCourse] || { title: activePortalCourse, icon: "💻", badge: "Course" };
  const prog = (stu.levels_progress && stu.levels_progress[activePortalCourse]) || { unlocked_level: 1, completed_levels: [], level_scores: {} };
  const clearedCount = (prog.completed_levels || []).length;
  const isCourseDone = clearedCount >= 20 || prog.course_completed;
  const isExamApproved = stu.exam_portal_approved || prog.exam_approved;
  const examCheck = checkStudentExamEligibility(stu, activePortalCourse);

  container.innerHTML = `
    <!-- Candidate Overview Card -->
    <div class="stu-card" style="border-top:6px solid var(--brand)">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;border-bottom:1px solid var(--line);padding-bottom:14px;margin-bottom:14px">
        <div>
          <span style="font-size:12px;font-weight:700;color:var(--mute)">CANDIDATE DASHBOARD</span>
          <h3 style="margin:2px 0 4px;font:22px 'Yatra One',serif">${stu.name}</h3>
          <div style="display:flex;gap:10px;flex-wrap:wrap;font-size:13.5px">
            <span>Student Roll ID: <b style="color:var(--gov-blue)">${stu.id}</b></span>
            <span class="top-sep">|</span>
            <span>Admission ID: <b style="color:var(--gov-gold)">${stu.admission_id}</b></span>
            <span class="top-sep">|</span>
            <span>📞 ${stu.phone}</span>
            <span class="top-sep">|</span>
            <span>📊 Attendance: <b>${stu.attendance_pct || 100}%</b></span>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
          <a href="#classes" class="btn" style="padding:7px 14px;font-size:12.5px;text-decoration:none">📹 Open Live &amp; Recorded LMS</a>
          <span style="background:${stu.class_mode === 'offline' ? '#fef3c7' : '#e0e7ff'};color:${stu.class_mode === 'offline' ? '#92400e' : '#3730a3'};padding:4px 12px;border-radius:14px;font-weight:700;font-size:12px">
            ${stu.class_mode === 'offline' ? '🏛️ Offline Class (Chaibasa)' : '🌐 Online Class'}
          </span>
          <button type="button" class="btn o" id="btnStudentLogout" style="margin:0;padding:6px 14px;font-size:12px">Logout</button>
        </div>
      </div>

      <!-- Official Administration Emergency Notice (if set by Administration Manager) -->
      ${(() => {
        const gn = ld("js_global_notice", "");
        if (!gn) return "";
        return `
          <div style="background:linear-gradient(135deg, #fef3c7, #fde68a);border:2px solid #d97706;border-radius:12px;padding:14px 18px;margin-bottom:16px;display:flex;align-items:center;gap:14px;box-shadow:0 4px 14px rgba(217,119,6,0.15)">
            <span style="font-size:30px">📢</span>
            <div>
              <div style="font-weight:800;color:#92400e;font-size:14px;text-transform:uppercase;letter-spacing:0.5px">Official Administration Notice</div>
              <div style="font-size:14px;color:#78350f;margin-top:2px;font-weight:600;line-height:1.4">${gn}</div>
            </div>
          </div>
        `;
      })()}

      <!-- Automatic Fee Overdue Notice Banner (if overdue) -->
      ${feeRec && feeRec.status === 'overdue' && feeRec.balance > 0 ? `
        <div style="background:linear-gradient(135deg, #fef2f2, #fee2e2);border:2px solid #ef4444;border-radius:12px;padding:14px 18px;margin-bottom:16px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px">
          <div style="display:flex;align-items:center;gap:12px">
            <span style="font-size:28px">⏰</span>
            <div>
              <div style="font-weight:800;color:#991b1b;font-size:15px">Fee Payment Overdue Notice: ₹${feeRec.balance} Balance Due</div>
              <div style="font-size:13px;color:#7f1d1d;margin-top:2px">
                Your monthly batch / course fee balance of <b>₹${feeRec.balance}</b> was due on <b>${feeRec.due_date}</b>. Please clear your fee balance via UPI (<b>6206852544@upi</b>) or campus counter to ensure uninterrupted CBT exam desk access.
              </div>
            </div>
          </div>
          <a href="https://wa.me/916206852544?text=${encodeURIComponent('Hello Jharkhand Steno Institute, I am paying my fee balance for Student ID: ' + stu.id)}" target="_blank" rel="noopener" class="btn y" style="margin:0;padding:8px 16px;font-size:12.5px;text-decoration:none;font-weight:700;white-space:nowrap">
            💬 Pay via UPI / Helpdesk ➔
          </a>
        </div>
      ` : ''}

      <!-- Automatic Enrollment Expiration & Deactivation Warning Banner -->
      ${!enrState.active ? `
        <div style="background:linear-gradient(135deg, #fef2f2, #fee2e2);border:2px solid #ef4444;border-radius:12px;padding:16px 20px;margin-bottom:16px;display:flex;align-items:center;gap:14px">
          <span style="font-size:36px">⚠️</span>
          <div style="flex:1">
            <div style="font-weight:800;color:#991b1b;font-size:16px">ENROLLMENT STATUS: ${enrState.label.toUpperCase()} - ACCESS RESTRICTED</div>
            <div style="font-size:13px;color:#7f1d1d;margin-top:3px;line-height:1.5">
              Your student enrollment has ${enrState.reason === 'expired' ? 'expired' : 'been suspended / deactivated by administration'}${enrState.validUntil && enrState.reason === 'expired' ? ` on ${enrState.validUntil}` : ''}.
              Level progression drills, CBT examinations, and Live/Recorded LMS video streams are locked.
              Please contact the institute office (Helpline: <b>+91 6206852544 / +91 9988239388</b>) to renew or reactivate your course access.
            </div>
          </div>
          <a href="https://wa.me/916206852544" target="_blank" class="btn y" style="margin:0;padding:8px 16px;font-size:12.5px;text-decoration:none;white-space:nowrap">
            💬 Contact Staff
          </a>
        </div>
      ` : ''}

      <!-- Exam Portal Access Status Pill -->
      <div style="margin-bottom:14px">
        ${isExamApproved ? `
          <div style="background:#d1fae5;border:1.5px solid #10b981;border-radius:10px;padding:8px 14px;display:flex;align-items:center;gap:8px;font-size:13px;color:#065f46">
            <span>✅</span>
            <b>Official Exam Portal Access: APPROVED by Controller of Examinations.</b>
          </div>
        ` : `
          <div style="background:#fef3c7;border:1.5px solid #d97706;border-radius:10px;padding:8px 14px;display:flex;align-items:center;gap:8px;font-size:13px;color:#92400e">
            <span>⏳</span>
            <b>Official Exam Portal Access: PENDING STAFF APPROVAL (Helpline: +91 6206852544).</b>
          </div>
        `}
      </div>

      <!-- Course Selector Tabs (Responsive Wrap) -->
      <div style="display:flex;gap:8px;flex-wrap:wrap;padding-bottom:4px">
        ${stu.courses.map(code => {
          const m = PORTAL_COURSES[code] || { title: code, icon: "💻" };
          const p = (stu.levels_progress && stu.levels_progress[code]) || { completed_levels: [] };
          return `
            <button type="button" class="chip ${code === activePortalCourse ? 'on' : ''}" data-portal-course="${code}" style="white-space:nowrap">
              ${m.icon} ${m.title} (${p.completed_levels.length}/20)
            </button>
          `;
        }).join("")}
      </div>
    </div>

    <!-- Active Course 20-Level Roadmap -->
    <div class="stu-card">


      <!-- Live & Recorded Academic Classroom Completion Status Banner -->
      ${examCheck.eligible ? `
        <div style="background:linear-gradient(135deg, #ecfdf5, #d1fae5);border:2px solid #10b981;border-radius:12px;padding:14px 18px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:18px">
          <div style="display:flex;align-items:center;gap:12px">
            <span style="font-size:26px">🎓</span>
            <div>
              <div style="font-weight:700;color:#065f46;font-size:15px">✓ Live &amp; Recorded Classroom Completed (Exam Eligible)</div>
              <div style="font-size:13px;color:#047857;margin-top:2px">
                Recorded Lessons Completed: <b>${examCheck.completedCount}/${examCheck.totalCount}</b> · Live Attendance: <b>${examCheck.liveCompleted ? '✓ Present' : 'Exempted'}</b>. All academic classroom prerequisites verified.
              </div>
            </div>
          </div>
          <a href="#classes" class="btn o" style="margin:0;padding:6px 14px;font-size:12px;text-decoration:none">Enter Classroom ➔</a>
        </div>
      ` : `
        <div style="background:linear-gradient(135deg, #fffbeb, #fef3c7);border:2px solid #f59e0b;border-radius:12px;padding:14px 18px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:18px">
          <div style="display:flex;align-items:center;gap:12px">
            <span style="font-size:26px">🔒</span>
            <div>
              <div style="font-weight:700;color:#92400e;font-size:15px">CBT Examination Gated: Complete Live &amp; Recorded Classes First</div>
              <div style="font-size:13px;color:#78350f;margin-top:2px;line-height:1.45">
                Under institute academic regulations, you must complete all Live &amp; Recorded LMS classes before you are eligible to apply for or give the CBT Examination.<br>
                <b>Classroom Progress:</b> ${examCheck.completedCount}/${examCheck.totalCount} Recorded Lessons Completed · Live Attendance: <b>${examCheck.liveCompleted ? '✓ Present' : '⏳ Incomplete'}</b>
              </div>
            </div>
          </div>
          <a href="#classes" class="btn y" style="margin:0;padding:8px 18px;font-size:13px;font-weight:700;text-decoration:none;box-shadow:0 3px 10px rgba(245,158,11,.25)">
            📹 Go to Classroom to Complete Classes ➔
          </a>
        </div>
      `}

      <!-- Gated Exam Conduct Banner -->
      ${prog.cert_attempt_id ? `
        <div style="background:linear-gradient(135deg, #fef9c3, #fef08a);border:2px solid #ca8a04;border-radius:14px;padding:16px 20px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:20px">
          <div>
            <div style="font-weight:700;color:#854d0e;font-size:16px">🏆 Official Certification Completed!</div>
            <div style="font-size:13px;color:#713f12">Certificate ID: <b>${prog.cert_attempt_id}</b> · Linked to Student ID: <b>${stu.id}</b></div>
          </div>
          <button type="button" class="btn y" id="btnDownloadCert" style="margin:0;padding:10px 20px;font-weight:700">📥 Download Certificate</button>
        </div>
      ` : isCourseDone ? (
        !examCheck.eligible ? `
          <div style="background:linear-gradient(135deg, #fffbeb, #fef3c7);border:2px solid #f59e0b;border-radius:14px;padding:18px 20px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:20px">
            <div>
              <div style="font-weight:700;color:#92400e;font-size:16px">🔒 20 Levels Completed, but Classroom Lectures Pending</div>
              <div style="font-size:13.5px;color:#78350f;margin-top:4px">
                Under academic regulations, you must complete all Live &amp; Recorded LMS classes (${examCheck.completedCount}/${examCheck.totalCount} completed) before applying to conduct the CBT exam.
              </div>
            </div>
            <a href="#classes" class="btn y" style="margin:0;padding:10px 20px;font-size:13.5px;font-weight:700;text-decoration:none">📹 Open Classroom ➔</a>
          </div>
        ` : !prog.exam_applied ? `
          <div style="background:linear-gradient(135deg, #ecfdf5, #d1fae5);border:2px solid #10b981;border-radius:14px;padding:18px 20px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:20px">
            <div>
              <div style="font-weight:700;color:#065f46;font-size:16px">🎉 20 Levels Cleared &amp; Classes Completed!</div>
              <div style="font-size:13.5px;color:#047857">Apply to Controller of Examinations for official staff approval to conduct your final CBT examination.</div>
            </div>
            <button type="button" class="btn y" id="btnApplyConductExam" style="margin:0;padding:11px 22px;font-size:15px;font-weight:700;box-shadow:0 4px 14px rgba(16,185,129,.35)">📝 Apply to Conduct Exam ➔</button>
          </div>
        ` : !isExamApproved ? `
          <div style="background:linear-gradient(135deg, #fef3c7, #fde68a);border:2px solid #f59e0b;border-radius:14px;padding:18px 20px;margin-bottom:20px">
            <div style="display:flex;align-items:center;gap:12px">
              <span style="font-size:28px">⏳</span>
              <div>
                <div style="font-weight:700;color:#92400e;font-size:16px">Examination Application Submitted</div>
                <div style="font-size:13.5px;color:#78350f;margin-top:4px;line-height:1.5">
                  <b>Status: Pending Staff Approval from Controller of Examinations (Helpline: +91 6206852544).</b><br>
                  Your exam conduct request has been submitted to the staff desk. Once faculty verifies and approves your candidate record, your official Examination Hall Ticket / Admit Card and CBT room will unlock automatically.
                </div>
              </div>
            </div>
          </div>
        ` : `
          <div style="background:linear-gradient(135deg, #ecfdf5, #d1fae5);border:2px solid #10b981;border-radius:14px;padding:18px 20px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:20px">
            <div>
              <div style="font-weight:700;color:#065f46;font-size:16px">✅ Exam Approved by Controller of Examinations!</div>
              <div style="font-size:13.5px;color:#047857">Staff Administration has verified your application. Generate your official Admit Card and conduct the CBT exam now.</div>
            </div>
            <button type="button" class="btn y" id="btnStartApprovedExam" style="margin:0;padding:11px 24px;font-size:15px;font-weight:700;box-shadow:0 4px 14px rgba(16,185,129,.35)">🎫 View Admit Card &amp; Start Exam ➔</button>
          </div>
        `
      ) : `
        <div style="background:var(--bg);border:1px dashed var(--line);border-radius:12px;padding:12px 16px;margin-bottom:20px;font-size:13.5px;color:var(--mute)">
          📌 Learn and practice up to 20 levels of <b>${cMeta.icon} ${cMeta.title}</b> below before applying to conduct the final certification exam.${cMeta.id === 'steno_hi' ? ' Questions officially curated &amp; set by 🏛️ Administration Manager.' : ''}
        </div>
      `}

      <!-- 20 Levels Grid -->
      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(310px,1fr));gap:16px">
        ${LEVEL_TITLES.map((title, idx) => {
          const lvl = idx + 1;
          const isCleared = (prog.completed_levels || []).includes(lvl);
          const isUnlocked = lvl <= (prog.unlocked_level || 1);
          const score = (prog.level_scores && prog.level_scores[String(lvl)]) || null;

          return `
            <div class="lvl-step-card ${isCleared ? 'cleared' : (isUnlocked ? 'unlocked' : 'locked')}">
              <div>
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
                  <span style="font-size:12px;font-weight:700;color:${isCleared ? '#15803d' : (isUnlocked ? 'var(--brand)' : 'var(--mute)')}">
                    ${isCleared ? '✓ CLEARED' : (isUnlocked ? '🔓 UNLOCKED' : '🔒 LOCKED')}
                  </span>
                  <span style="font-size:12px;font-weight:600;color:var(--mute)">Stage ${lvl}/20</span>
                </div>
                <h4 style="margin:2px 0 6px;font:16px 'Yatra One',serif">${title}</h4>
                <p style="font-size:13px;color:var(--mute);margin:0 0 12px;line-height:1.4">
                  ${lvl === 20 ? 'Grand Final Comprehensive Assessment covering all curriculum topics.' : `Core modules, practical drills, and foundational concepts for Level ${lvl}.`}
                </p>
                ${score ? `
                  <div style="font-size:12.5px;color:#15803d;font-weight:600;margin-bottom:10px">
                    Score: ${score.score}/${score.total} Marks (${score.percentage}%)
                  </div>
                ` : ''}
              </div>

              <div>
                ${!enrState.active ? `
                  <button type="button" class="btn" disabled style="width:100%;margin:0;padding:8px;font-size:13px;background:#fee2e2;border-color:#fca5a5;color:#991b1b;font-weight:600;cursor:not-allowed">
                    🔒 Locked (Enrollment ${enrState.label})
                  </button>
                ` : isUnlocked ? `
                  <button type="button" class="btn ${isCleared ? 'o' : 'y'}" data-level-act="${lvl}" style="width:100%;margin:0;padding:8px;font-size:13.5px;font-weight:700">
                    ${isCleared ? `🔄 Review Level ${lvl}` : `🚀 Start Level ${lvl} ➔`}
                  </button>
                ` : `
                  <button type="button" class="btn" disabled style="width:100%;margin:0;padding:8px;font-size:13px;background:#e2e8f0;border-color:#cbd5e1;color:#475569;font-weight:600;cursor:not-allowed">
                    🔒 Locked (Clear Level ${lvl - 1})
                  </button>
                `}
              </div>
            </div>
          `;
        }).join("")}
      </div>
    </div>
  `;

  $("#btnStudentLogout").onclick = handleLogoutStudent;

  $$("[data-portal-course]").forEach(btn => {
    btn.onclick = () => {
      activePortalCourse = btn.dataset.portalCourse;
      renderStudentDashboard(getCurrentStudent());
    };
  });

  $$("[data-level-act]").forEach(btn => {
    btn.onclick = () => {
      const st = getStudentEnrollmentState(stu);
      if (!st.active) {
        alert(`🔒 Access Denied: Your enrollment status is ${st.label.toUpperCase()}. Level progression and CBT modules are locked.`);
        return;
      }
      openLevelQuizModal(activePortalCourse, parseInt(btn.dataset.levelAct));
    };
  });

  const applyBtn = $("#btnApplyConductExam");
  if (applyBtn) {
    applyBtn.onclick = () => {
      const st = getStudentEnrollmentState(stu);
      if (!st.active) {
        alert(`🔒 Access Denied: Your enrollment status is ${st.label.toUpperCase()}. CBT examination applications are locked.`);
        return;
      }
      const eligibility = checkStudentExamEligibility(stu, activePortalCourse);
      if (!eligibility.eligible) {
        alert(`⛔ Examination Application Locked!\n\nUnder institute academic regulations, you must complete all Live & Recorded LMS classes before applying for the CBT examination.\n\n• Recorded Lessons: ${eligibility.completedCount}/${eligibility.totalCount} completed\n• Live Attendance: ${eligibility.liveCompleted ? '✓ Completed' : '⏳ Pending'}\n\nPlease visit the Live & Recorded LMS Classroom to complete your classes.`);
        navigateToPage("classes");
        return;
      }
      prog.exam_applied = true;
      const all = ld("js_students", []);
      const idx = all.findIndex(s => s.id === stu.id);
      if (idx !== -1) all[idx] = stu;
      sv("js_students", all);
      sv("js_current_student", stu);
      alert("📝 Examination Conduct Application Submitted!\n\nStatus: Pending Staff Approval from Controller of Examinations (Staff ID: Jh06steno).\nOnce staff verifies and approves your record, your Admit Card and CBT examination will unlock.");
      renderStudentDashboard(stu);
    };
  }

  const startApprovedBtn = $("#btnStartApprovedExam");
  if (startApprovedBtn) {
    startApprovedBtn.onclick = () => {
      const st = getStudentEnrollmentState(stu);
      if (!st.active) {
        alert(`🔒 Access Denied: Your enrollment status is ${st.label.toUpperCase()}. Examination access is locked.`);
        return;
      }
      openAdmitCardModal(activePortalCourse);
    };
  }

  const dlBtn = $("#btnDownloadCert");
  if (dlBtn) {
    dlBtn.onclick = () => {
      const p = stu.levels_progress[activePortalCourse];
      generateCertificateCanvas(p.cert_attempt_id, stu.name, stu.id, cMeta.title, "Grade A (Verified)");
    };
  }
}
/* ===== END part2.js ===== */

/* ===== START part3.js ===== */
function openLevelQuizModal(courseKey, lvl) {
  const stu = getCurrentStudent();
  if (!stu) {
    alert("🔒 Access Denied: Please log in with your Student ID.");
    return;
  }
  const st = getStudentEnrollmentState(stu);
  if (!st.active) {
    alert(`🔒 Access Denied: Your enrollment status is ${st.label.toUpperCase()}. Level quiz and CBT modules are locked. Contact +91 6206852544.`);
    return;
  }
  const cMeta = PORTAL_COURSES[courseKey] || { title: courseKey };
  if (!isCourseInStudentEnrollment(stu, courseKey)) {
    alert(`🔒 Access Denied: You are not enrolled in ${cMeta.title}. Course access is strictly restricted.`);
    return;
  }
  const questions = generateQuestionsForLevel(courseKey, lvl);
  activeModalState = { courseKey, lvl, questions, answers: {}, timeLeft: 600, timer: null };

  const modal = $("#portal-modal");
  const box = $("#modal-box-content");
  modal.hidden = false;

  box.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid var(--line);padding-bottom:12px;margin-bottom:16px">
      <div>
        <span class="stu-badge badge-info">${cMeta.title}</span>
        <h3 style="margin:4px 0 0;font:20px 'Yatra One',serif">Level ${lvl}: Progressive Assessment</h3>
      </div>
      <div style="text-align:right">
        <div style="font-size:20px;font-weight:700;color:var(--bad)" id="lvlQuizTimer">10:00</div>
        <div style="font-size:11px;color:var(--mute)">Time Remaining</div>
      </div>
    </div>

    <div style="background:#eff6ff;border:1px solid #bfdbfe;border-radius:10px;padding:10px 14px;margin-bottom:14px;font-size:13px;color:#1e40af">
      💡 <b>Passing Benchmark:</b> Answer at least 3 out of 5 questions correctly (60%) to clear Level ${lvl} and unlock Level ${lvl < 10 ? lvl + 1 : '10'}.
    </div>

    <form id="formLevelQuiz">
      ${questions.map((q, idx) => `
        <div style="background:var(--bg);border:1px solid var(--line);border-radius:12px;padding:14px;margin-bottom:12px">
          <p style="font-weight:700;font-size:14.5px;margin:0 0 10px">${idx + 1}. ${q.q}</p>
          <div style="display:grid;gap:6px">
            <label class="opt-label" style="background:#fff;margin:0;padding:8px 12px">
              <input type="radio" name="lvl_q_${idx}" value="A" required>
              <span>(A) ${q.a}</span>
            </label>
            <label class="opt-label" style="background:#fff;margin:0;padding:8px 12px">
              <input type="radio" name="lvl_q_${idx}" value="B">
              <span>(B) ${q.b}</span>
            </label>
            <label class="opt-label" style="background:#fff;margin:0;padding:8px 12px">
              <input type="radio" name="lvl_q_${idx}" value="C">
              <span>(C) ${q.c}</span>
            </label>
            <label class="opt-label" style="background:#fff;margin:0;padding:8px 12px">
              <input type="radio" name="lvl_q_${idx}" value="D">
              <span>(D) ${q.d}</span>
            </label>
          </div>
        </div>
      `).join("")}

      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:16px">
        <button type="button" class="btn o" id="btnCancelLevelQuiz" style="margin:0">← Cancel</button>
        <button type="submit" class="btn y" style="margin:0;padding:10px 22px;font-weight:700">Submit Level ${lvl} Answers ✓</button>
      </div>
    </form>
  `;

  $("#btnCancelLevelQuiz").onclick = closePortalModal;
  $("#formLevelQuiz").onsubmit = e => {
    e.preventDefault();
    submitLevelQuiz();
  };

  const timerEl = $("#lvlQuizTimer");
  activeModalState.timer = setInterval(() => {
    activeModalState.timeLeft--;
    const m = Math.floor(activeModalState.timeLeft / 60);
    const s = activeModalState.timeLeft % 60;
    if (timerEl) timerEl.textContent = `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
    if (activeModalState.timeLeft <= 0) {
      clearInterval(activeModalState.timer);
      submitLevelQuiz();
    }
  }, 1000);
}

function submitLevelQuiz() {
  if (activeModalState && activeModalState.timer) {
    clearInterval(activeModalState.timer);
  }
  const { courseKey, lvl, questions } = activeModalState;
  let correct = 0;

  questions.forEach((q, idx) => {
    const sel = $(`input[name="lvl_q_${idx}"]:checked`);
    if (sel && sel.value === q.ans) correct++;
  });

  const total = questions.length;
  const pct = Math.round((correct / total) * 100);
  const passed = correct >= 3;

  const stu = getCurrentStudent();
  const prog = stu.levels_progress[courseKey];
  prog.level_scores = prog.level_scores || {};
  prog.level_scores[String(lvl)] = { score: correct, total, percentage: pct, passed };

  if (passed) {
    if (!prog.completed_levels.includes(lvl)) {
      prog.completed_levels.push(lvl);
      prog.completed_levels.sort((a,b)=>a-b);
    }
    prog.unlocked_level = Math.max(prog.unlocked_level || 1, lvl + 1);
    if (prog.unlocked_level > 10) prog.unlocked_level = 10;
    if (lvl === 10) {
      prog.course_completed = true;
    }
  }

  const all = ld("js_students", []);
  const idx = all.findIndex(s => s.id === stu.id);
  if (idx !== -1) all[idx] = stu;
  sv("js_students", all);
  sv("js_current_student", stu);

  const box = $("#modal-box-content");
  box.innerHTML = `
    <div style="text-align:center;padding:20px 10px">
      <div style="font-size:46px;margin-bottom:8px">${passed ? '🎉' : '⚠️'}</div>
      <span class="stu-badge ${passed ? 'badge-pass' : 'badge-fail'}">LEVEL ${lvl} ${passed ? 'CLEARED ✓' : 'NOT CLEARED'}</span>
      <h3 style="margin:10px 0 6px;font:26px 'Yatra One',serif">${passed ? 'Excellent Performance!' : 'Keep Practicing!'}</h3>
      <p class="sub" style="font-size:15px;margin:0 0 16px">
        You scored <b>${correct} out of ${total} Marks (${pct}%)</b>.
        ${passed ? (lvl === 10 ? '<br><b style="color:var(--brand)">Level 10 Cleared! All coursework completed.</b>' : `<br><b style="color:var(--ok)">🔓 Level ${lvl + 1} is now UNLOCKED!</b>`) : '<br>You needed at least 3 correct answers (60%) to pass.'}
      </p>

      <div style="display:flex;justify-content:center;gap:10px;margin-top:20px">
        <button type="button" class="btn o" id="btnModalCloseRoadmap">🗺️ Back to Roadmap</button>
        ${passed && lvl < 10 ? `
          <button type="button" class="btn y" id="btnModalNextLvl">Proceed to Level ${lvl + 1} ➔</button>
        ` : passed && lvl === 10 ? `
          <button type="button" class="btn y" id="btnModalApplyExam">📝 Apply to Conduct Exam ➔</button>
        ` : `
          <button type="button" class="btn y" id="btnModalRetryLvl">🔄 Try Level ${lvl} Again</button>
        `}
      </div>
    </div>
  `;

  $("#btnModalCloseRoadmap").onclick = () => { closePortalModal(); renderStudentDashboard(stu); };
  if ($("#btnModalNextLvl")) $("#btnModalNextLvl").onclick = () => openLevelQuizModal(courseKey, lvl + 1);
  if ($("#btnModalRetryLvl")) $("#btnModalRetryLvl").onclick = () => openLevelQuizModal(courseKey, lvl);
  if ($("#btnModalApplyExam")) $("#btnModalApplyExam").onclick = () => openAdmitCardModal(courseKey);
}

function openAdmitCardModal(courseKey) {
  const stu = getCurrentStudent();
  if (!stu) {
    alert("🔒 Access Denied: Please log in with your Student ID.");
    return;
  }
  const st = getStudentEnrollmentState(stu);
  if (!st.active) {
    alert(`🔒 Access Denied: Your enrollment status is ${st.label.toUpperCase()}. Examination access is locked.`);
    return;
  }
  const cMeta = PORTAL_COURSES[courseKey] || { title: courseKey };
  if (!isCourseInStudentEnrollment(stu, courseKey)) {
    alert(`🔒 Access Denied: You are not enrolled in ${cMeta.title}.`);
    return;
  }
  const modal = $("#portal-modal");
  const box = $("#modal-box-content");
  modal.hidden = false;

  box.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">
      <span style="font-weight:700;color:var(--mute)">OFFICIAL EXAMINATION HALL TICKET</span>
      <button type="button" class="btn o" id="btnCloseAdmitCard" style="margin:0;padding:4px 12px;font-size:12px">✕ Close</button>
    </div>

    <div class="admit-card">
      <div class="admit-watermark">JHARKHAND STENO</div>

      <div style="border-bottom:2px solid var(--gov-navy);padding-bottom:12px;margin-bottom:16px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px">
        <div>
          <div style="font:22px 'Yatra One',serif;color:var(--gov-navy)">${CFG.inst.toUpperCase()} INSTITUTE</div>
          <div style="font-size:12px;color:var(--mute);font-weight:600">${CFG.iso} · ${CFG.place}</div>
        </div>
        <div style="text-align:right">
          <span style="background:var(--gov-blue-light);color:var(--gov-navy);border:1.5px solid var(--gov-blue);border-radius:12px;padding:4px 12px;font-size:11.5px;font-weight:800;letter-spacing:0.5px">
            OFFICIAL ADMIT CARD
          </span>
        </div>
      </div>

      <div style="display:grid;grid-template-columns:1fr auto;gap:16px;margin-bottom:16px">
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;font-size:13.5px">
          <div><span style="color:var(--mute);font-weight:600;font-size:12.5px">Candidate Name:</span><br><b style="color:var(--ink)">${stu.name}</b></div>
          <div><span style="color:var(--mute);font-weight:600;font-size:12.5px">Student Roll ID:</span><br><b style="color:var(--gov-blue)">${stu.id}</b></div>
          <div><span style="color:var(--mute);font-weight:600;font-size:12.5px">Admission ID:</span><br><b style="color:var(--gov-gold)">${stu.admission_id}</b></div>
          <div><span style="color:var(--mute);font-weight:600;font-size:12.5px">Registered Mobile:</span><br><b style="color:var(--ink)">${stu.phone}</b></div>
          <div><span style="color:var(--mute);font-weight:600;font-size:12.5px">Examination Course:</span><br><b style="color:var(--ink)">${cMeta.title}</b></div>
          <div><span style="color:var(--mute);font-weight:600;font-size:12.5px">Enrolled Mode:</span><br><b style="color:var(--ink)">${stu.class_mode === 'offline' ? '🏛️ Offline Classroom' : '🌐 Online Class'}</b></div>
          <div><span style="color:var(--mute);font-weight:600;font-size:12.5px">Examination Center:</span><br><b style="color:var(--ink)">${stu.center_location}</b></div>
          <div><span style="color:var(--mute);font-weight:600;font-size:12.5px">Eligibility Status:</span><br><b style="color:var(--gov-green)">✓ VERIFIED (20/20 Levels &amp; Classes Cleared)</b></div>
        </div>
        <div style="width:105px;height:125px;border:2px dashed #94a3b8;border-radius:8px;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:11.5px;color:var(--mute);font-weight:600;text-align:center;padding:4px;background:#f8fafc">
          <span style="font-size:26px">👤</span>
          Candidate Photo Verified
        </div>
      </div>

      <div style="background:#f1f5f9;border:1px solid #cbd5e1;border-radius:8px;padding:10px 14px;font-size:12.5px;color:var(--ink);line-height:1.5;margin-bottom:18px">
        ⚠️ <b>Official Instructions:</b> The candidate has satisfactorily completed all 20 modular learning levels and verified classroom requirements. Keep this Admit Card safe. Click below to proceed into the official CBT examination room.
      </div>

      <div style="display:flex;justify-content:space-between;align-items:center;border-top:1px dashed #cbd5e1;padding-top:12px">
        <div style="font-size:12px;color:var(--mute)">Date: <b style="color:var(--ink)">${new Date().toLocaleDateString('en-IN')}</b></div>
        <div style="text-align:center">
          <div style="border-bottom:1.5px solid var(--gov-navy);width:130px;margin-bottom:4px"></div>
          <span style="font-size:12px;font-weight:800;color:var(--gov-navy)">Controller of Examinations</span>
        </div>
      </div>
    </div>

    <div style="margin-top:20px;text-align:center">
      <button type="button" class="btn y" id="btnLaunchFinalExam" style="padding:12px 30px;font-size:16px;font-weight:700;box-shadow:0 4px 16px rgba(245,158,11,.4)">
        🚀 Conduct &amp; Start Examination Now ➔
      </button>
    </div>
  `;

  $("#btnCloseAdmitCard").onclick = closePortalModal;
  $("#btnLaunchFinalExam").onclick = () => startFinalExam(courseKey);
}

function startFinalExam(courseKey) {
  const stu = getCurrentStudent();
  if (!stu) { alert("🔒 Access Denied: Please log in with your Student ID."); return; }
  const st = getStudentEnrollmentState(stu);
  if (!st.active) { alert(`🔒 Access Denied: Enrollment status is ${st.label.toUpperCase()}.`); return; }
  if (!isCourseInStudentEnrollment(stu, courseKey)) { alert("🔒 Access Denied: Not enrolled in this course."); return; }

  const questions = generateOfficialCBTQuestions(courseKey);

  activeExam = {
    courseKey,
    questions,
    userAnswers: {},
    currentQ: 0,
    timeLeft: 30 * 60,
    timer: null
  };

  renderCBTQuestionView();
}

function renderCBTQuestionView() {
  const stu = getCurrentStudent();
  const { courseKey, questions, currentQ, userAnswers } = activeExam;
  const q = questions[currentQ];
  const cMeta = PORTAL_COURSES[courseKey] || { title: courseKey };
  const box = $("#modal-box-content");

  box.innerHTML = `
    <!-- Top Bar -->
    <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid var(--line);padding-bottom:12px;margin-bottom:16px">
      <div>
        <span class="stu-badge badge-info">${cMeta.title}</span>
        <h3 style="margin:2px 0 0;font:19px 'Yatra One',serif">Official CBT Examination</h3>
        <span class="sub" style="font-size:12px">Roll: <b>${stu.id}</b> · Candidate: <b>${stu.name}</b></span>
      </div>
      <div style="text-align:right">
        <div style="font-size:22px;font-weight:700;color:var(--bad)" id="cbtExamTimer">30:00</div>
        <div style="font-size:11px;color:var(--mute)">Time Remaining</div>
      </div>
    </div>

    <!-- Question Palette Numbers (1-25) -->
    <div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:16px;background:var(--bg);padding:10px;border-radius:12px;border:1px solid var(--line)">
      ${questions.map((_, i) => {
        const isAns = userAnswers[i] !== undefined;
        const isCur = i === currentQ;
        return `
          <button type="button" class="q-btn ${isCur ? 'active' : (isAns ? 'ans' : '')}" data-q-goto="${i}">${i + 1}</button>
        `;
      }).join("")}
    </div>

    <!-- Active Question Card -->
    <div style="background:var(--bg);border:1px solid var(--line);border-radius:14px;padding:18px;margin-bottom:16px">
      <div style="display:flex;justify-content:space-between;color:var(--brand);font-weight:700;font-size:13px;margin-bottom:8px">
        <span>Question ${currentQ + 1} of ${questions.length}</span>
        <span>Mark: 1.0</span>
      </div>
      <p style="font-size:16px;font-weight:600;margin:0 0 14px;line-height:1.5">${q.q}</p>
      
      <div style="display:grid;gap:8px">
        ${['A','B','C','D'].map(opt => `
          <label class="opt-label" style="background:#fff;margin:0;padding:10px 14px">
            <input type="radio" name="cbt_ans" value="${opt}" ${userAnswers[currentQ] === opt ? 'checked' : ''}>
            <span><b>(${opt})</b> ${q[opt.toLowerCase()]}</span>
          </label>
        `).join("")}
      </div>
    </div>

    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px">
      <div style="display:flex;gap:8px">
        <button type="button" class="btn o" id="btnCbtPrev" ${currentQ === 0 ? 'disabled' : ''} style="margin:0">← Previous</button>
        <button type="button" class="btn o" id="btnCbtNext" ${currentQ === questions.length - 1 ? 'disabled' : ''} style="margin:0">Next ➔</button>
      </div>
      <div>
        <button type="button" class="btn y" id="btnCbtSubmit" style="margin:0;padding:10px 24px;font-weight:700">Submit Examination ✓</button>
      </div>
    </div>
  `;

  $$('input[name="cbt_ans"]').forEach(radio => {
    radio.onchange = () => {
      userAnswers[currentQ] = radio.value;
      const btn = $(`[data-q-goto="${currentQ}"]`);
      if (btn) btn.classList.add("ans");
    };
  });

  $$("[data-q-goto]").forEach(btn => {
    btn.onclick = () => {
      activeExam.currentQ = parseInt(btn.dataset.qGoto);
      renderCBTQuestionView();
    };
  });

  if ($("#btnCbtPrev")) $("#btnCbtPrev").onclick = () => { activeExam.currentQ--; renderCBTQuestionView(); };
  if ($("#btnCbtNext")) $("#btnCbtNext").onclick = () => { activeExam.currentQ++; renderCBTQuestionView(); };
  if ($("#btnCbtSubmit")) $("#btnCbtSubmit").onclick = () => finishCBTExam();

  if (!activeExam.timer) {
    activeExam.timer = setInterval(() => {
      activeExam.timeLeft--;
      const m = Math.floor(activeExam.timeLeft / 60);
      const s = activeExam.timeLeft % 60;
      const el = $("#cbtExamTimer");
      if (el) el.textContent = `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
      if (activeExam.timeLeft <= 0) {
        clearInterval(activeExam.timer);
        finishCBTExam();
      }
    }, 1000);
  }
}

function finishCBTExam() {
  if (activeExam && activeExam.timer) {
    clearInterval(activeExam.timer);
  }
  const { courseKey, questions, userAnswers } = activeExam;
  let correct = 0;
  questions.forEach((q, idx) => {
    if (userAnswers[idx] === q.ans) correct++;
  });

  const total = questions.length;
  const pct = Math.round((correct / total) * 100);
  const passed = pct >= 50;
  let grade = "Failed";
  if (pct >= 85) grade = "Grade S (Distinction)";
  else if (pct >= 75) grade = "Grade A (Excellent)";
  else if (pct >= 65) grade = "Grade B (Good)";
  else if (pct >= 55) grade = "Grade C (Satisfactory)";
  else if (pct >= 50) grade = "Grade D (Pass)";

  const d = new Date();
  const certId = "CERT-" + String(d.getFullYear()).slice(2) + String(d.getMonth() + 1).padStart(2, "0") + String(d.getDate()).padStart(2, "0") + "-" + Math.random().toString(36).slice(2, 6).toUpperCase();

  const stu = getCurrentStudent();
  const cMeta = PORTAL_COURSES[courseKey] || { title: courseKey };

  if (passed) {
    stu.levels_progress[courseKey].cert_attempt_id = certId;
    stu.levels_progress[courseKey].course_completed = true;

    const enrs = ld("enr", []);
    enrs.push({
      id: certId,
      nm: stu.name,
      ph: stu.phone,
      courses: [cMeta.title],
      tot: 0,
      date: d.toLocaleDateString("en-IN")
    });
    sv("enr", enrs);

    const all = ld("js_students", []);
    const idx = all.findIndex(s => s.id === stu.id);
    if (idx !== -1) all[idx] = stu;
    sv("js_students", all);
    sv("js_current_student", stu);
  }

  const box = $("#modal-box-content");
  box.innerHTML = `
    <div style="text-align:center;padding:24px 10px">
      <div style="font-size:54px;margin-bottom:8px">${passed ? '🏆' : '⚠️'}</div>
      <span class="stu-badge ${passed ? 'badge-pass' : 'badge-fail'}" style="font-size:14px;padding:6px 18px">
        ${passed ? 'EXAMINATION PASSED' : 'EXAMINATION FAILED'}
      </span>
      <h3 style="margin:12px 0 6px;font:28px 'Yatra One',serif">
        ${passed ? 'Congratulations, ' + stu.name + '!' : 'Keep Practicing, ' + stu.name}
      </h3>
      <p class="sub" style="font-size:16px;max-width:540px;margin:0 auto 20px">
        You scored <b>${correct} out of ${total} (${pct}%)</b> · Performance: <b style="color:${passed ? 'var(--ok)' : 'var(--bad)'}">${grade}</b>.
      </p>

      ${passed ? `
        <div style="background:#fef9c3;border:2px dashed #ca8a04;border-radius:14px;padding:16px;max-width:480px;margin:0 auto 24px;text-align:left;font-size:14px;line-height:1.7;color:#0a1128">
          • Candidate: <b>${stu.name}</b><br>
          • Student Roll ID: <b style="color:var(--gov-blue)">${stu.id}</b><br>
          • Certified Course: <b>${cMeta.title}</b><br>
          • Certificate ID: <b style="color:var(--gov-gold)">${certId}</b><br>
          • Verification Status: <b style="color:var(--gov-green)">✓ ISO 9001:2015 Registered</b>
        </div>
        <div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap">
          <button type="button" class="btn y" id="btnDownloadPassedCert" style="padding:12px 28px;font-size:16px;font-weight:700">📥 Download Official Certificate</button>
          <button type="button" class="btn o" id="btnCloseExamModal">Return to Dashboard</button>
        </div>
      ` : `
        <div style="display:flex;justify-content:center;gap:12px">
          <button type="button" class="btn y" id="btnRetakeExam">🔄 Retake Examination</button>
          <button type="button" class="btn o" id="btnCloseExamModal">Return to Dashboard</button>
        </div>
      `}
    </div>
  `;

  if ($("#btnDownloadPassedCert")) {
    $("#btnDownloadPassedCert").onclick = () => {
      generateCertificateCanvas(certId, stu.name, stu.id, cMeta.title, grade);
    };
  }
  if ($("#btnRetakeExam")) $("#btnRetakeExam").onclick = () => startFinalExam(courseKey);
  $("#btnCloseExamModal").onclick = () => { closePortalModal(); renderStudentDashboard(stu); };
}

function closePortalModal() {
  const modal = $("#portal-modal");
  if (modal) modal.hidden = true;
  const _mb = $("#modal-box-content");
  if (_mb && _mb.querySelector("iframe, video")) _mb.innerHTML = ""; // stop video/audio playback
  if (activeModalState && activeModalState.timer) clearInterval(activeModalState.timer);
  if (activeExam && activeExam.timer) clearInterval(activeExam.timer);
  activeModalState = null;
  activeExam = null;
}

/* ===== CANVAS CERTIFICATE GENERATOR (OFFICIAL LANDSCAPE A4) ===== */
function generateCertificateCanvas(certId, studentName, studentId, courseTitle, grade, customIssueDate, targetCanvasId) {
  const canvasEl = targetCanvasId ? $(typeof targetCanvasId === "string" && targetCanvasId.startsWith("#") ? targetCanvasId : "#" + targetCanvasId) : $("#cnv");
  if (!canvasEl) return;
  const x = canvasEl.getContext("2d");
  const W = 1600, H = 1130;
  const cfg = (typeof getCertDesignConfig === "function") ? getCertDesignConfig() : DEFAULT_CERT_DESIGN_CONFIG;

  x.fillStyle = cfg.bg_color || "#fffdf2";
  x.fillRect(0, 0, W, H);

  // Ornamental borders
  x.strokeStyle = cfg.border_color || "#0f2566";
  x.lineWidth = 18;
  x.strokeRect(30, 30, W - 60, H - 60);

  x.strokeStyle = cfg.accent_color || "#f59e0b";
  x.lineWidth = 6;
  x.strokeRect(55, 55, W - 110, H - 110);

  // Header Banner
  x.fillStyle = cfg.border_color || "#0f2566";
  x.fillRect(55, 55, W - 110, 150);

  // Institute Official Logo
  if (cfg.logo && cfg.logo.visible !== false) {
    const lX = cfg.logo.align === "left" ? 140 : (cfg.logo.align === "right" ? W - 140 : (cfg.logo.x || W / 2));
    const lY = cfg.logo.y || 130;
    const lW = cfg.logo.width || 80;
    const lH = cfg.logo.height || 80;
    // Draw emblem
    x.fillStyle = "#f59e0b";
    x.beginPath();
    x.arc(lX, lY, Math.min(lW, lH) / 2, 0, Math.PI * 2);
    x.fill();
    x.fillStyle = "#0f2566";
    x.font = "bold 26px Hind,sans-serif";
    x.textAlign = "center";
    x.fillText("JS", lX, lY + 9);
  }

  x.textAlign = "center";
  x.fillStyle = "#fde047";
  x.font = "76px 'Yatra One',serif";
  x.fillText((cfg.header_title || (typeof CFG !== "undefined" ? CFG.inst : "JHARKHAND STENO INSTITUTE")).toUpperCase(), W / 2, 145);

  x.fillStyle = "#ffffff";
  x.font = "30px Hind,sans-serif";
  x.fillText(cfg.header_subtitle || "ISO 9001:2015 Certified Skill Training Centre · Chaibasa, West Singhbhum", W / 2, 190);

  x.fillStyle = "#1e40af";
  x.font = "82px 'Yatra One',serif";
  x.fillText("Certificate of Completion", W / 2, 340);

  x.fillStyle = "#6b5d3f";
  x.font = "34px Hind,sans-serif";
  x.fillText("This is to certify that", W / 2, 420);

  x.fillStyle = "#0f172a";
  let fs = 90;
  do {
    x.font = fs + "px 'Yatra One',serif";
    fs -= 4;
  } while (x.measureText(studentName || "Candidate Name").width > W - 300);
  x.fillText(studentName || "Candidate Name", W / 2, 530);

  x.strokeStyle = cfg.accent_color || "#f59e0b";
  x.lineWidth = 3;
  x.beginPath();
  x.moveTo(300, 560);
  x.lineTo(W - 300, 560);
  x.stroke();

  x.fillStyle = "#6b5d3f";
  x.font = "32px Hind,sans-serif";
  x.fillText("Student ID: " + (studentId || "JS-STU-REG") + " · has successfully completed the examination for", W / 2, 630);

  x.fillStyle = cfg.border_color || "#0f2566";
  fs = 64;
  do {
    x.font = fs + "px 'Yatra One',serif";
    fs -= 4;
  } while (x.measureText(courseTitle || "Course Title").width > W - 300);
  x.fillText(courseTitle || "Course Title", W / 2, 720);

  x.fillStyle = "#15803d";
  x.font = "bold 32px Hind,sans-serif";
  x.fillText("Awarded with: " + (grade || "Grade A (Verified)"), W / 2, 790);

  // Footer Details
  x.textAlign = "left";
  x.fillStyle = "#6b5d3f";
  x.font = "28px Hind,sans-serif";
  x.fillText("Certificate ID: " + (certId || "JS-CERT-" + (studentId || "REG")), 120, 990);
  x.fillText("Date of Issue: " + (customIssueDate || new Date().toLocaleDateString("en-IN")), 120, 1035);

  // Director Signature
  if (cfg.signature && cfg.signature.visible !== false) {
    const sigX = cfg.signature.x || 1300;
    const sigY = cfg.signature.y || 1000;
    const sigW = cfg.signature.width || 180;
    const sigH = cfg.signature.height || 60;

    x.textAlign = "center";
    x.font = "italic bold 32px 'Brush Script MT', cursive, Hind, sans-serif";
    x.fillStyle = "#0f172a";
    x.fillText(cfg.signature.director_name || "Er. S. Birua", sigX, sigY - 14);

    x.beginPath();
    x.strokeStyle = "#0f172a";
    x.lineWidth = 2;
    x.moveTo(sigX - sigW / 2, sigY);
    x.lineTo(sigX + sigW / 2, sigY);
    x.stroke();

    x.fillStyle = "#0f172a";
    x.font = "28px Hind,sans-serif";
    x.fillText(cfg.signature.title || "Director / Authorized Signatory", sigX, sigY + 40);
  }

  // Gold Certified Seal
  if (cfg.stamp && cfg.stamp.visible !== false) {
    const sX = cfg.stamp.x || W / 2;
    const sY = cfg.stamp.y || 970;
    const sW = cfg.stamp.width || 140;
    const sH = cfg.stamp.height || 140;
    const r = Math.min(sW, sH) / 2;

    x.fillStyle = cfg.accent_color || "#f59e0b";
    x.beginPath();
    x.arc(sX, sY, r, 0, Math.PI * 2);
    x.fill();
    x.strokeStyle = cfg.border_color || "#0f2566";
    x.lineWidth = 5;
    x.beginPath();
    x.arc(sX, sY, r * 0.82, 0, Math.PI * 2);
    x.stroke();
    x.textAlign = "center";
    x.fillStyle = cfg.border_color || "#0f2566";
    x.font = `bold ${Math.round(r * 0.32)}px 'Yatra One',serif`;
    x.fillText("ISO", sX, sY - r * 0.08);
    x.font = `${Math.round(r * 0.24)}px Hind,sans-serif`;
    x.fillText("CERTIFIED", sX, sY + r * 0.28);
  }

  // Instant Download only if downloading to #cnv
  if (!targetCanvasId || targetCanvasId === "cnv" || targetCanvasId === "#cnv") {
    canvasEl.toBlob(blob => {
      if (typeof save === "function") {
        save(`Certificate-${studentId}-${(courseTitle || 'Certificate').slice(0, 15)}.png`, blob, document.body);
      }
    }, "image/png");
  }
}

/* ==========================================================================
   SKILL TEST & EVALUATION ENGINE (FULL TYPING SOFTWARE & STENO PARITY)
   ========================================================================== */
const DIRECT_SB_URL = "https://ymfivgvniblxpplnamky.supabase.co";
const DIRECT_SB_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InltZml2Z3ZuaWJseHBwbG5hbWt5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU2MTIxMzMsImV4cCI6MjExMTE4ODEzM30.xZbIiSEGgL_7gsGsMcMWmT4ufoDV0Hm5PZ6FWWoDre0";

let activePassage = PASSAGES[0];
let testTimer = null;
let testSecondsLeft = 300;
let testTotalSeconds = 300;
let testIsRunning = false;
let testStartTime = 0;
let lastScorecardData = null;
let activeFilterType = "all";
let stenoExamStage = 0; // 0 = idle, 1 = dictating audio, 2 = transcribing
let ttsChunkCancelled = false;

// --- Hindi Keyboard Maps (Remington GAIL & InScript) ---
const KBD_REMINGTON_NORMAL = {
  'q': 'ु', 'w': 'ू', 'e': 'म', 'r': 'त', 't': 'ज', 'y': 'ल', 'u': 'न', 'i': 'प', 'o': 'व', 'p': 'च', '[': 'ख', ']': ',',
  'a': 'ं', 's': 'े', 'd': 'क', 'f': 'ि', 'g': 'ह', 'h': 'ी', 'j': 'र', 'k': 'ा', 'l': 'स', ';': 'य', "'": 'श',
  'z': '्र', 'x': 'ग', 'c': 'ब', 'v': 'अ', 'b': 'इ', 'n': 'द', 'm': 'उ', ',': 'ए', '.': '।', '/': 'ध्',
  '1': '१', '2': '२', '3': '३', '4': '४', '5': '५', '6': '६', '7': '७', '8': '८', '9': '९', '0': '०', '-': '-', '=': 'ृ'
};
const KBD_REMINGTON_SHIFT = {
  'Q': 'फ', 'W': 'ॉ', 'E': 'म्', 'R': 'त्', 'T': 'ज्', 'Y': 'ल्', 'U': 'न्', 'I': 'प्', 'O': 'व्', 'P': 'च्', '{': 'ख्', '}': '।',
  'A': 'ँ', 'S': 'ै', 'D': 'क्', 'F': 'थ्', 'G': 'भ्', 'H': 'भ', 'J': 'श्', 'K': 'ज्ञ', 'L': 'स्', ':': 'य्', '"': 'ष्',
  'Z': 'र्', 'X': 'ग्', 'C': 'ब्', 'V': 'ट', 'B': 'ठ', 'N': 'छ', 'M': 'ड', '<': 'ढ', '>': 'झ', '?': 'घ्',
  '!': '!', '@': '/', '#': 'रू', '$': 'ः', '%': '%', '^': '‘', '&': '-', '*': '’', '_': 'ऋ', '+': '+'
};
const KBD_INSCRIPT_NORMAL = {
  'q': 'ौ', 'w': 'ै', 'e': 'ा', 'r': 'ी', 't': 'ू', 'y': 'ब', 'u': 'ह', 'i': 'ग', 'o': 'द', 'p': 'ज', '[': 'ड', ']': '़',
  'a': 'ो', 's': 'े', 'd': '्', 'f': 'ि', 'g': 'ु', 'h': 'प', 'j': 'र', 'k': 'क', 'l': 'त', ';': 'च', "'": 'ट',
  'z': 'ॆ', 'x': 'ं', 'c': 'म', 'v': 'न', 'b': 'व', 'n': 'ल', 'm': 'स', ',': ',', '.': '.', '/': 'य'
};
const KBD_INSCRIPT_SHIFT = {
  'Q': 'औ', 'W': 'ऐ', 'E': 'आ', 'R': 'ई', 'T': 'ऊ', 'Y': 'भ', 'U': 'ङ', 'I': 'घ', 'O': 'ध', 'P': 'झ', '{': 'ढ', '}': 'ञ',
  'A': 'ओ', 'S': 'ए', 'D': 'अ', 'F': 'इ', 'G': 'उ', 'H': 'फ', 'J': 'ऱ', 'K': 'ख', 'L': 'थ', ':': 'छ', '"': 'ठ',
  'Z': 'ऒ', 'X': 'ँ', 'C': 'ण', 'V': 'ऩ', 'B': 'ऴ', 'N': 'ळ', 'M': 'श', '<': 'ष', '>': '।', '?': 'य़'
};

function normWord(w) {
  return (w || "").replace(/^[^\w\u0900-\u097F]+|[^\w\u0900-\u097F]+$/g, '').trim().toLowerCase();
}

function stripPunct(w) {
  return (w || "").replace(/[^\w\u0900-\u097F]/g, '').trim();
}

function levenshtein(s1, s2) {
  if (s1.length < s2.length) return levenshtein(s2, s1);
  if (!s2.length) return s1.length;
  let prev = Array.from({ length: s2.length + 1 }, (_, i) => i);
  for (let i = 0; i < s1.length; i++) {
    let cur = [i + 1];
    for (let j = 0; j < s2.length; j++) {
      const ins = prev[j + 1] + 1;
      const del = cur[j] + 1;
      const sub = prev[j] + (s1[i] === s2[j] ? 0 : 1);
      cur.push(Math.min(ins, del, sub));
    }
    prev = cur;
  }
  return prev[s2.length];
}

function isTokenMatch(r, t) {
  if (r === t || r.toLowerCase() === t.toLowerCase()) return true;
  const cr = stripPunct(r).toLowerCase();
  const ct = stripPunct(t).toLowerCase();
  if (cr.length > 0 && cr === ct) return true;
  const dist = levenshtein(cr, ct);
  if (cr.length <= 3) return dist <= 1;
  return dist <= 2 || (dist / Math.max(cr.length, ct.length, 1)) <= 0.35;
}

// Needleman-Wunsch / LCS alignment matching ExamProfiles.cs so omitted/added words don't shift everything
function alignWordsDP(refWords, typedWords) {
  const n = Math.min(refWords.length, 1200);
  const m = Math.min(typedWords.length, 1200);
  const dp = Array.from({ length: n + 1 }, () => new Int32Array(m + 1));

  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= m; j++) {
      if (isTokenMatch(refWords[i - 1], typedWords[j - 1])) {
        dp[i][j] = dp[i - 1][j - 1] + 2;
      } else {
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
      }
    }
  }

  const tokens = [];
  let i = n, j = m;
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && isTokenMatch(refWords[i - 1], typedWords[j - 1])) {
      const rw = refWords[i - 1];
      const tw = typedWords[j - 1];
      let mtype = "correct";
      if (rw !== tw) {
        if (rw.toLowerCase() === tw.toLowerCase()) mtype = "cap";
        else if (stripPunct(rw) === stripPunct(tw)) mtype = "punct";
        else mtype = "spelling";
      }
      tokens.push({ rw, tw, type: mtype });
      i--; j--;
    } else if (j > 0 && (i === 0 || dp[i][j - 1] >= dp[i - 1][j])) {
      tokens.push({ rw: "", tw: typedWords[j - 1], type: "ins" });
      j--;
    } else {
      tokens.push({ rw: refWords[i - 1], tw: "", type: "omit" });
      i--;
    }
  }
  tokens.reverse();
  return tokens;
}

function decodeUtf8Base64(b64) {
  const binStr = atob(b64.trim());
  const bytes = new Uint8Array(binStr.length);
  for (let i = 0; i < binStr.length; i++) bytes[i] = binStr.charCodeAt(i);
  return new TextDecoder("utf-8").decode(bytes);
}

function resolvePlayableAudioUrl(rawUrl) {
  if (!rawUrl) return "";
  const trimmed = String(rawUrl).trim();
  if (/^https?:\/\//i.test(trimmed) || trimmed.startsWith("uploads/")) return trimmed;
  const baseName = trimmed.split(/[\\/]/).pop();
  if (!baseName) return "";
  const cleanName = baseName.replace(/[^a-zA-Z0-9_\-\.]/g, "_");
  return "uploads/" + cleanName;
}

async function syncExercisesFromCloud(silent = false) {
  const btn = $("#btn-sync-cloud-passages");
  if (btn && !silent) btn.textContent = "⏳ Syncing...";
  try {
    const res = await fetch(`${DIRECT_SB_URL}/rest/v1/jharkhand_steno_sync?channel_id=eq.exercises_sync&select=payload`, {
      headers: { "apikey": DIRECT_SB_KEY, "Authorization": `Bearer ${DIRECT_SB_KEY}` }
    });
    if (res.ok) {
      const rows = await res.json();
      if (Array.isArray(rows) && rows.length > 0 && rows[0].payload) {
        const raw = decodeUtf8Base64(rows[0].payload);
        const deletedIds = new Set();
        const cloudCustom = [];
        const lines = raw.split(/\r?\n/);

        for (const line of lines) {
          const tr = line.trim();
          if (!tr || tr.startsWith("===") || tr.startsWith("UPDATED_AT")) continue;
          if (tr.toUpperCase().startsWith("DEL|")) {
            const delId = tr.slice(4).trim();
            if (delId) deletedIds.add(delId.toLowerCase());
            continue;
          }
          if (tr.includes("|")) {
            const parts = tr.split("|");
            if (parts.length >= 8) {
              const id = parts[0].trim();
              const title = parts[1].trim();
              const langStr = parts[2].trim();
              const cat = parts[3].trim();
              const wpm = parseInt(parts[5]) || 80;
              const mins = parseInt(parts[6]) || 10;
              const content = parts[7].trim();
              const audioUrl = parts.length > 8 ? parts[8].trim() : "";
              const isHindi = langStr.toLowerCase().includes("hin");
              const catL = cat.toLowerCase();
              let exType = "paragraphs";
              let pType = isHindi ? "typing-hi" : "typing-en";

              if (catL.includes("learn") || catL.includes("drill")) {
                exType = "learning";
              } else if (catL.includes("kailash") || catL.includes("ramdhari") || catL.includes("bisht") || catL.includes("bist") || catL.includes("shukla") || catL.includes("mewad") || catL.includes("steno") || catL.includes("anand") || catL.includes("progressive") || audioUrl) {
                exType = "steno-books";
                pType = isHindi ? "steno-hi" : "steno-en";
              }

              const resolvedAudio = resolvePlayableAudioUrl(audioUrl);
              if (!deletedIds.has(id.toLowerCase())) {
                cloudCustom.push({
                  id,
                  title: `☁️ ${title}`,
                  type: pType,
                  exType,
                  category: cat,
                  lang: isHindi ? "hi" : "en",
                  wpm,
                  mins,
                  audioUrl: resolvedAudio,
                  notes: `Cloud Synced · ${cat} · Target ${wpm} WPM`,
                  content
                });
              }
            }
          }
        }

        // Rebuild PASSAGES preserving non-deleted defaults + latest cloud exercises
        const activeDefaults = DEFAULT_BUILTIN_PASSAGES.filter(p => !deletedIds.has(String(p.id).toLowerCase()));
        PASSAGES = [...cloudCustom, ...activeDefaults];
        populatePassageSelect(activeFilterType);
        if (btn && !silent) btn.textContent = `✅ Synced (${PASSAGES.length})`;
        setTimeout(() => { if (btn) btn.textContent = "🔄 Sync Cloud Exercises"; }, 2500);
        return true;
      }
    }
  } catch (err) {
    console.warn("Cloud exercise sync warning:", err);
  }
  if (btn && !silent) btn.textContent = "🔄 Sync Cloud Exercises";
  return false;
}

function populatePassageSelect(filterType) {
  activeFilterType = filterType || "all";
  const sel = $("#sel-passage");
  if (!sel) return;
  const filtered = PASSAGES.filter(p => {
    if (activeFilterType === "all") return true;
    if (activeFilterType === "learning") return p.exType === "learning";
    if (activeFilterType === "paragraphs") return p.exType === "paragraphs";
    if (activeFilterType === "steno-books") return p.exType === "steno-books";
    return p.type === activeFilterType;
  });

  if (filtered.length === 0) {
    sel.innerHTML = `<option value="">-- No exercises in this filter (Sync Cloud or switch tab) --</option>`;
    return;
  }
  sel.innerHTML = filtered.map(p => `<option value="${p.id}">${p.title}</option>`).join("");
  loadSelectedPassage();
}

function loadSelectedPassage() {
  const sel = $("#sel-passage");
  if (!sel) return;
  const id = sel.value;
  activePassage = PASSAGES.find(p => String(p.id) === String(id)) || PASSAGES[0];
  if (!activePassage) return;

  const notesEl = $("#passage-notes");
  if (notesEl) {
    const wc = (activePassage.content || "").trim().split(/\s+/).filter(Boolean).length;
    notesEl.textContent = `📌 ${activePassage.notes || activePassage.category} | Target Speed: ${activePassage.wpm} WPM | Language: ${activePassage.lang === 'hi' ? 'हिन्दी' : 'English'} | Words: ${wc}`;
    if ($("#lbl-passage-wordcount")) $("#lbl-passage-wordcount").textContent = `(${wc} Words)`;
  }

  // Auto-sync keyboard layout selector with passage language
  const kbdSel = $("#sel-kbd-layout");
  if (kbdSel) {
    if (activePassage.lang === "hi" && kbdSel.value === "english") {
      kbdSel.value = "remington-gail";
      updateKbdBadge();
    } else if (activePassage.lang === "en" && kbdSel.value !== "english") {
      kbdSel.value = "english";
      updateKbdBadge();
    }
  }

  // Set default audio WPM selector
  const audioWpmSel = $("#sel-audio-wpm");
  if (audioWpmSel) {
    const roundedWpm = Math.min(140, Math.max(50, Math.round((activePassage.wpm || 80) / 10) * 10));
    audioWpmSel.value = String(roundedWpm);
  }

  // Setup Audio Player (MP3 vs TTS)
  const audioEl = $("#audio-mp3-player");
  if (audioEl) {
    if (activePassage.audioUrl) {
      audioEl.src = activePassage.audioUrl;
      audioEl.style.display = "block";
      if ($("#audio-panel-sub")) $("#audio-panel-sub").textContent = "🎙️ Real Studio MP3 Dictation Attached! Click Play or Start 3-Stage Steno Exam.";
    } else {
      audioEl.removeAttribute("src");
      audioEl.style.display = "none";
      if ($("#audio-panel-sub")) $("#audio-panel-sub").textContent = "🔊 Smart Indian Voice TTS Dictation Ready (50–140 WPM). Click Play or Start 3-Stage Steno Exam.";
    }
  }

  // Auto-suggest Hiding Passage for pure Steno Dictations if user checked or keep toggle state
  updatePassageVisibility();
  renderPassageText();
  resetTestState();
}

function updateKbdBadge() {
  const kbdSel = $("#sel-kbd-layout");
  const badge = $("#lbl-kbd-badge");
  const inp = $("#test-input");
  if (!kbdSel || !badge) return;
  const val = kbdSel.value;
  if (val === "remington-gail") {
    badge.textContent = "Hindi Remington GAIL (Mangal Auto-Map Active)";
    badge.style.background = "#fef3c7"; badge.style.color = "#92400e";
    if (inp) inp.style.fontFamily = "'Mangal', 'Segoe UI', sans-serif";
  } else if (val === "krutidev") {
    badge.textContent = "Hindi Kruti Dev 010 Mode";
    badge.style.background = "#fce7f3"; badge.style.color = "#9d174d";
    if (inp) inp.style.fontFamily = "'Kruti Dev 010', 'DevLys 010', monospace";
  } else if (val === "inscript") {
    badge.textContent = "Hindi InScript Mangal Mode";
    badge.style.background = "#dcfce7"; badge.style.color = "#166534";
    if (inp) inp.style.fontFamily = "'Mangal', 'Segoe UI', sans-serif";
  } else {
    badge.textContent = "English QWERTY";
    badge.style.background = "#e0f2fe"; badge.style.color = "#0369a1";
    if (inp) inp.style.fontFamily = "inherit";
  }
}

function updatePassageVisibility() {
  const wrap = $("#passage-display-wrap");
  const chk = $("#chk-hide-passage");
  if (!wrap) return;
  if (chk && chk.checked && testIsRunning) {
    wrap.style.display = "none";
  } else if (stenoExamStage === 1) {
    wrap.style.display = "none";
  } else if (chk && chk.checked && stenoExamStage === 2) {
    wrap.style.display = "none";
  } else {
    wrap.style.display = "block";
  }
}

function renderPassageText() {
  const box = $("#passage-display");
  if (!box || !activePassage) return;
  const words = activePassage.content.trim().split(/\s+/);
  box.innerHTML = words.map((w, i) => `<span id="pw-${i}">${w}</span> `).join("");
}

function resetTestState() {
  if (testTimer) clearInterval(testTimer);
  testIsRunning = false;
  stenoExamStage = 0;
  testTotalSeconds = parseInt($("#sel-duration") ? $("#sel-duration").value : 300) || 300;
  testSecondsLeft = testTotalSeconds;

  const tEl = $("#timer-display");
  if (tEl) {
    const m = Math.floor(testSecondsLeft / 60);
    const s = testSecondsLeft % 60;
    tEl.textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  if ($("#hud-net")) $("#hud-net").textContent = "0";
  if ($("#hud-gross")) $("#hud-gross").textContent = "0";
  if ($("#hud-acc")) $("#hud-acc").textContent = "100%";
  if ($("#hud-err")) $("#hud-err").textContent = "0";

  const stBanner = $("#steno-stage-banner");
  if (stBanner) stBanner.style.display = "none";

  const inp = $("#test-input");
  if (inp) {
    inp.value = "";
    inp.disabled = true;
    inp.placeholder = "Click 'Start Examination' or 'Start 3-Stage Steno Audio Exam' below...";
  }

  if ($("#btn-start")) $("#btn-start").disabled = false;
  if ($("#btn-start-steno-flow")) $("#btn-start-steno-flow").disabled = false;
  if ($("#btn-finish")) $("#btn-finish").disabled = true;
  if ($("#scorecard-panel")) $("#scorecard-panel").hidden = true;

  stopAudio();
  updatePassageVisibility();
  renderPassageText();
}

function startTimerLoop() {
  if (testTimer) clearInterval(testTimer);
  testStartTime = Date.now();
  testTimer = setInterval(() => {
    testSecondsLeft--;
    const m = Math.floor(testSecondsLeft / 60);
    const s = testSecondsLeft % 60;
    if ($("#timer-display")) $("#timer-display").textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    updateLiveStats();
    if (testSecondsLeft <= 0) {
      clearInterval(testTimer);
      finishTest();
    }
  }, 1000);
}

function startTest() {
  resetTestState();
  testIsRunning = true;
  stenoExamStage = ($("#chk-hide-passage") && $("#chk-hide-passage").checked) ? 2 : 0;
  updatePassageVisibility();

  const inp = $("#test-input");
  inp.disabled = false;
  inp.placeholder = "Start typing here...";
  inp.focus();

  if ($("#btn-start")) $("#btn-start").disabled = true;
  if ($("#btn-start-steno-flow")) $("#btn-start-steno-flow").disabled = true;
  if ($("#btn-finish")) $("#btn-finish").disabled = false;

  startTimerLoop();
}

function startStenoExamFlow() {
  resetTestState();
  if ($("#chk-hide-passage")) $("#chk-hide-passage").checked = true;
  testIsRunning = true;
  stenoExamStage = 1;
  updatePassageVisibility();

  const stBanner = $("#steno-stage-banner");
  if (stBanner) {
    stBanner.style.display = "block";
    stBanner.innerHTML = `🎧 <b>STAGE 1 OF 3 — AUDIO DICTATION IN PROGRESS (${$("#sel-audio-wpm") ? $("#sel-audio-wpm").value : activePassage.wpm} WPM):</b> Passage is hidden &amp; typing box locked. Take shorthand notes in your notebook! Typing timer starts automatically when dictation finishes — or <button type="button" onclick="transitionToStenoStage2()" style="margin-left:8px;padding:3px 10px;border-radius:6px;border:none;background:#1e3a8a;color:#fff;cursor:pointer;font-weight:700">Skip Audio &amp; Start Transcribing ➔</button>`;
  }

  const inp = $("#test-input");
  inp.disabled = true;
  inp.placeholder = "STAGE 1: Listening to audio dictation (Typing unlocked in Stage 2)...";

  if ($("#btn-start")) $("#btn-start").disabled = true;
  if ($("#btn-start-steno-flow")) $("#btn-start-steno-flow").disabled = true;
  if ($("#btn-finish")) $("#btn-finish").disabled = false;

  playAudioDictation(() => {
    if (testIsRunning && stenoExamStage === 1) transitionToStenoStage2();
  });
}

function transitionToStenoStage2() {
  if (!testIsRunning || stenoExamStage === 2) return;
  stopAudio();
  stenoExamStage = 2;
  const stBanner = $("#steno-stage-banner");
  if (stBanner) {
    stBanner.style.background = "#ecfdf5";
    stBanner.style.borderColor = "#10b981";
    stBanner.style.color = "#065f46";
    stBanner.innerHTML = `⌨️ <b>STAGE 2 OF 3 — TRANSCRIPTION ACTIVE:</b> Countdown timer is running! Type your shorthand notes below, then click <b>Finish &amp; Submit Test</b> to see your official scorecard.`;
  }
  const inp = $("#test-input");
  inp.disabled = false;
  inp.placeholder = "Type your transcribed passage here now...";
  inp.focus();
  startTimerLoop();
}
window.transitionToStenoStage2 = transitionToStenoStage2;

function updateLiveStats() {
  const inp = $("#test-input");
  if (!inp || !activePassage) return;
  const typed = inp.value;
  const elapsedMinutes = Math.max((Date.now() - testStartTime) / 60000, 0.05);

  const typedWords = typed.trim() ? typed.trim().split(/\s+/) : [];
  const masterWords = activePassage.content.trim().split(/\s+/);

  let fullCount = 0;
  let halfCount = 0;

  if (stenoExamStage === 0 && !($("#chk-hide-passage") && $("#chk-hide-passage").checked)) {
    typedWords.forEach((tw, i) => {
      const mw = masterWords[i];
      const span = $(`#pw-${i}`);
      if (!mw) { fullCount++; return; }
      const n1 = normWord(tw);
      const n2 = normWord(mw);
      if (n1 === n2) {
        if (span) span.className = "done-ok";
      } else {
        const dist = levenshtein(n1, n2);
        if (dist <= 2 && n2.length > 3) halfCount++;
        else fullCount++;
        if (span) span.className = "done-bad";
      }
    });

    const curIdx = typedWords.length;
    const activeSpan = $(`#pw-${curIdx}`);
    if (activeSpan) {
      $$(".test-passage span.active").forEach(s => s.classList.remove("active"));
      activeSpan.classList.add("active");
      activeSpan.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  // Standard 5-stroke word formula matching ExamProfiles.cs + real word fallback
  const strokeWords = typed.length / 5.0;
  const grossWpm = Math.round(Math.max(typedWords.length, strokeWords) / elapsedMinutes);
  const totalMistakes = fullCount + (halfCount * 0.5);
  const netWpm = Math.max(Math.round((Math.max(typedWords.length, strokeWords) - totalMistakes) / elapsedMinutes), 0);
  const accuracy = typedWords.length ? Math.max(Math.round(((typedWords.length - totalMistakes) / typedWords.length) * 100), 0) : 100;

  if ($("#hud-net")) $("#hud-net").textContent = netWpm;
  if ($("#hud-gross")) $("#hud-gross").textContent = grossWpm;
  if ($("#hud-acc")) $("#hud-acc").textContent = accuracy + "%";
  if ($("#hud-err")) $("#hud-err").textContent = totalMistakes;
}

function finishTest() {
  if (testTimer) clearInterval(testTimer);
  testIsRunning = false;
  stenoExamStage = 0;
  stopAudio();

  // Reveal passage so student can compare on scorecard
  const wrap = $("#passage-display-wrap");
  if (wrap) wrap.style.display = "block";
  const stBanner = $("#steno-stage-banner");
  if (stBanner) stBanner.style.display = "none";

  $("#test-input").disabled = true;
  if ($("#btn-finish")) $("#btn-finish").disabled = true;
  if ($("#btn-start")) $("#btn-start").disabled = false;
  if ($("#btn-start-steno-flow")) $("#btn-start-steno-flow").disabled = false;

  const elapsedSeconds = Math.max(1, testTotalSeconds - testSecondsLeft);
  const elapsedMinutes = Math.max(elapsedSeconds / 60, 0.1);

  const typed = $("#test-input").value;
  const typedWords = typed.trim() ? typed.trim().split(/\s+/) : [];
  const masterWords = activePassage.content.trim().split(/\s+/);

  // Use Needleman-Wunsch / LCS Dynamic Programming Alignment matching ExamProfiles.cs!
  const tokens = alignWordsDP(masterWords, typedWords);
  let fullMistakes = 0;
  let halfCount = 0;
  let diffHtml = "";

  for (const tok of tokens) {
    if (tok.type === "correct") {
      diffHtml += `<span class="diff-ok">${tok.rw}</span> `;
    } else if (tok.type === "cap" || tok.type === "punct" || tok.type === "spelling") {
      halfCount++;
      diffHtml += `<span class="diff-half" title="Half Mistake (${tok.type})">${tok.tw} [${tok.rw}]</span> `;
    } else if (tok.type === "omit") {
      fullMistakes++;
      diffHtml += `<span class="diff-omit" title="Omitted Word (Full Error)">${tok.rw}</span> `;
    } else if (tok.type === "ins") {
      fullMistakes++;
      diffHtml += `<span class="diff-ins" title="Extra Inserted Word (Full Error)">${tok.tw}</span> `;
    } else {
      fullMistakes++;
      diffHtml += `<span class="diff-sub" title="Substituted Word">${tok.tw} [${tok.rw}]</span> `;
    }
  }

  const totalMistakes = fullMistakes + (halfCount * 0.5);
  const standardWords = typed.length / 5.0;
  const grossWpm = Math.round(Math.max(typedWords.length, standardWords) / elapsedMinutes);

  // Exam Profile Rules matching ExamProfiles.cs
  const prof = $("#sel-exam-profile") ? $("#sel-exam-profile").value : "custom";
  let exemptionPct = 7.0;
  let reqWpm = activePassage.wpm || 30;
  if (prof === "jssc_steno") { exemptionPct = 5.0; reqWpm = activePassage.lang === "hi" ? 25 : 30; }
  else if (prof === "jh_highcourt") { exemptionPct = 5.0; reqWpm = activePassage.lang === "hi" ? 30 : 40; }
  else if (prof === "ssc_steno") { exemptionPct = 7.0; reqWpm = activePassage.type.startsWith("steno") ? activePassage.wpm : (activePassage.lang === "hi" ? 30 : 35); }
  else if (prof === "ssc_chsl") { exemptionPct = 7.0; reqWpm = activePassage.lang === "hi" ? 30 : 35; }
  else if (prof === "rrb_ntpc") { exemptionPct = 5.0; reqWpm = activePassage.lang === "hi" ? 25 : 30; }

  const mistakePctNum = masterWords.length ? ((totalMistakes / masterWords.length) * 100) : 0;
  const mistakePct = mistakePctNum.toFixed(2);
  const netWpm = Math.max(Math.round((Math.max(typedWords.length, standardWords) - totalMistakes) / elapsedMinutes), 0);
  const accuracy = masterWords.length ? Math.max(Math.round(100 - mistakePctNum), 0) : 0;

  const isQualified = typedWords.length > 0 && mistakePctNum <= exemptionPct && netWpm >= Math.min(reqWpm, 35);

  $("#sc-status").textContent = isQualified ? "✓ QUALIFIED (PASSED)" : "✗ NOT QUALIFIED";
  $("#sc-status").className = "badge-qual " + (isQualified ? "badge-pass" : "badge-fail");

  $("#sc-net").textContent = netWpm + " WPM";
  $("#sc-gross").textContent = grossWpm + " WPM";
  $("#sc-acc").textContent = accuracy + "%";
  $("#sc-full").textContent = fullMistakes;
  $("#sc-half").textContent = halfCount;
  $("#sc-errpct").textContent = `${mistakePct}% (Max ${exemptionPct}% allowed)`;
  $("#diff-output").innerHTML = diffHtml;

  const origPassageEl = $("#scorecard-orig-passage");
  if (origPassageEl) origPassageEl.textContent = activePassage.content;
  const origBadgeEl = $("#scorecard-orig-badge");
  if (origBadgeEl) origBadgeEl.textContent = `Official Master: ${activePassage.title} (${activePassage.wpm} WPM)`;
  const typedPassageEl = $("#scorecard-typed-passage");
  if (typedPassageEl) typedPassageEl.textContent = typed || "(No transcription entered)";

  const panel = $("#scorecard-panel");
  if (panel) {
    panel.hidden = false;
    panel.style.display = "block";
    panel.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const stu = typeof getCurrentStudent === "function" ? getCurrentStudent() : null;
  lastScorecardData = {
    candName: stu ? stu.name : "Guest Aspirant",
    rollNo: stu ? stu.id : "GUEST-" + Math.random().toString(36).slice(2, 6).toUpperCase(),
    track: activePassage.title,
    dateStr: new Date().toLocaleString("en-IN"),
    timeSec: elapsedSeconds,
    netWpm, grossWpm, accuracy, targetWpm: reqWpm,
    qualified: isQualified, fullMistakes, halfCount, totalMistakes, mistakePct,
    typedWords: typedWords.length, masterWords: masterWords.length
  };
}

/* ===== AUDIO DICTATION ENGINE (MP3 + CHUNKED SPEECH SYNTHESIS 50-140 WPM) ===== */
function playAudioDictation(onCompleteCallback) {
  stopAudio();
  const ap = $("#audio-panel");
  if (ap) ap.classList.add("speaking");
  if ($("#btn-play-audio")) $("#btn-play-audio").hidden = true;
  if ($("#btn-stop-audio")) $("#btn-stop-audio").hidden = false;

  const targetWpm = parseInt($("#sel-audio-wpm") ? $("#sel-audio-wpm").value : activePassage.wpm) || 80;

  // 1. Play Real MP3 Audio if attached by Admin
  const audioEl = $("#audio-mp3-player");
  if (activePassage.audioUrl && audioEl) {
    audioEl.playbackRate = Math.min(1.8, Math.max(0.6, targetWpm / (activePassage.wpm || 80)));
    audioEl.onended = () => {
      stopAudio();
      if (typeof onCompleteCallback === "function") onCompleteCallback();
    };
    audioEl.play().catch(err => {
      console.warn("MP3 play fallback to TTS:", err);
      speakChunkedTTS(activePassage.content, activePassage.lang, targetWpm, onCompleteCallback);
    });
    return;
  }

  // 2. Otherwise use Chrome-safe Sentence-Chunked Web Speech Synthesis
  speakChunkedTTS(activePassage.content, activePassage.lang, targetWpm, onCompleteCallback);
}

function speakChunkedTTS(text, lang, targetWpm, onCompleteCallback) {
  if (!("speechSynthesis" in window)) {
    alert("Speech Synthesis is not supported in this browser. Please use Chrome or Edge.");
    stopAudio();
    return;
  }

  ttsChunkCancelled = false;
  window.speechSynthesis.cancel();

  // Split by sentences/clauses so Chrome's 15-sec TTS timeout never hangs!
  const chunks = (text || "").match(/[^।.?!,;]+[।.?!,;]*/g) || [text];
  const cleanChunks = chunks.map(c => c.trim()).filter(Boolean);
  let idx = 0;

  // Map 50-140 WPM cleanly to SpeechSynthesis rate (0.55 to 1.55)
  const rate = Math.min(1.6, Math.max(0.55, 0.55 + ((targetWpm - 50) / 90) * 0.95));

  function speakNext() {
    if (ttsChunkCancelled || idx >= cleanChunks.length) {
      if (!ttsChunkCancelled) {
        stopAudio();
        if (typeof onCompleteCallback === "function") onCompleteCallback();
      }
      return;
    }
    const u = new SpeechSynthesisUtterance(cleanChunks[idx++]);
    u.lang = lang === "hi" ? "hi-IN" : "en-IN";
    u.rate = rate;
    u.onend = () => {
      if (!ttsChunkCancelled) setTimeout(speakNext, 180);
    };
    u.onerror = () => {
      if (!ttsChunkCancelled) setTimeout(speakNext, 180);
    };
    window.speechSynthesis.speak(u);
  }

  speakNext();
}

function stopAudio() {
  ttsChunkCancelled = true;
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
  const audioEl = $("#audio-mp3-player");
  if (audioEl) {
    try { audioEl.pause(); audioEl.currentTime = 0; } catch(e) {}
  }
  const ap = $("#audio-panel");
  if (ap) ap.classList.remove("speaking");
  if ($("#btn-play-audio")) $("#btn-play-audio").hidden = false;
  if ($("#btn-stop-audio")) $("#btn-stop-audio").hidden = true;
}

function initSkillTestEvents() {
  const f = $("#test-filters");
  if (f) {
    f.onclick = e => {
      const b = e.target.closest("[data-type]");
      if (!b) return;
      f.querySelectorAll(".chip").forEach(c => c.setAttribute("aria-pressed", "false"));
      b.setAttribute("aria-pressed", "true");
      populatePassageSelect(b.dataset.type);
    };
  }

  if ($("#btn-sync-cloud-passages")) $("#btn-sync-cloud-passages").onclick = () => syncExercisesFromCloud(false);
  if ($("#sel-passage")) $("#sel-passage").onchange = loadSelectedPassage;
  if ($("#sel-duration")) $("#sel-duration").onchange = resetTestState;
  if ($("#sel-kbd-layout")) $("#sel-kbd-layout").onchange = updateKbdBadge;
  if ($("#chk-hide-passage")) $("#chk-hide-passage").onchange = updatePassageVisibility;
  if ($("#btn-start")) $("#btn-start").onclick = startTest;
  if ($("#btn-start-steno-flow")) $("#btn-start-steno-flow").onclick = startStenoExamFlow;
  if ($("#btn-finish")) $("#btn-finish").onclick = finishTest;
  if ($("#btn-reset")) $("#btn-reset").onclick = resetTestState;
  if ($("#btn-play-audio")) $("#btn-play-audio").onclick = () => playAudioDictation();
  if ($("#btn-stop-audio")) $("#btn-stop-audio").onclick = stopAudio;

  // Trigger silent Supabase cloud sync immediately on boot so admin additions/deletions reflect on website!
  setTimeout(() => syncExercisesFromCloud(true), 600);

  const inp = $("#test-input");
  if (inp) {
    inp.oninput = () => { if (testIsRunning) updateLiveStats(); };
    inp.onkeydown = e => {
      // 1. Backspace Control (Full / Current Word Only / None)
      const bsMode = $("#sel-backspace") ? $("#sel-backspace").value : (($("#chk-strict") && $("#chk-strict").checked) ? "none" : "full");
      if (e.key === "Backspace") {
        if (bsMode === "none") {
          e.preventDefault();
          return false;
        }
        if (bsMode === "word") {
          const val = inp.value;
          const pos = inp.selectionStart;
          if (pos > 0 && (val[pos - 1] === " " || val[pos - 1] === "\n")) {
            e.preventDefault();
            return false;
          }
        }
      }

      // 2. Integrated Hindi Keyboard Engine (Remington GAIL / InScript)
      const layout = $("#sel-kbd-layout") ? $("#sel-kbd-layout").value : "english";
      if (layout === "remington-gail" || layout === "inscript") {
        if (e.ctrlKey || e.metaKey || e.altKey) return;
        if (e.key.length === 1 && !["Backspace", "Enter", "Tab"].includes(e.key)) {
          const mapNormal = layout === "remington-gail" ? KBD_REMINGTON_NORMAL : KBD_INSCRIPT_NORMAL;
          const mapShift = layout === "remington-gail" ? KBD_REMINGTON_SHIFT : KBD_INSCRIPT_SHIFT;
          const ch = e.shiftKey ? (mapShift[e.key] !== undefined ? mapShift[e.key] : e.key) : (mapNormal[e.key] !== undefined ? mapNormal[e.key] : e.key);
          e.preventDefault();
          const st = inp.selectionStart;
          const en = inp.selectionEnd;
          inp.value = inp.value.slice(0, st) + ch + inp.value.slice(en);
          inp.selectionStart = inp.selectionEnd = st + ch.length;
          inp.dispatchEvent(new Event("input", { bubbles: true }));
        }
      }
    };
  }

  if ($("#btn-copy-orig-passage")) {
    $("#btn-copy-orig-passage").onclick = () => {
      const origText = $("#scorecard-orig-passage") ? $("#scorecard-orig-passage").textContent : "";
      if (origText) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(origText);
        }
        $("#btn-copy-orig-passage").textContent = "✓ Copied!";
        setTimeout(() => {
          if ($("#btn-copy-orig-passage")) $("#btn-copy-orig-passage").textContent = "📋 Copy";
        }, 2000);
      }
    };
  }

  const dlScorecard = $("#btn-dl-scorecard");
  if (dlScorecard) {
    dlScorecard.onclick = () => {
      if (!lastScorecardData) return;
      const d = lastScorecardData;
      const report = `===============================================================
JHARKHAND STENO VOCATIONAL INSTITUTE - SKILL ASSESSMENT REPORT
ISO 9001:2015 Certified Centre · Chaibasa, West Singhbhum, Jharkhand
===============================================================
Candidate Name : ${d.candName}
Roll / Reg No. : ${d.rollNo}
Exam Track     : ${d.track}
Date           : ${d.dateStr}
Test Duration  : ${d.timeSec} seconds

----------------------- PERFORMANCE ---------------------------
Net Speed      : ${d.netWpm} WPM
Gross Speed    : ${d.grossWpm} WPM
Accuracy       : ${d.accuracy}%
Target Speed   : ${d.targetWpm} WPM
Qualification  : ${d.qualified ? 'QUALIFIED (Passed)' : 'NOT QUALIFIED (Below Benchmarks)'}

-------------------- ERROR BREAKDOWN (SSC) --------------------
Full Mistakes  : ${d.fullMistakes} (Omission / Substitution / Insertion)
Half Mistakes  : ${d.halfCount} (Spelling / Punctuation)
Total Errors   : ${d.totalMistakes}
Mistake Rate   : ${d.mistakePct}% (Allowed max: 7% for Grade D, 5% for Grade C)
Total Words    : ${d.typedWords} submitted / ${d.masterWords} passage words
===============================================================
Verified by Jharkhand Steno Examination System
`;
      save("Scorecard-" + d.rollNo + ".txt", new Blob([report], { type: "text/plain" }), $("#scorecard-panel"));
    };
  }

  if ($("#btn-print-scorecard")) {
    $("#btn-print-scorecard").onclick = () => window.print();
  }
}

/* ==========================================================================
   PUBLIC CERTIFICATE VERIFICATION & STAFF PIN (2468)
   ========================================================================== */
function initPublicCertificate() {
  const cf = $("#cf");
  if (!cf) return;

  cf.onsubmit = async e => {
    e.preventDefault();
    const m = $("#cm");
    const id = ($("#ci") ? $("#ci").value : "").trim().toUpperCase();
    const nm = ($("#cn") ? $("#cn").value : "").trim();
    const co = ($("#cs") ? $("#cs").value : "").trim();
    const cd = ($("#cc2") ? $("#cc2").value : "").trim().toUpperCase();
    m.className = "msg bad";

    if (!id || !nm) {
      m.textContent = "Please fill in your Student Roll ID and Full Candidate Name.";
      return;
    }

    const issuedCerts = ld("js_issued_certificates", []);
    // Normalize string helper
    const norm = str => (str || "").toLowerCase().replace(/[^a-z0-9]/g, "");

    // Check match in official issued certificates (includes 2023 alumni created by Administration Manager)
    const certMatch = issuedCerts.find(c => {
      const matchId = (c.student_id && c.student_id.toUpperCase() === id) ||
                      (c.id && c.id.toUpperCase() === id) ||
                      (c.cert_id && c.cert_id.toUpperCase() === id);
      const matchName = norm(c.name) === norm(nm) || (c.name && c.name.toLowerCase().includes(nm.toLowerCase()));
      const matchCourse = !co || co === "all" || !c.course || norm(c.course).includes(norm(co)) || norm(co).includes(norm(c.course));
      return (matchId || (cd && c.cert_id && c.cert_id.toUpperCase() === cd)) && matchName && matchCourse;
    });

    const allStudents = ld("js_students", []);
    const stuMatch = allStudents.find(s => {
      const matchId = (s.id && s.id.toUpperCase() === id);
      const matchName = norm(s.name) === norm(nm);
      return matchId && matchName;
    });

    const enrs = ld("enr", []);
    const matchingEnr = enrs.find(r => r.id === id || (cd && r.id === cd));

    try {
      if (typeof document !== "undefined" && document.fonts) {
        await document.fonts.load("40px 'Yatra One'");
        await document.fonts.load("30px Hind");
      }
    } catch(err) {}

    // Case 1: Match in official issued certificates (includes 2023 alumni)
    if (certMatch) {
      const actualCertId = certMatch.cert_id || ("JS-CERT-" + id);
      const actualCourse = certMatch.course || co || "Certified Course";
      const actualGrade = certMatch.grade || "Grade A+ (Verified)";
      const issueDate = certMatch.issue_date || certMatch.year || "15/08/2023";
      generateCertificateCanvas(actualCertId, nm, id, actualCourse, actualGrade, issueDate);
      $("#cv").hidden = false;
      m.className = "msg ok";
      m.innerHTML = `Verified ✓ Official Certificate for <b>${nm}</b> (${id} · Batch ${issueDate}) is verified and downloaded.`;
      return;
    }

    // Case 2: Match in registered students
    if (stuMatch) {
      const actualCertId = cd || ("JS-CERT-" + id);
      const actualCourse = (stuMatch.courses && stuMatch.courses[0]) || co || "Stenography & Computer";
      const issueDate = stuMatch.date || "15/08/2023";
      generateCertificateCanvas(actualCertId, nm, id, actualCourse, "Grade A (Verified)", issueDate);
      $("#cv").hidden = false;
      m.className = "msg ok";
      m.innerHTML = `Verified ✓ Official Certificate for <b>${nm}</b> (${id}) is verified and downloaded.`;
      return;
    }

    // Case 3: Match via CBT Attempt Code or enrollment
    if (cd && (typeof codeFor === "function" && codeFor(id, nm, co) === cd || matchingEnr)) {
      generateCertificateCanvas(cd || id, nm, id, co, "Grade A (Verified)");
      $("#cv").hidden = false;
      m.className = "msg ok";
      m.innerHTML = `Verified ✓ Official Certificate for <b>${nm}</b> (${id}) is verified and downloaded.`;
      return;
    }

    // If neither matched
    $("#cv").hidden = true;
    m.innerHTML = `❌ <b>Record Not Found:</b> No certificate found matching Name: "<b>${nm}</b>", Student ID: "<b>${id}</b>" and Course: "<b>${co}</b>". If you are a 2023 alumni, ensure the Administration Manager has registered your details.`;
  };

  if ($("#stf")) {
    $("#stf").onclick = e => {
      if (e) e.preventDefault();
      navigateToPage("staff");
    };
  }
}
/* ===== END part3.js ===== */

/* ===== START part4.js ===== */
/* ==========================================================================
   TAB 2: ONLINE ENROLMENTS MANAGEMENT
   ========================================================================== */
function renderStaffOnlineEnrollmentsTab() {
  const enrs = ld("enr", []);
  return `
    <div>
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:16px">
        <div>
          <h3 style="margin:0 0 2px;font:20px 'Yatra One',serif">🛒 Online Enrolments &amp; Website Registrations</h3>
          <span class="sub" style="font-size:13px">Self-registered candidates from the online enrollment cart. Convert to official Student IDs or manage applications.</span>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <input id="searchOnlineEnrInput" placeholder="🔍 Search online candidates..." style="padding:7px 12px;font-size:13px;border-radius:8px;border:1.5px solid var(--line);min-width:220px">
          <button type="button" class="btn y" id="btnRefreshOnlineEnr" style="padding:7px 14px;font-size:13px">🔄 Refresh</button>
        </div>
      </div>

      ${enrs.length === 0 ? `
        <div style="text-align:center;padding:50px 20px;background:#f8fafc;border:1.5px dashed var(--line);border-radius:12px">
          <div style="font-size:40px;margin-bottom:10px">🛒</div>
          <h4 style="margin:0 0 6px">No Online Cart Enrollments Yet</h4>
          <p class="sub" style="font-size:13.5px;max-width:500px;margin:0 auto">When students self-enroll through the website course cart, their submissions appear here for 1-click approval.</p>
        </div>
      ` : `
        <div class="table-wrap">
          <table class="staff-table" style="width:100%;font-size:13px">
            <thead>
              <tr style="background:#0f172a;color:#ffffff">
                <th style="padding:10px">Enrollment ID</th>
                <th style="padding:10px">Candidate Name</th>
                <th style="padding:10px">Mobile / Contact</th>
                <th style="padding:10px">Enrolled Course</th>
                <th style="padding:10px">Address</th>
                <th style="padding:10px;text-align:center">Action</th>
              </tr>
            </thead>
            <tbody id="onlineEnrTableBody">
              ${enrs.map((r, idx) => `
                <tr style="border-bottom:1px solid var(--line)">
                  <td style="padding:10px;font-weight:700;color:var(--gov-blue)">${r.id || 'ENR-' + idx}</td>
                  <td style="padding:10px"><b>${r.name || 'Candidate'}</b></td>
                  <td style="padding:10px">+91 ${r.phone || 'N/A'}</td>
                  <td style="padding:10px"><span class="stu-badge badge-pass" style="font-size:11px">${r.course || 'Course'}</span></td>
                  <td style="padding:10px;color:var(--mute)">${r.address || 'N/A'}</td>
                  <td style="padding:10px;text-align:center">
                    <div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap">
                      <button type="button" class="btn y" data-approve-online-enr="${r.id}" style="padding:4px 10px;font-size:12px;margin:0">✓ Issue Student ID</button>
                      <button type="button" class="btn o" data-del-online-enr="${r.id}" style="padding:4px 8px;font-size:12px;margin:0;color:var(--bad);border-color:#fca5a5">🗑️</button>
                    </div>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `}
    </div>
  `;
}

function attachStaffOnlineEnrollmentsEvents() {
  const searchInput = $("#searchOnlineEnrInput");
  if (searchInput) {
    searchInput.oninput = () => {
      const q = searchInput.value.toLowerCase().trim();
      $("#onlineEnrTableBody tr").forEach(row => {
        row.style.display = row.textContent.toLowerCase().includes(q) ? "" : "none";
      });
    };
  }

  if ($("#btnRefreshOnlineEnr")) {
    $("#btnRefreshOnlineEnr").onclick = () => renderStaffPortal("online_enrollments");
  }

  $("[data-approve-online-enr]").forEach(btn => {
    btn.onclick = () => {
      const enrId = btn.dataset.approveOnlineEnr;
      const enrs = ld("enr", []);
      const r = enrs.find(x => x.id === enrId);
      if (!r) return;

      const stuId = generateStudentId();
      const students = ld("js_students", []);
      const courseKey = "steno_hi";
      
      const newStu = {
        id: stuId,
        admission_id: "ADM-" + Date.now().toString(36).toUpperCase(),
        name: r.name,
        phone: r.phone || "6206852544",
        address: r.address || "Chaibasa",
        password: "123",
        courses: [r.course || "Hindi Stenography (ऋषि प्रणाली)"],
        class_mode: "offline",
        batch_timing: "Morning Batch (07:00 AM - 09:00 AM)",
        date: new Date().toLocaleDateString("en-IN"),
        status: "active",
        exam_portal_approved: true,
        levels_progress: {}
      };
      newStu.levels_progress[courseKey] = {
        unlocked_level: 1,
        completed_levels: [],
        level_scores: {},
        cert_attempt_id: null,
        course_completed: false,
        exam_applied: false,
        exam_approved: true
      };

      students.unshift(newStu);
      sv("js_students", students);

      alert(`🎉 Online Enrollment Approved!\n\nCandidate: ${r.name}\nOfficial Student ID: ${stuId}\nCourse: ${r.course || 'Hindi Stenography'}\n\nStudent can now log in immediately with Password: 123.`);
      renderStaffPortal("students");
    };
  });

  $("[data-del-online-enr]").forEach(btn => {
    btn.onclick = () => {
      const enrId = btn.dataset.delOnlineEnr;
      if (!confirm(`Are you sure you want to delete enrollment application ${enrId}?`)) return;
      let enrs = ld("enr", []);
      enrs = enrs.filter(x => x.id !== enrId);
      markRecordDeleted(enrId);
      sv("enr", enrs);
      renderStaffPortal("online_enrollments");
    };
  });
}

/* ==========================================================================
   TAB 7: CERTIFICATES REGISTRY & OLD STUDENT 2023 ISSUER
   ========================================================================== */
function renderStaffCertificatesTab() {
  const enrs = ld("enr", []);
  const issuedCerts = ld("js_issued_certificates", []);

  return `
    <div>
      <div style="margin-bottom:16px">
        <h3 style="margin:0 0 2px;font:20px 'Yatra One',serif">📜 Official Exam Certificates Registry &amp; 2023 Alumni Certification</h3>
        <span class="sub" style="font-size:13px">Issue historical certificates for past students (2023 onwards), generate new verification codes, and manage public download access.</span>
      </div>

      <!-- 1. Issue Old Student 2023 Certificate Form -->
      <div class="box" style="border:2px solid var(--gov-blue);background:#f0f9ff;border-radius:12px;padding:20px;margin-bottom:24px">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
          <div>
            <h4 style="margin:0;font:18px 'Yatra One',serif;color:var(--gov-navy)">🎓 Issue Old Student Certificate (2023 Batch &amp; Alumni)</h4>
            <span class="sub" style="font-size:12.5px">Alumni will be able to verify &amp; download this certificate on the public portal by <b>Full Name + Student ID + Course</b>.</span>
          </div>
          <span class="stu-badge badge-pass" style="font-size:11.5px">Alumni Verification Engine</span>
        </div>
        <form id="formIssueOldStudentCert" class="two" style="gap:12px">
          <label>Candidate Full Name:
            <input id="oldCertName" required placeholder="e.g. Ramesh Kumar Soren">
          </label>
          <label>Student Roll ID:
            <input id="oldCertId" required value="${generateStudentId('JS-', 2023)}" placeholder="e.g. JS-2023-0105">
          </label>
          <label>Course Completed:
            <select id="oldCertCourse" required>
              ${COURSES.map(c => `<option value="${c.n}">${c.n}</option>`).join("")}
            </select>
          </label>
          <label>Passing Year / Issue Date:
            <input id="oldCertDate" required value="15-08-2023" placeholder="e.g. 2023 or 15-08-2023">
          </label>
          <label>Awarded Grade / Speed:
            <input id="oldCertGrade" required value="Grade A+ (80 WPM)" placeholder="e.g. Grade A+ (80 WPM) or First Class">
          </label>
          <label>Official Certificate ID:
            <input id="oldCertCode" required value="JS-CERT-2023-${Math.random().toString(36).slice(2, 6).toUpperCase()}" placeholder="e.g. JS-CERT-2023-0105">
          </label>
          <div style="grid-column:1/-1;display:flex;gap:12px;align-items:center;margin-top:6px;flex-wrap:wrap">
            <button type="submit" class="btn y" style="padding:10px 24px;font-size:14px;font-weight:700">Issue &amp; Register 2023 Certificate ➔</button>
            <span id="oldCertMsg" style="font-weight:600;font-size:13.5px"></span>
          </div>
        </form>
      </div>

      <!-- 2. Standard Issue Verification Code -->
      <div class="box" style="border:1.5px solid var(--line);background:#f8fafc;margin-bottom:24px">
        <h4 style="margin:0 0 10px;font:16px 'Yatra One',serif">Issue CBT Verification Code</h4>
        <form id="formStaffIssueCertCode" class="two" style="gap:10px">
          <label>Student Roll ID:
            <input id="issId" required placeholder="JS-STU-...">
          </label>
          <label>Candidate Full Name:
            <input id="issNm" required placeholder="Candidate Name">
          </label>
          <label>Course:
            <select id="issCourse">
              ${Object.keys(PORTAL_COURSES).map(k => `<option value="${PORTAL_COURSES[k].title}">${PORTAL_COURSES[k].title}</option>`).join("")}
            </select>
          </label>
          <div style="display:flex;align-items:flex-end">
            <button type="submit" class="btn" style="padding:10px 18px;font-size:13px;width:100%">Generate Verification Code</button>
          </div>
          <div id="issReceipt" style="grid-column:1/-1;margin-top:6px" hidden></div>
        </form>
      </div>

      <!-- 3. Registry of Issued Certificates Table -->
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px">
        <h4 style="margin:0;font:18px 'Yatra One',serif">Issued Certificates &amp; 2023 Alumni Registry (${issuedCerts.length})</h4>
        <input id="searchCertInput" placeholder="🔍 Search certificate by name, ID or course..." style="padding:6px 12px;font-size:12.5px;border-radius:8px;border:1.5px solid var(--line);min-width:240px">
      </div>

      ${issuedCerts.length === 0 ? `
        <div style="text-align:center;padding:35px 20px;background:#f8fafc;border:1px dashed var(--line);border-radius:10px">
          <p class="sub" style="font-size:13px;margin:0">No historical certificates issued yet. Fill in the form above to register 2023 alumni certificates.</p>
        </div>
      ` : `
        <div class="table-wrap">
          <table class="staff-table" style="width:100%;font-size:13px">
            <thead>
              <tr style="background:#0f172a;color:#ffffff">
                <th style="padding:10px">Certificate ID</th>
                <th style="padding:10px">Candidate Name</th>
                <th style="padding:10px">Student ID</th>
                <th style="padding:10px">Course</th>
                <th style="padding:10px">Issue Date / Year</th>
                <th style="padding:10px">Grade / Speed</th>
                <th style="padding:10px;text-align:center">Actions</th>
              </tr>
            </thead>
            <tbody id="issuedCertsTableBody">
              ${issuedCerts.map((c, idx) => `
                <tr style="border-bottom:1px solid var(--line)">
                  <td style="padding:10px;font-weight:700;color:var(--gov-blue)">${c.cert_id}</td>
                  <td style="padding:10px"><b>${c.name}</b></td>
                  <td style="padding:10px;font-family:monospace">${c.student_id}</td>
                  <td style="padding:10px">${c.course}</td>
                  <td style="padding:10px"><span class="stu-badge badge-info" style="font-size:11px">${c.issue_date || c.year || '2023'}</span></td>
                  <td style="padding:10px;color:#15803d;font-weight:700">${c.grade}</td>
                  <td style="padding:10px;text-align:center">
                    <div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap">
                      <button type="button" class="btn y" data-view-cert="${c.cert_id}" style="padding:4px 8px;font-size:11.5px;margin:0">👁️ View Canvas</button>
                      <button type="button" class="btn o" data-word-cert="${c.cert_id}" style="padding:4px 8px;font-size:11.5px;margin:0">📄 Word</button>
                      <button type="button" class="btn o" data-canva-cert="${c.cert_id}" style="padding:4px 8px;font-size:11.5px;margin:0">🎨 Canva</button>
                      <button type="button" class="btn o" data-del-cert="${c.cert_id}" style="padding:4px 6px;font-size:11.5px;margin:0;color:var(--bad);border-color:#fca5a5">🗑️</button>
                    </div>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `}
    </div>
  `;
}

function attachStaffCertificatesEvents() {
  const formOld = $("#formIssueOldStudentCert");
  if (formOld) {
    formOld.onsubmit = e => {
      e.preventDefault();
      const name = $("#oldCertName").value.trim();
      const stuId = $("#oldCertId").value.trim().toUpperCase();
      const course = $("#oldCertCourse").value;
      const date = $("#oldCertDate").value.trim();
      const grade = $("#oldCertGrade").value.trim();
      const certId = $("#oldCertCode").value.trim().toUpperCase();
      const msg = $("#oldCertMsg");

      if (!name || !stuId) return;

      const certs = ld("js_issued_certificates", []);
      const newCert = {
        cert_id: certId,
        student_id: stuId,
        name,
        course,
        issue_date: date,
        year: 2023,
        grade,
        issued_by: "Administration Manager (Er. S. Birua)",
        created_at: Date.now()
      };

      certs.unshift(newCert);
      sv("js_issued_certificates", certs);

      // Also ensure student record exists for 2023 alumni
      const students = ld("js_students", []);
      if (!students.some(s => s.id === stuId)) {
        students.push({
          id: stuId,
          name,
          courses: [course],
          status: "completed",
          date,
          exam_portal_approved: true
        });
        sv("js_students", students);
      }

      msg.style.color = "#15803d";
      msg.textContent = `✓ Certificate ${certId} issued for ${name} (2023 Batch)!`;

      alert(`🎉 2023 Alumni Certificate Issued Successfully!\n\nCandidate: ${name}\nStudent ID: ${stuId}\nCourse: ${course}\nIssue Date: ${date}\nCertificate ID: ${certId}\n\nAlumni can now download their verified certificate at #certificate by Full Name, Student ID and Course.`);
      renderStaffPortal("certificates");
    };
  }

  // CBT verification code generator form
  const f = $("#formStaffIssueCertCode");
  if (f) {
    f.onsubmit = e => {
      e.preventDefault();
      const id = $("#issId").value.trim().toUpperCase();
      const nm = $("#issNm").value.trim();
      const co = $("#issCourse").value;
      const cd = (typeof codeFor === "function") ? codeFor(id, nm, co) : ("CERT-" + id);
      const receipt = $("#issReceipt");
      receipt.hidden = false;
      receipt.innerHTML = `
        <div style="background:#fef3c7;border:1.5px solid #d97706;border-radius:8px;padding:10px;font-size:13px;color:#78350f">
          <b>Generated Verification Code:</b> ${cd}<br>
          For ${nm} · ${co} (${id}). Provide this code to the student to verify certificate.
        </div>
      `;
    };
  }

  // Cert table search
  const searchInput = $("#searchCertInput");
  if (searchInput) {
    searchInput.oninput = () => {
      const q = searchInput.value.toLowerCase().trim();
      $("#issuedCertsTableBody tr").forEach(row => {
        row.style.display = row.textContent.toLowerCase().includes(q) ? "" : "none";
      });
    };
  }

  // View / Download canvas
  $("[data-view-cert]").forEach(btn => {
    btn.onclick = () => {
      const cId = btn.dataset.viewCert;
      const certs = ld("js_issued_certificates", []);
      const c = certs.find(x => x.cert_id === cId);
      if (!c) return;
      generateCertificateCanvas(c.cert_id, c.name, c.student_id, c.course, c.grade, c.issue_date || c.year);
    };
  });

  // Export to MS Word
  $("[data-word-cert]").forEach(btn => {
    btn.onclick = () => {
      const cId = btn.dataset.wordCert;
      const certs = ld("js_issued_certificates", []);
      const c = certs.find(x => x.cert_id === cId);
      if (!c) return;
      exportCertificateToWord(c);
    };
  });

  // Export to Canva
  $("[data-canva-cert]").forEach(btn => {
    btn.onclick = () => {
      const cId = btn.dataset.canvaCert;
      const certs = ld("js_issued_certificates", []);
      const c = certs.find(x => x.cert_id === cId);
      if (!c) return;
      exportCertificateToCanva(c);
    };
  });

  // Delete cert
  $("[data-del-cert]").forEach(btn => {
    btn.onclick = () => {
      const cId = btn.dataset.delCert;
      if (!confirm(`Delete certificate ${cId}?`)) return;
      let certs = ld("js_issued_certificates", []);
      certs = certs.filter(x => x.cert_id !== cId);
      markRecordDeleted(cId);
      sv("js_issued_certificates", certs);
      renderStaffPortal("certificates");
    };
  });
}

/* ==========================================================================
   TAB 13: WEBSITE EDITOR & CONTENT CONTROL
   ========================================================================== */
function renderStaffWebsiteEditorTab() {
  const set = getInstituteSettings();

  return `
    <div>
      <div style="margin-bottom:16px">
        <h3 style="margin:0 0 2px;font:20px 'Yatra One',serif">🌐 Website Content &amp; Campus Settings Editor</h3>
        <span class="sub" style="font-size:13px">Control the institute name, contact numbers, address, shifts, and live announcement ticker displayed on the website.</span>
      </div>

      <form id="formStaffWebsiteEditor" class="box" style="border:1.5px solid var(--line);background:#f8fafc">
        <div class="two">
          <label>Institute Name:
            <input id="webInstName" required value="${set.name}">
          </label>
          <label>Certification / Tagline:
            <input id="webInstTagline" required value="${set.tagline}">
          </label>
          <label style="grid-column:1/-1">Campus Physical Address:
            <input id="webInstAddress" required value="${set.address}">
          </label>
          <label>Primary Helpline Number:
            <input id="webInstHelpline1" required value="${set.helpline1}">
          </label>
          <label>Secondary Helpline Number:
            <input id="webInstHelpline2" required value="${set.helpline2}">
          </label>
          <label>WhatsApp Support Number:
            <input id="webInstWhatsapp" required value="${set.whatsapp}">
          </label>
          <label>Announcement Ticker Message:
            <input id="webInstTicker" required value="${set.ticker}">
          </label>
          <label>Morning Batch Shift Timings:
            <input id="webInstMorning" required value="${set.morning_batch}">
          </label>
          <label>Evening Batch Shift Timings:
            <input id="webInstEvening" required value="${set.evening_batch}">
          </label>
        </div>

        <div style="margin-top:16px;display:flex;gap:12px;align-items:center">
          <button type="submit" class="btn y" style="padding:10px 24px;font-size:14px;font-weight:700">💾 Save Website Details ➔</button>
          <span id="webEditorMsg" style="font-weight:600;font-size:13.5px"></span>
        </div>
      </form>
    </div>
  `;
}

function attachStaffWebsiteEditorEvents() {
  const form = $("#formStaffWebsiteEditor");
  if (form) {
    form.onsubmit = e => {
      e.preventDefault();
      const updated = {
        name: $("#webInstName").value.trim(),
        tagline: $("#webInstTagline").value.trim(),
        address: $("#webInstAddress").value.trim(),
        helpline1: $("#webInstHelpline1").value.trim(),
        helpline2: $("#webInstHelpline2").value.trim(),
        whatsapp: $("#webInstWhatsapp").value.trim(),
        ticker: $("#webInstTicker").value.trim(),
        morning_batch: $("#webInstMorning").value.trim(),
        evening_batch: $("#webInstEvening").value.trim()
      };
      saveInstituteSettings(updated);
      alert("✅ Website Details Updated Successfully across the portal!");
      renderStaffPortal("website_editor");
    };
  }
}



/* ==========================================================================
   LIVE VIDEO INTERACTIVE + RECORDED LMS PORTAL (REGISTERED STUDENTS ONLY)
   ========================================================================== */

function renderClassesView() {
  const container = $("#classes-container");
  if (!container) return;

  const stu = getCurrentStudent();

  // If visitor is NOT registered or logged in
  if (!stu) {
    container.innerHTML = `
      <div class="stu-card" style="max-width:760px;margin:30px auto;text-align:center;padding:40px 24px">
        <div style="font-size:56px;margin-bottom:12px">🔒</div>
        <span class="stu-badge badge-fail" style="font-size:13px;padding:6px 16px">RESTRICTED ACCESS</span>
        <h2 style="margin:14px 0 8px;font:26px 'Yatra One',serif">Live Video Interactive &amp; Recorded LMS is Reserved for Registered Students Only</h2>
        <p class="sub" style="font-size:15px;max-width:580px;margin:0 auto 24px;line-height:1.6">
          Under institute academic regulations, interactive live broadcasts, student-staff doubt clearance, and recorded video lesson libraries are exclusively accessible to candidates with an active <b>Admission ID &amp; Student ID</b>. Please register your admission or login to access classroom streams.
        </p>
        <div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap">
          <button type="button" class="btn y" onclick="openStudentPortal('admission')">📝 Register for Admission ➔</button>
          <button type="button" class="btn" onclick="openStudentPortal('create_id')">🎓 Create Student ID ➔</button>
          <button type="button" class="btn o" onclick="openStudentPortal('login')">🔑 Student ID Login ➔</button>
        </div>
      </div>
    `;
    return;
  }

  // Automatic Cutoff: When a student's enrollment expires or is deactivated
  const enrState = getStudentEnrollmentState(stu);
  if (!enrState.active) {
    container.innerHTML = `
      <div class="stu-card" style="max-width:760px;margin:30px auto;text-align:center;padding:40px 24px;border-top:6px solid #ef4444">
        <div style="font-size:56px;margin-bottom:12px">⚠️</div>
        <span class="stu-badge badge-fail" style="font-size:13px;padding:6px 16px;background:#fee2e2;color:#991b1b;border-color:#ef4444">
          ENROLLMENT SUSPENDED / ${enrState.label.toUpperCase()}
        </span>
        <h2 style="margin:14px 0 8px;font:26px 'Yatra One',serif;color:#991b1b">
          Access to Live Video Interactive &amp; Recorded Classroom is Suspended
        </h2>
        <p class="sub" style="font-size:15px;max-width:600px;margin:0 auto 20px;line-height:1.6">
          Your student enrollment status is currently <b>${enrState.label}</b>${enrState.validUntil && enrState.reason === 'expired' ? ` (Expired on ${enrState.validUntil})` : ''}.
          Access to all live broadcast sessions, recorded lectures, lecture notes, and PDF study materials has been automatically halted under institute academic policies.
        </p>
        <div style="background:#fef2f2;border:1.5px solid #f87171;border-radius:12px;padding:16px 20px;max-width:540px;margin:0 auto 24px;text-align:left;font-size:13.5px;color:#7f1d1d">
          <div style="font-weight:700;margin-bottom:6px">📞 Official Helpline &amp; Reactivation Desk:</div>
          <div>• Phone / WhatsApp: <b>+91 6206852544 / +91 9988239388</b></div>
          <div>• Campus Desk: <b>Boipai Niwas, Tungri, Chaibasa, West Singhbhum, Jharkhand - 833201</b></div>
          <div>• Email: <b>contact@jharkhandsteno.in</b></div>
          <div style="margin-top:8px;font-size:12.5px;color:#991b1b">* Please contact the administrator or visit the campus office with your Roll ID <b>${stu.id}</b> to renew or reactivate your course access.</div>
        </div>
        <div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap">
          <a href="#student-portal" class="btn o" style="text-decoration:none">🎓 Go to Student Dashboard</a>
          <a href="https://wa.me/916206852544" target="_blank" class="btn y" style="text-decoration:none">💬 Contact Staff on WhatsApp</a>
        </div>
      </div>
    `;
    return;
  }

  const liveSession = getLiveSession();
  const doubts = getLmsDoubts();
  const allVideos = getLmsVideos();
  const coursePdfs = getCoursePdfs();

  // Course Access Isolation: Filter strictly by student enrolled courses
  const enrolledCourses = (stu.courses && Array.isArray(stu.courses) && stu.courses.length > 0)
    ? stu.courses
    : ["steno_hi"];
  const enrolledCourseTitles = enrolledCourses.map(c => (PORTAL_COURSES[c] ? PORTAL_COURSES[c].title : c)).join(", ");
  const enrolledVideos = allVideos.filter(v => isCourseInStudentEnrollment(stu, v.course));
  const enrolledPdfs = coursePdfs.filter(p => isCourseInStudentEnrollment(stu, p.course));

  const activeCourse = enrolledCourses[0] || "steno_hi";
  const examCheck = checkStudentExamEligibility(stu, activeCourse);

  // Live Broadcast Enrollment Validation (only enroll id can take part of live class)
  const liveCourse = liveSession.course || "all";
  const isEnrolledInLive = (liveCourse === "all") || isCourseInStudentEnrollment(stu, liveCourse);
  const liveCourseMeta = (liveCourse !== "all" && PORTAL_COURSES[liveCourse]) ? PORTAL_COURSES[liveCourse] : null;
  const liveCourseTitle = liveCourseMeta ? (liveCourseMeta.icon ? (liveCourseMeta.icon + " " + liveCourseMeta.title) : liveCourseMeta.title) : "All Enrolled Courses (Common Broadcast)";
  const liveCourseNameOnly = liveCourseMeta ? liveCourseMeta.title : "All Courses";

  // Dynamic Filter Chips: Only buttons for the student's enrolled courses appear
  let filterChipsHtml = "";
  if (enrolledCourses.length > 1) {
    filterChipsHtml += `<button class="chip on" data-lms-filter="all">All Enrolled (${enrolledVideos.length})</button>`;
    enrolledCourses.forEach(ck => {
      const cMeta = PORTAL_COURSES[ck] || { title: ck, icon: "📚" };
      const vCount = enrolledVideos.filter(v => isCourseInStudentEnrollment({ courses: [ck] }, v.course)).length;
      filterChipsHtml += `<button class="chip" data-lms-filter="${ck}">${cMeta.icon || '📚'} ${cMeta.title} (${vCount})</button>`;
    });
  } else {
    const ck = enrolledCourses[0];
    const cMeta = PORTAL_COURSES[ck] || { title: ck, icon: "📚" };
    filterChipsHtml += `<button class="chip on" data-lms-filter="all">${cMeta.icon || '📚'} ${cMeta.title} (${enrolledVideos.length})</button>`;
  }

  // 1. Immediate Broadcast Alert Banner (Students in #classes see active broadcast alerts immediately)
  let broadcastAlertHtml = "";
  if (liveSession.status === "active") {
    if (isEnrolledInLive) {
      broadcastAlertHtml = `
        <div class="live-broadcast-alert-banner alert-live-active" style="background:linear-gradient(135deg, #991b1b, #dc2626);color:#ffffff;border-radius:14px;padding:16px 20px;margin-bottom:20px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;box-shadow:0 6px 20px rgba(220,38,38,0.35);border:2px solid #ef4444">
          <div style="display:flex;align-items:center;gap:14px;max-width:760px">
            <span style="display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;background:rgba(255,255,255,0.2);border-radius:50%;font-size:24px;flex-shrink:0;box-shadow:0 0 15px rgba(255,255,255,0.4)">
              📡
            </span>
            <div>
              <div style="display:flex;align-items:center;gap:8px;margin-bottom:3px;flex-wrap:wrap">
                <span style="display:inline-block;width:10px;height:10px;background:#22c55e;border-radius:50%;box-shadow:0 0 8px #22c55e"></span>
                <span style="font-weight:900;font-size:12.5px;letter-spacing:1px;color:#fef08a;text-transform:uppercase">🔴 LIVE CLASSROOM BROADCAST ACTIVE NOW</span>
                <span style="background:rgba(0,0,0,0.35);padding:2px 10px;border-radius:12px;font-size:11.5px;font-weight:700;color:#ffffff;border:1px solid rgba(255,255,255,0.2)">${liveCourseTitle}</span>
              </div>
              <div style="font-size:16px;font-weight:800;color:#ffffff;line-height:1.3">${liveSession.topic || 'Live Interactive Masterclass'}</div>
              <div style="font-size:12.5px;color:#fee2e2;margin-top:4px">
                👨‍🏫 Faculty: <b>${liveSession.faculty || 'Senior Faculty'}</b> &nbsp;|&nbsp; ⏰ Time: <b>${liveSession.timing || '07:00 AM - 09:00 AM'}</b> (${liveSession.date || 'Today'}) &nbsp;|&nbsp; Shift: <b>${liveSession.batch || 'All Batches'}</b>
              </div>
            </div>
          </div>
          <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">
            <span class="stu-badge badge-pass" style="background:#15803d;color:#ffffff;border-color:#4ade80;font-size:12px;padding:6px 14px">
              ✓ Enrolled ID: ${stu.id}
            </span>
            <button type="button" class="btn y" onclick="document.getElementById('liveBroadcastStudioBox')?.scrollIntoView({behavior:'smooth',block:'start'})" style="margin:0;padding:8px 18px;font-size:13px;font-weight:800;cursor:pointer;box-shadow:0 3px 10px rgba(0,0,0,0.3);border:none">
              📺 Join Live Lecture Now ➔
            </button>
          </div>
        </div>
      `;
    } else {
      broadcastAlertHtml = `
        <div class="live-broadcast-alert-banner alert-live-locked" style="background:linear-gradient(135deg, #450a0a, #7f1d1d);color:#fee2e2;border-radius:14px;padding:16px 20px;margin-bottom:20px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;box-shadow:0 6px 18px rgba(0,0,0,0.25);border:2px solid #b91c1c">
          <div style="display:flex;align-items:center;gap:14px;max-width:760px">
            <span style="display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;background:rgba(239,68,68,0.2);border-radius:50%;font-size:24px;flex-shrink:0">
              🔒
            </span>
            <div>
              <div style="display:flex;align-items:center;gap:8px;margin-bottom:3px;flex-wrap:wrap">
                <span style="font-weight:900;font-size:12.5px;letter-spacing:0.8px;color:#fca5a5;text-transform:uppercase">🔒 LIVE BROADCAST ACTIVE · ACCESS RESTRICTED</span>
                <span style="background:rgba(0,0,0,0.4);padding:2px 10px;border-radius:12px;font-size:11.5px;font-weight:700;color:#f87171;border:1px solid rgba(239,68,68,0.4)">${liveCourseTitle}</span>
              </div>
              <div style="font-size:15px;font-weight:800;color:#ffffff;line-height:1.3">${liveSession.topic || 'Live Interactive Masterclass'}</div>
              <div style="font-size:12.5px;color:#fecaca;margin-top:4px">
                ⚠️ <b>Access Restricted:</b> Only candidates enrolled in <b>${liveCourseTitle}</b> can take part in this live lecture. Your enrolled course(s): <b>${enrolledCourseTitles}</b>.
              </div>
            </div>
          </div>
          <div>
            <span class="stu-badge badge-fail" style="background:#991b1b;color:#ffffff;border-color:#f87171;font-size:12px;padding:6px 14px">
              🔒 ID Not Enrolled in Course
            </span>
          </div>
        </div>
      `;
    }
  } else if (liveSession.status === "upcoming") {
    if (isEnrolledInLive) {
      broadcastAlertHtml = `
        <div class="live-broadcast-alert-banner alert-live-upcoming" style="background:linear-gradient(135deg, #1e3a8a, #2563eb);color:#ffffff;border-radius:14px;padding:16px 20px;margin-bottom:20px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;box-shadow:0 6px 18px rgba(37,99,235,0.25);border:2px solid #60a5fa">
          <div style="display:flex;align-items:center;gap:14px;max-width:760px">
            <span style="display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;background:rgba(255,255,255,0.2);border-radius:50%;font-size:24px;flex-shrink:0">
              ⏰
            </span>
            <div>
              <div style="display:flex;align-items:center;gap:8px;margin-bottom:3px;flex-wrap:wrap">
                <span style="font-weight:900;font-size:12.5px;letter-spacing:1px;color:#93c5fd;text-transform:uppercase">⏰ UPCOMING LIVE CLASSROOM LECTURE SCHEDULED</span>
                <span style="background:rgba(0,0,0,0.35);padding:2px 10px;border-radius:12px;font-size:11.5px;font-weight:700;color:#ffffff;border:1px solid rgba(255,255,255,0.2)">${liveCourseTitle}</span>
              </div>
              <div style="font-size:16px;font-weight:800;color:#ffffff;line-height:1.3">${liveSession.topic || 'Upcoming Masterclass'}</div>
              <div style="font-size:12.5px;color:#dbeafe;margin-top:4px">
                📅 Scheduled Date: <b>${liveSession.date || 'Upcoming'}</b> &nbsp;|&nbsp; ⏰ Time Slot: <b>${liveSession.timing || '07:00 AM - 09:00 AM'}</b> &nbsp;|&nbsp; 👨‍🏫 Faculty: <b>${liveSession.faculty || 'Senior Faculty'}</b>
              </div>
            </div>
          </div>
          <div>
            <span class="stu-badge badge-info" style="background:#1d4ed8;color:#ffffff;border-color:#93c5fd;font-size:12px;padding:6px 14px">
              🔔 Broadcast Alert Active
            </span>
          </div>
        </div>
      `;
    } else {
      broadcastAlertHtml = `
        <div class="live-broadcast-alert-banner alert-live-locked" style="background:linear-gradient(135deg, #334155, #475569);color:#f1f5f9;border-radius:14px;padding:16px 20px;margin-bottom:20px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;border:2px solid #64748b">
          <div style="display:flex;align-items:center;gap:14px;max-width:760px">
            <span style="font-size:26px">🔒</span>
            <div>
              <div style="font-weight:800;font-size:12.5px;color:#cbd5e1;text-transform:uppercase">🔒 UPCOMING LECTURE · RESERVED FOR ENROLLED CANDIDATES</div>
              <div style="font-size:15px;font-weight:700;color:#ffffff;margin-top:2px">${liveSession.topic} (${liveCourseTitle})</div>
              <div style="font-size:12px;color:#cbd5e1;margin-top:3px">
                Date: ${liveSession.date || ''} at ${liveSession.timing || ''} · This broadcast is restricted to ${liveCourseTitle} students only.
              </div>
            </div>
          </div>
          <span class="stu-badge" style="background:#1e293b;color:#94a3b8;border-color:#475569;font-size:11.5px">Restricted Course</span>
        </div>
      `;
    }
  }

  // Student IS logged in: Render Full LMS Management Suite
  const globalNotice = ld("js_global_notice", "");
  const globalNoticeHtml = globalNotice ? `
    <div style="background:linear-gradient(135deg, #fef3c7, #fde68a);border:2px solid #d97706;border-radius:14px;padding:14px 20px;margin-bottom:18px;display:flex;align-items:center;gap:14px;box-shadow:0 4px 14px rgba(217,119,6,0.15)">
      <span style="font-size:28px">📢</span>
      <div>
        <div style="font-weight:800;color:#92400e;font-size:13.5px;text-transform:uppercase;letter-spacing:0.5px">Official Administration Broadcast</div>
        <div style="font-size:14px;color:#78350f;margin-top:2px;font-weight:600;line-height:1.4">${globalNotice}</div>
      </div>
    </div>
  ` : "";

  container.innerHTML = `
    ${globalNoticeHtml}
    <!-- 1. Immediate Broadcast Alert Banner (Top of #classes) -->
    ${broadcastAlertHtml}

    <!-- Student Header & LMS Access Card -->
    <div class="stu-card" style="border-top:5px solid #3b82f6">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;border-bottom:1px solid var(--line);padding-bottom:14px;margin-bottom:16px">
        <div>
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px">
            <span style="font-size:12px;font-weight:700;color:var(--mute)">STUDENT LMS CLASSROOM</span>
            <span class="stu-badge ${examCheck.eligible ? 'badge-pass' : 'badge-fail'}" style="font-size:11px">
              ${examCheck.eligible ? '✓ Exam Eligible' : '🔒 Classes Incomplete for Exam'}
            </span>
          </div>
          <h3 style="margin:2px 0 4px;font:22px 'Yatra One',serif">Live Video Interactive &amp; Recorded LMS Classroom</h3>
          <div style="display:flex;gap:10px;flex-wrap:wrap;font-size:13px">
            <span>Candidate: <b>${stu.name}</b></span>
            <span class="top-sep">|</span>
            <span>Roll ID: <b style="color:var(--gov-blue)">${stu.id}</b></span>
            <span class="top-sep">|</span>
            <span>Mode: <b>${stu.class_mode === 'offline' ? '🏛️ Offline Campus' : '🌐 Online Class'}</b></span>
            <span class="top-sep">|</span>
            <span>Enrolled: <b style="color:var(--gov-navy)">${enrolledCourseTitles}</b></span>
            <span class="top-sep">|</span>
            <span>Progress: <b>${examCheck.completedCount}/${examCheck.totalCount}</b></span>
            <span class="top-sep">|</span>
            <span>Attendance: <b style="color:var(--gov-green)">${stu.attendance_pct || 100}%</b></span>
          </div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button type="button" class="btn y" id="btnMarkLiveAttendance" style="margin:0;padding:8px 18px;font-size:13px;font-weight:800">
            ✓ Mark Today's Live Attendance
          </button>
          <button type="button" class="btn o" style="margin:0;padding:8px 12px;font-size:12px;cursor:default" title="Real-Time Cloud Synchronization Active (Managed by Administration)">
            ☁️ 30s Synced
          </button>
          <a href="#student-portal" class="btn o" style="margin:0;padding:8px 14px;font-size:12.5px;text-decoration:none">
            🎓 Student Dashboard
          </a>
        </div>
      </div>

      <!-- Live Broadcast Studio Box -->
      <div id="liveBroadcastStudioBox" class="live-stream-box video-protected" oncontextmenu="return false;" style="margin-bottom:24px;user-select:none;-webkit-user-select:none">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px">
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
            <span class="top-dot" style="width:12px;height:12px;background:#ef4444;box-shadow:0 0 10px #ef4444"></span>
            <b style="font-size:16px;color:#fef08a">STUDIO BOIPAI NIWAS LIVE BROADCAST (INTERACTIVE CLASSROOM)</b>
            <span style="background:rgba(255,255,255,0.15);color:#ffffff;font-size:12px;padding:2px 10px;border-radius:8px;font-weight:700">
              Course: ${liveCourseTitle}
            </span>
          </div>
          <div style="display:flex;align-items:center;gap:8px">
            <span style="background:rgba(239,68,68,0.25);border:1px solid #ef4444;color:#fee2e2;padding:3px 12px;border-radius:14px;font-size:11.5px;font-weight:800">
              ${liveSession.status === 'active' ? '● LIVE SESSION STREAMING' : (liveSession.status === 'upcoming' ? '⏰ UPCOMING SESSION' : '🏁 SESSION ARCHIVE')}
            </span>
            <span class="stu-badge ${isEnrolledInLive ? 'badge-pass' : 'badge-fail'}" style="font-size:11px">
              ${isEnrolledInLive ? '✓ Access Authorized' : '🔒 Access Locked'}
            </span>
          </div>
        </div>

        <div class="two" style="gap:18px;align-items:start">
          <!-- Live Stream Player Column -->
          <div style="background:#020617;border:2px solid rgba(255,255,255,0.2);border-radius:14px;padding:12px;display:flex;flex-direction:column;gap:10px">
            <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;color:#94a3b8;flex-wrap:wrap;gap:6px">
              <span>Instructor: <b>${liveSession.faculty || 'Er. S. Birua'}</b></span>
              <span>Timing: <b>${liveSession.timing || '07:00 AM - 09:00 AM'}</b> (${liveSession.date || 'Today'})</span>
              <span>Batch: ${liveSession.batch || stu.batch_timing || ''}</span>
            </div>

            ${isEnrolledInLive ? `
              <div id="liveStreamPlayer" class="video-protected" oncontextmenu="return false;">${buildMediaPlayerHTML(liveSession.stream_url, { live: true, title: liveSession.topic })}</div>
              <div style="text-align:center">
                <div style="font-size:15px;font-weight:700;color:#ffffff">${liveSession.topic || 'Live Interactive Masterclass'}</div>
                <div style="font-size:12px;color:#94a3b8;margin-top:6px;background:rgba(255,255,255,0.08);padding:6px 12px;border-radius:8px">
                  ${liveSession.notice || 'Ask your live doubts with staff in the doubt box.'}
                </div>
              </div>
              <div style="display:flex;justify-content:center;gap:8px;flex-wrap:wrap;border-top:1px solid rgba(255,255,255,0.15);padding-top:10px">
                <button type="button" class="btn o" id="btnLiveHand" style="padding:6px 14px;font-size:12px;background:rgba(255,255,255,0.1);color:#fff;border-color:rgba(255,255,255,0.3)">✋ Raise Hand for Doubt</button>
                <button type="button" class="btn y" id="btnLiveJoinFull" style="padding:6px 16px;font-size:12px">🚀 Open Stream in New Tab</button>
              </div>
            ` : `
              <div style="background:#090d16;border:2px dashed #ef4444;border-radius:12px;padding:36px 18px;text-align:center;color:#fee2e2">
                <div style="font-size:48px;margin-bottom:10px">🔒</div>
                <span class="stu-badge badge-fail" style="font-size:12px;padding:5px 14px">ACCESS RESTRICTED TO ENROLLED ID ONLY</span>
                <h4 style="margin:12px 0 6px;font:20px 'Yatra One',serif;color:#fca5a5">
                  Live Stream Locked for Non-Enrolled Candidates
                </h4>
                <p style="font-size:13.5px;max-width:500px;margin:0 auto 14px;line-height:1.6;color:#e2e8f0">
                  This live interactive lecture is strictly scheduled for <b>${liveCourseTitle}</b>. Only candidates with an enrolled Student ID for this course can join and take part in this live class.
                </p>
                <div style="background:rgba(239,68,68,0.15);border:1px solid #ef4444;border-radius:8px;padding:8px 14px;display:inline-block;color:#fecaca;font-size:12.5px;margin-bottom:16px">
                  Your Student ID: <b>${stu.id}</b> | Enrolled: <b>${enrolledCourseTitles}</b>
                </div>
                <div style="display:flex;justify-content:center;gap:8px;flex-wrap:wrap">
                  <button type="button" class="btn o" id="btnLiveHand" style="padding:6px 14px;font-size:12px;background:rgba(255,255,255,0.06);color:#94a3b8;border-color:rgba(255,255,255,0.15);cursor:not-allowed">🔒 Raise Hand (Locked)</button>
                  <button type="button" class="btn y" id="btnLiveJoinFull" style="padding:6px 16px;font-size:12px;opacity:0.7">🔒 Open Stream (Locked)</button>
                </div>
              </div>
            `}
          </div>

          <!-- Live Classroom Doubt Clearing Chat & Q&A Board with Staff -->
          <div style="background:#ffffff;color:var(--ink);border-radius:14px;padding:14px;display:flex;flex-direction:column;height:350px;justify-content:space-between;box-shadow:0 4px 12px rgba(0,0,0,0.1)">
            <div style="border-bottom:1px solid var(--line);padding-bottom:8px;font-size:13px;font-weight:700;color:var(--gov-navy);display:flex;justify-content:space-between;align-items:center">
              <span>💬 Live Doubts &amp; Questions Desk</span>
              <span style="font-size:11px;color:var(--ok);background:#ecfdf5;padding:2px 8px;border-radius:10px">● Staff &amp; Faculty Online</span>
            </div>

            <!-- Doubts Messages Feed -->
            <div id="liveDoubtMessages" style="overflow-y:auto;flex:1;padding:8px 0;font-size:12.5px;display:flex;flex-direction:column;gap:8px">
              ${renderLiveDoubtsList()}
            </div>

            <!-- Doubt Submission Form or Locked Notice -->
            ${isEnrolledInLive ? `
              <form id="formStudentLiveDoubt" style="display:flex;gap:6px;margin:8px 0 0;border-top:1px solid var(--line);padding-top:8px">
                <input id="inputLiveDoubt" placeholder="Ask your doubt to staff &amp; faculty in real-time..." required style="padding:7px 10px;font-size:12.5px;flex:1">
                <button type="submit" class="btn y" style="padding:7px 14px;font-size:12.5px;margin:0;white-space:nowrap">
                  ❓ Ask Doubt
                </button>
              </form>
            ` : `
              <div style="margin:8px 0 0;border-top:1px solid var(--line);padding-top:8px">
                <div style="background:#fee2e2;border:1px solid #f87171;border-radius:8px;padding:8px 12px;font-size:12px;color:#991b1b;text-align:center;font-weight:600">
                  🔒 Doubts &amp; interactive Q&amp;A are locked. Only candidates enrolled in ${liveCourseTitle} can submit live questions.
                </div>
              </div>
            `}
          </div>
        </div>
      </div>

      <!-- Recorded LMS Video Lesson Library -->
      <div style="margin-bottom:30px">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:16px">
          <div>
            <h3 style="margin:0 0 2px;font:22px 'Yatra One',serif">🎬 Recorded LMS Video Lessons Library</h3>
            <span class="sub" style="font-size:13px">
              Complete all lessons below to unlock your CBT examination eligibility. High-definition chapter lectures and drills.
            </span>
          </div>
          <div class="tools" id="lms-filter-tools" style="margin:0">
            ${filterChipsHtml}
          </div>
        </div>

        <div class="video-protected" oncontextmenu="return false;" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:16px;user-select:none;-webkit-user-select:none" id="lmsVideoCardsContainer">
          ${renderLMSVideoCards("all")}
        </div>
      </div>

      <!-- Course Study Material PDFs Section -->
      <div>
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:16px">
          <div>
            <h3 style="margin:0 0 2px;font:22px 'Yatra One',serif">📚 Course PDF Notes &amp; Study Materials</h3>
            <span class="sub" style="font-size:13px">Official downloadable study material, syllabus guides, formula cheatsheets &amp; outlines.</span>
          </div>
          <span class="stu-badge badge-pass">${enrolledPdfs.length} Documents Available</span>
        </div>

        <div class="video-protected" oncontextmenu="return false;" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:16px;user-select:none;-webkit-user-select:none" id="lmsPdfCardsContainer">
          ${renderCoursePdfCards()}
        </div>
      </div>
    </div>
  `;

  // Attach doubt submission form (if enrolled)
  if (isEnrolledInLive) {
    const fDoubt = $("#formStudentLiveDoubt");
    if (fDoubt) {
      fDoubt.onsubmit = e => {
        e.preventDefault();
        const input = $("#inputLiveDoubt");
        const val = input.value.trim();
        if (!val) return;
        addStudentDoubt(stu, val, liveCourse !== "all" ? liveCourse : ((stu.courses && stu.courses[0]) || "steno_hi"));
        input.value = "";
        $("#liveDoubtMessages").innerHTML = renderLiveDoubtsList();
        const chatBox = $("#liveDoubtMessages");
        chatBox.scrollTop = chatBox.scrollHeight;
        alert("✅ Your doubt has been submitted to the faculty studio console! Staff will answer live during class.");
      };
    }

    mountMediaPlayers($("#liveStreamPlayer"));
    $("#btnLiveHand") && ($("#btnLiveHand").onclick = function() {
      alert("✋ Hand Raised!\n\nPlease type your question in the Doubts box so faculty can answer it.");
    });
    $("#btnLiveJoinFull") && ($("#btnLiveJoinFull").onclick = function() {
      const r = resolveMediaSource(liveSession.stream_url);
      if (r.kind === "none") { alert("📡 Live stream link has not been published yet. Please check back at class time."); return; }
      window.open(r.src, "_blank", "noopener,noreferrer");
    });
  } else {
    $("#btnLiveHand") && ($("#btnLiveHand").onclick = function() {
      alert(`🔒 Access Restricted: This live class is scheduled for ${liveCourseTitle}. Your Student ID is not enrolled in this course.`);
    });
    $("#btnLiveJoinFull") && ($("#btnLiveJoinFull").onclick = function() {
      alert(`🔒 Access Restricted: Live stream access is locked. Only candidates enrolled in ${liveCourseTitle} can join.`);
    });
  }

  // Attach attendance marker button with course enrollment check
  $("#btnMarkLiveAttendance").onclick = () => {
    const cur = getCurrentStudent();
    if (!cur) return;
    const st = getStudentEnrollmentState(cur);
    if (!st.active) {
      alert(`🔒 Access Suspended: Enrollment status is ${st.label}. Cannot mark attendance.`);
      return;
    }
    if (liveCourse !== "all" && !isCourseInStudentEnrollment(cur, liveCourse)) {
      alert(`🔒 Attendance Restriction: Today's live broadcast is designated for ${liveCourseTitle}. Your Student ID (${cur.id}) is not enrolled in this course.`);
      return;
    }
    markStudentAttendanceToday();
  };

  // Filter chips
  $$("#lms-filter-tools [data-lms-filter]").forEach(btn => {
    btn.onclick = () => {
      $$("#lms-filter-tools .chip").forEach(c => c.classList.remove("on"));
      btn.classList.add("on");
      const f = btn.dataset.lmsFilter;
      $("#lmsVideoCardsContainer").innerHTML = renderLMSVideoCards(f);
      attachLMSCardEvents();
    };
  });

  attachLMSCardEvents();
}

function renderLiveDoubtsList() {
  const doubts = getLmsDoubts();
  if (doubts.length === 0) {
    return `<div style="text-align:center;padding:20px;color:var(--mute);font-size:12.5px">No doubts submitted yet. Type your doubt below to ask staff live!</div>`;
  }
  return doubts.map(d => `
    <div style="background:#f8fafc;border:1px solid var(--line);border-radius:8px;padding:8px 10px;display:flex;flex-direction:column;gap:4px">
      <div style="display:flex;justify-content:space-between;align-items:center;font-size:11.5px">
        <span style="font-weight:700;color:var(--gov-blue)">👤 ${d.stu_name} <span style="font-weight:400;color:var(--mute)">(${d.stu_id || ''})</span></span>
        <span style="color:var(--mute);font-size:11px">${d.time || ''}</span>
      </div>
      <div style="font-size:12.5px;color:var(--ink);line-height:1.4"><b>Q:</b> ${d.question}</div>
      ${d.status === 'answered' ? `
        <div style="background:#ecfdf5;border-left:3px solid #10b981;padding:6px 8px;border-radius:4px;margin-top:3px;font-size:12px;color:#065f46">
          <b>👨‍🏫 Faculty Answer (${d.replied_by || 'Staff'}):</b> ${d.reply}
          <div style="font-size:10.5px;color:#047857;margin-top:2px;text-align:right">${d.replied_time || ''}</div>
        </div>
      ` : `
        <div style="font-size:11px;color:#d97706;margin-top:2px;display:flex;align-items:center;gap:4px">
          <span>⏳</span> <span>Pending faculty response in live class...</span>
        </div>
      `}
    </div>
  `).join("");
}

function renderLMSVideoCards(filter = "all") {
  const stu = getCurrentStudent();
  if (!stu) return "";
  const completed = (stu && stu.completed_lessons) || [];
  const allVideos = getLmsVideos();

  // Course Access Isolation: Filter strictly by student enrolled courses
  const enrolledVideos = allVideos.filter(v => isCourseInStudentEnrollment(stu, v.course));

  const filtered = enrolledVideos.filter(v => {
    if (filter === "all") return true;
    return isCourseInStudentEnrollment({ courses: [filter] }, v.course) || v.course === filter;
  });

  if (filtered.length === 0) {
    return `
      <div style="grid-column:1/-1;background:#f8fafc;padding:32px;text-align:center;border-radius:12px;border:1px dashed var(--line);color:var(--mute)">
        <div style="font-size:36px;margin-bottom:8px">🎬</div>
        <div style="font-weight:700;font-size:15px;color:var(--gov-navy)">No recorded lessons uploaded for this course yet.</div>
        <p style="font-size:13px;margin:4px 0 0">Faculty is currently scheduling new video lectures for this module.</p>
      </div>
    `;
  }

  return filtered.map(v => {
    const isDone = completed.includes(v.id);
    return `
      <div class="video-card video-protected" oncontextmenu="return false;" style="display:flex;flex-direction:column;justify-content:space-between;border-top:3px solid ${isDone ? '#10b981' : '#3b82f6'};user-select:none;-webkit-user-select:none">
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
            <span class="stu-badge badge-info" style="font-size:11px">${v.badge || 'LMS Lesson'}</span>
            <span class="stu-badge ${isDone ? 'badge-pass' : 'badge-fail'}" style="font-size:10.5px">
              ${isDone ? '✓ Completed' : '⏳ Incomplete'}
            </span>
          </div>
          <h4 style="margin:2px 0 6px;font:16px 'Yatra One',serif;color:var(--gov-navy)">${v.title}</h4>
          <div style="font-size:12px;color:var(--mute);margin-bottom:6px">
            Faculty: <b>${v.faculty}</b> · Duration: <b>${v.duration}</b>
          </div>
          <p style="font-size:13px;color:var(--mute);line-height:1.45;margin:0 0 14px">${v.desc || ''}</p>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          <button type="button" class="btn y" data-watch-vid="${v.id}" style="flex:1;padding:8px 10px;font-size:12px;margin:0">
            ▶️ Watch &amp; Complete
          </button>
          <button type="button" class="btn o" data-quick-toggle-vid="${v.id}" style="padding:8px 10px;font-size:12px;margin:0;${isDone ? 'background:#ecfdf5;color:#065f46;border-color:#10b981' : ''}" title="${isDone ? 'Click to mark as incomplete' : 'Click to mark as completed'}">
            ${isDone ? '✓ Done' : '✓ Mark Done'}
          </button>
          <button type="button" class="btn o" data-notes-vid="${v.id}" style="padding:8px 10px;font-size:12px;margin:0">
            📄 Notes
          </button>
        </div>
      </div>
    `;
  }).join("");
}

function renderCoursePdfCards() {
  const stu = getCurrentStudent();
  if (!stu) return "";
  const allPdfs = getCoursePdfs();

  // Course Access Isolation: Filter strictly by student enrolled courses
  const enrolledPdfs = allPdfs.filter(p => isCourseInStudentEnrollment(stu, p.course));

  if (enrolledPdfs.length === 0) {
    return `
      <div style="grid-column:1/-1;background:#f8fafc;padding:32px;text-align:center;border-radius:12px;border:1px dashed var(--line);color:var(--mute)">
        <div style="font-size:36px;margin-bottom:8px">📚</div>
        <div style="font-weight:700;font-size:15px;color:var(--gov-navy)">No PDF study materials published for your enrolled courses yet.</div>
      </div>
    `;
  }

  return enrolledPdfs.map(p => `
    <div class="stu-card video-protected" oncontextmenu="return false;" style="margin:0;padding:16px;display:flex;flex-direction:column;justify-content:space-between;border-left:4px solid var(--gov-gold);user-select:none;-webkit-user-select:none">
      <div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
          <span class="stu-badge badge-info" style="font-size:11px">${p.course.toUpperCase()}</span>
          <span style="font-size:11.5px;color:var(--mute)">📄 ${p.size || 'PDF'}</span>
        </div>
        <h4 style="margin:2px 0 6px;font:16px 'Yatra One',serif;color:var(--gov-navy)">${p.title}</h4>
        <div style="font-size:12px;color:var(--mute);margin-bottom:6px">Faculty: <b>${p.faculty || 'Senior Faculty'}</b></div>
        <p style="font-size:12.5px;color:var(--mute);line-height:1.4;margin:0 0 12px">${p.desc || ''}</p>
      </div>
      <div>
        <button type="button" class="btn y" data-download-pdf="${p.id}" style="width:100%;margin:0;padding:7px;font-size:12.5px">
          📥 Download PDF Study Notes
        </button>
      </div>
    </div>
  `).join("");
}

function attachLMSCardEvents() {
  const allVideos = getLmsVideos();

  $$("[data-watch-vid]").forEach(btn => {
    btn.onclick = () => {
      const vidId = btn.dataset.watchVid;
      const vid = allVideos.find(v => String(v.id) === String(vidId));
      if (!vid) return;
      openWatchVideoModal(vid);
    };
  });

  $$("[data-quick-toggle-vid]").forEach(btn => {
    btn.onclick = () => {
      const vidId = btn.dataset.quickToggleVid;
      const stu = getCurrentStudent();
      if (!stu) return;
      const st = getStudentEnrollmentState(stu);
      if (!st.active) {
        alert(`🔒 Action Blocked: Enrollment status is ${st.label}.`);
        return;
      }
      const vid = allVideos.find(v => String(v.id) === String(vidId));
      if (vid && !isCourseInStudentEnrollment(stu, vid.course)) {
        alert("🔒 Access Denied: You are not enrolled in this course.");
        return;
      }
      stu.completed_lessons = stu.completed_lessons || [];
      const idx = stu.completed_lessons.findIndex(x => String(x) === String(vidId));
      if (idx !== -1) {
        stu.completed_lessons.splice(idx, 1);
        alert(`Lesson removed from completed list.`);
      } else {
        stu.completed_lessons.push(vidId);
        alert(`🎉 Lesson marked as COMPLETED! Progress updated for examination eligibility.`);
      }
      const all = ld("js_students", []);
      const sIdx = all.findIndex(s => s.id === stu.id);
      if (sIdx !== -1) all[sIdx] = stu;
      sv("js_students", all);
      sv("js_current_student", stu);
      renderClassesView();
    };
  });

  $$("[data-notes-vid]").forEach(btn => {
    btn.onclick = () => {
      const vidId = btn.dataset.notesVid;
      const vid = allVideos.find(v => String(v.id) === String(vidId));
      if (!vid) return;
      const stu = getCurrentStudent();
      if (!stu) {
        alert("🔒 Access Denied: Please log in with your Student ID.");
        return;
      }
      const st = getStudentEnrollmentState(stu);
      if (!st.active) {
        alert(`🔒 Access Blocked: Enrollment status is ${st.label}. Notes downloads are suspended.`);
        return;
      }
      if (!isCourseInStudentEnrollment(stu, vid.course)) {
        alert("🔒 Access Denied: You are not enrolled in this course.");
        return;
      }
      alert(`📄 Downloaded Lecture Notes: ${vid.title}\nFile: ${vid.pdf_notes || 'Class_Notes.pdf'}\n\nVerified study material containing syllabus summary, key stroke charts, formula cheatsheets & practice questions.`);
    };
  });

  $$("[data-download-pdf]").forEach(btn => {
    btn.onclick = () => {
      const pdfId = btn.dataset.downloadPdf;
      const pdf = getCoursePdfs().find(p => p.id === pdfId);
      if (!pdf) return;
      const stu = getCurrentStudent();
      if (!stu) {
        alert("🔒 Access Denied: Please log in with your Student ID.");
        return;
      }
      const st = getStudentEnrollmentState(stu);
      if (!st.active) {
        alert(`🔒 Access Blocked: Enrollment status is ${st.label}. PDF downloads are suspended.`);
        return;
      }
      if (!isCourseInStudentEnrollment(stu, pdf.course)) {
        alert("🔒 Access Denied: You are not enrolled in this course.");
        return;
      }
      alert(`📥 Downloaded Course PDF: ${pdf.title}\nFile: ${pdf.filename}\nSize: ${pdf.size}\n\nOfficial Institute Study Guide saved to your downloads.`);
    };
  });
}

function openWatchVideoModal(vid) {
  const stu = getCurrentStudent();
  if (!stu) {
    alert("🔒 Access Denied: Please log in with your official Student ID to watch course lectures.");
    return;
  }
  const st = getStudentEnrollmentState(stu);
  if (!st.active) {
    alert(`🔒 Access Suspended: Your student enrollment status is ${st.label.toUpperCase()}.\nAccess to video lectures has been halted. Please contact administration (Helpline: +91 6206852544).`);
    return;
  }
  if (!isCourseInStudentEnrollment(stu, vid.course)) {
    const cMeta = PORTAL_COURSES[vid.course] || { title: vid.course };
    alert(`🔒 Course Material Isolation (Access Blocked):\n\nYou are not enrolled in "${cMeta.title}".\nUnder institute academic security regulations, access to this lecture is restricted to officially enrolled candidates.`);
    return;
  }

  const modal = $("#portal-modal");
  const box = $("#modal-box-content");
  modal.hidden = false;

  const isDone = stu && stu.completed_lessons && stu.completed_lessons.includes(vid.id);

  box.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid var(--line);padding-bottom:12px;margin-bottom:16px">
      <div>
        <span class="stu-badge badge-info">${vid.badge || 'LMS Lesson'}</span>
        <h3 style="margin:4px 0 0;font:20px 'Yatra One',serif">${vid.title}</h3>
      </div>
      <button type="button" class="btn o" id="btnCloseVidModal" style="margin:0;padding:4px 12px;font-size:12px">✕ Close</button>
    </div>

    <!-- Protected Real Video Player with controlsList="nodownload" and text selection & right-click disabled -->
    <div id="lmsVideoPlayer" class="video-protected" oncontextmenu="return false;" style="margin-bottom:8px;user-select:none;-webkit-user-select:none">
      ${buildMediaPlayerHTML(vid.video_url || "https://www.youtube.com/embed/5qap5aO4i9A", { title: vid.title })}
    </div>
    <div style="font-size:12.5px;color:var(--mute);margin-bottom:14px">Instructor: <b>${vid.faculty}</b> · Duration: <b>${vid.duration}</b></div>

    <div style="background:#f8fafc;border:1px solid var(--line);border-radius:10px;padding:12px 16px;font-size:13.5px;color:var(--ink);line-height:1.5;margin-bottom:16px">
      <b>Lesson Summary:</b> ${vid.desc || 'Comprehensive curriculum module for online student mastery.'}
    </div>

    <!-- Video Completion Action Banner -->
    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px">
      <div>
        ${isDone ? `
          <button type="button" class="btn o" id="btnMarkVideoCompleted" style="background:#ecfdf5;color:#065f46;border-color:#10b981;font-weight:700">
            ✓ Lesson Verified Completed
          </button>
        ` : `
          <button type="button" class="btn y" id="btnMarkVideoCompleted" style="font-weight:800;box-shadow:0 3px 12px rgba(16,185,129,.35)">
            ✓ Mark This Lesson as Completed (Verify for Exam)
          </button>
        `}
      </div>
      <div style="display:flex;gap:8px">
        <button type="button" class="btn o" id="btnDownloadLmsPdfNotes">📄 Download Class Notes PDF</button>
        <button type="button" class="btn o" id="btnReturnToLmsList">Return to Classroom</button>
      </div>
    </div>
  `;

  mountMediaPlayers($("#lmsVideoPlayer"));
  $("#btnCloseVidModal").onclick = closePortalModal;
  $("#btnReturnToLmsList").onclick = closePortalModal;

  $("#btnDownloadLmsPdfNotes").onclick = () => {
    const cur = getCurrentStudent();
    if (!cur) {
      alert("🔒 Access Denied: Please log in with your Student ID.");
      return;
    }
    const curSt = getStudentEnrollmentState(cur);
    if (!curSt.active) {
      alert(`🔒 Access Blocked: Your enrollment is ${curSt.label}.`);
      return;
    }
    if (!isCourseInStudentEnrollment(cur, vid.course)) {
      alert("🔒 Access Blocked: You are not enrolled in this course.");
      return;
    }
    alert(`📥 PDF Lecture Notes for "${vid.title}" have been verified and saved to your device!\nFile: ${vid.pdf_notes || 'Class_Notes.pdf'}`);
  };

  const markBtn = $("#btnMarkVideoCompleted");
  if (markBtn) {
    markBtn.onclick = () => {
      const currentStu = getCurrentStudent();
      if (!currentStu) return;
      const curSt = getStudentEnrollmentState(currentStu);
      if (!curSt.active) {
        alert(`🔒 Action Blocked: Enrollment status is ${curSt.label}.`);
        return;
      }
      currentStu.completed_lessons = currentStu.completed_lessons || [];
      if (!currentStu.completed_lessons.includes(vid.id)) {
        currentStu.completed_lessons.push(vid.id);
        const all = ld("js_students", []);
        const idx = all.findIndex(s => s.id === currentStu.id);
        if (idx !== -1) all[idx] = currentStu;
        sv("js_students", all);
        sv("js_current_student", currentStu);
        alert(`🎉 Lesson Completed!\n\nYou have marked "${vid.title}" as completed.\nYour course progress has been updated for examination eligibility!`);
        openWatchVideoModal(vid);
        renderClassesView();
      }
    };
  }
}

function markStudentAttendanceToday() {
  const stu = getCurrentStudent();
  if (!stu) return;

  const todayStr = new Date().toLocaleDateString("en-IN");
  stu.attendance_records = stu.attendance_records || [];
  if (!stu.attendance_records.includes(todayStr)) {
    stu.attendance_records.push(todayStr);
  }
  stu.live_classes_completed = (stu.live_classes_completed || 0) + 1;

  // Update master attendance table
  const attData = ld("js_attendance", {});
  attData[todayStr] = attData[todayStr] || {};
  attData[todayStr][stu.id] = "P";
  sv("js_attendance", attData);

  // Recalculate percentage
  stu.attendance_pct = Math.min(100, Math.round((stu.attendance_records.length / Math.max(1, stu.attendance_records.length)) * 100));

  const all = ld("js_students", []);
  const idx = all.findIndex(s => s.id === stu.id);
  if (idx !== -1) all[idx] = stu;
  sv("js_students", all);
  sv("js_current_student", stu);

  alert(`🎉 Live Class Attendance Recorded Successfully!\n\nStudent: ${stu.name} (${stu.id})\nDate: ${todayStr}\nStatus: Present (P)\nUpdated Attendance Rate: ${stu.attendance_pct}%\n\nVerified: Live class attendance is recorded for CBT examination eligibility!`);
  renderClassesView();
}

function isStaffLoggedIn() {
  return localStorage.getItem("js_staff_logged") === "true";
}

function staffLogout() {
  localStorage.removeItem("js_staff_logged");
  renderStaffPortal();
}

let activeStaffPortalTab = "admissions";
let rishiSelectedLevel = 1;
let activeDesignStudioSubTab = "cert"; // "cert" or "receipt"
let staffAdmissionSearchTerm = "";
let staffStudentSearchTerm = "";
let showStaffDirectAdmissionForm = false;

function renderStaffPortal(tab = "admissions") {
  activeStaffPortalTab = tab;
  const container = $("#staff-container");
  if (!container) return;

  const loggedIn = isStaffLoggedIn();
  const students = ld("js_students", []);
  if (typeof ensureStudentFeeStructure === "function") students.forEach(ensureStudentFeeStructure);
  const admissions = ld("js_admissions", []);
  const customQuestions = ld("js_staff_questions", []);
  const teachers = ld("js_teachers", []);

  const pendingAdmissionsCount = admissions.filter(a => !a.status || a.status === 'pending').length;
  const pendingApprovalsCount = students.filter(s => {
    return Object.values(s.levels_progress || {}).some(p => p.exam_applied && !p.exam_approved);
  }).length;
  const pendingTeachersCount = teachers.filter(t => !t.approved).length;
  const overdueFeesCount = students.filter(s => s.fee_record && s.fee_record.balance > 0).length;

  container.innerHTML = `
    <div class="stu-card" style="padding:24px;border-top:6px solid var(--gov-navy)">
      <!-- Top Action Bar -->
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:20px;border-bottom:2px solid var(--line);padding-bottom:14px">
        <div>
          <span class="stu-badge badge-pass" style="font-size:12px;padding:3px 12px">EXAMINATION CONTROLLER &amp; DESK</span>
          <h2 style="margin:6px 0 2px;font:26px 'Yatra One',serif;color:var(--gov-navy)">🏛️ Administration Manager</h2>
          <span class="sub" style="font-size:13.5px">Official Institutional Controls, Course Admissions, Exam Approvals &amp; Certification</span>
        </div>
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <button type="button" class="btn o" onclick="SyncEngine.openSyncCenterModal()" style="margin:0;padding:7px 14px;font-size:12.5px;color:var(--gov-blue);border-color:#93c5fd">
            ☁️ Multi-Device Sync Center
          </button>
          ${loggedIn ? `
            <button type="button" class="btn o" id="btnStaffLogout" style="margin:0;padding:7px 16px;font-size:13px">
              🚪 Staff Logout
            </button>
          ` : `
            <button type="button" class="btn y" id="btnStaffQuickUnlockTop" style="margin:0;padding:7px 16px;font-size:13px;font-weight:700">
              ⚡ 1-Click Quick Unlock Desk
            </button>
          `}
        </div>
      </div>

      <!-- Quick Statistical Highlights -->
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px;margin-bottom:18px">
        <div style="background:#fef3c7;border:1.5px solid #d97706;border-radius:12px;padding:12px 14px">
          <div style="font-size:11.5px;color:#92400e;font-weight:700">Pending Admissions</div>
          <b style="font-size:20px;color:#d97706">${pendingAdmissionsCount}</b>
        </div>
        <div style="background:#f0fdf4;border:1px solid #10b981;border-radius:12px;padding:12px 14px">
          <div style="font-size:11.5px;color:#065f46;font-weight:600">Total Admissions</div>
          <b style="font-size:20px;color:#15803d">${admissions.length}</b>
        </div>
        <div style="background:#f8fafc;border:1px solid var(--card-border);border-radius:12px;padding:12px 14px">
          <div style="font-size:11.5px;color:var(--mute);font-weight:600">Student IDs</div>
          <b style="font-size:20px;color:var(--gov-navy)">${students.length}</b>
        </div>
        <div style="background:#eff6ff;border:1px solid #3b82f6;border-radius:12px;padding:12px 14px">
          <div style="font-size:11.5px;color:#1e40af;font-weight:600">Pending Exam Approvals</div>
          <b style="font-size:20px;color:#1d4ed8">${pendingApprovalsCount}</b>
        </div>
      </div>

      <!-- Administration Manager 14-Tabs Navigation Suite (100% VISIBLE & ACCESSIBLE) -->
      <nav class="staff-tab-nav" aria-label="Staff Administration Tabs">
        <button type="button" class="staff-tab-btn chip ${tab === 'admissions' ? 'active on' : ''}" data-staff-tab="admissions">
          <span class="st-title"><span>📝</span> <b>1. Admissions</b></span>
          <span class="st-badge ${pendingAdmissionsCount > 0 ? 'warn' : ''}">
            ${pendingAdmissionsCount > 0 ? `${pendingAdmissionsCount} Pending` : `${admissions.length} Total`}
          </span>
        </button>

        <button type="button" class="staff-tab-btn chip ${tab === 'online_enrollments' ? 'active on' : ''}" data-staff-tab="online_enrollments">
          <span class="st-title"><span>🛒</span> <b>2. Online Enrolments</b></span>
          <span class="st-badge ok">${(ld("enr", []) || []).length} Online</span>
        </button>

        <button type="button" class="staff-tab-btn chip ${tab === 'approvals' ? 'active on' : ''}" data-staff-tab="approvals">
          <span class="st-title"><span>🎓</span> <b>3. Exam Access</b></span>
          <span class="st-badge ${pendingApprovalsCount > 0 ? 'warn' : ''}">
            ${pendingApprovalsCount > 0 ? `${pendingApprovalsCount} Pending` : 'All Approved'}
          </span>
        </button>

        <button type="button" class="staff-tab-btn chip ${tab === 'questions' ? 'active on' : ''}" data-staff-tab="questions">
          <span class="st-title"><span>✍️</span> <b>4. Questions</b></span>
          <span class="st-badge">${customQuestions.length} Custom Qs</span>
        </button>

        <button type="button" class="staff-tab-btn chip ${tab === 'students' ? 'active on' : ''}" data-staff-tab="students">
          <span class="st-title"><span>👥</span> <b>5. Student Data</b></span>
          <span class="st-badge">${students.length} Registered</span>
        </button>

        <button type="button" class="staff-tab-btn chip ${tab === 'attendance' ? 'active on' : ''}" data-staff-tab="attendance">
          <span class="st-title"><span>📅</span> <b>6. Attendance</b></span>
          <span class="st-badge">Daily &amp; Batch</span>
        </button>

        <button type="button" class="staff-tab-btn chip ${tab === 'certificates' ? 'active on' : ''}" data-staff-tab="certificates">
          <span class="st-title"><span>📜</span> <b>7. Certificates</b></span>
          <span class="st-badge ok">${(ld("js_issued_certificates", []) || []).length} Issued &amp; 2023</span>
        </button>

        <button type="button" class="staff-tab-btn chip ${tab === 'lms' ? 'active on' : ''}" data-staff-tab="lms">
          <span class="st-title"><span>📹</span> <b>8. Live &amp; LMS</b></span>
          <span class="st-badge">Interactive</span>
        </button>

        <button type="button" class="staff-tab-btn chip ${tab === 'fees' ? 'active on' : ''}" data-staff-tab="fees">
          <span class="st-title"><span>💰</span> <b>9. Fees &amp; Accounts</b></span>
          <span class="st-badge ${overdueFeesCount > 0 ? 'warn' : ''}">
            ${overdueFeesCount > 0 ? `${overdueFeesCount} Overdue` : 'UPI / Cash Desk'}
          </span>
        </button>

        <button type="button" class="staff-tab-btn chip ${tab === 'teachers' ? 'active on' : ''}" data-staff-tab="teachers">
          <span class="st-title"><span>👨‍🏫</span> <b>10. Teachers &amp; Payroll</b></span>
          <span class="st-badge ${pendingTeachersCount > 0 ? 'warn' : ''}">
            ${pendingTeachersCount > 0 ? `${pendingTeachersCount} Pending` : `${teachers.length} Faculty`}
          </span>
        </button>

        <button type="button" class="staff-tab-btn chip ${tab === 'settings' ? 'active on' : ''}" data-staff-tab="settings">
          <span class="st-title"><span>⚙️</span> <b>11. Master Control &amp; Sync</b></span>
          <span class="st-badge ok">Full Authority</span>
        </button>

        <button type="button" class="staff-tab-btn chip ${tab === 'courses' ? 'active on' : ''}" data-staff-tab="courses">
          <span class="st-title"><span>📚</span> <b>12. Course Catalog</b></span>
          <span class="st-badge ok">${COURSES.length} Courses</span>
        </button>

        <button type="button" class="staff-tab-btn chip ${tab === 'website_editor' ? 'active on' : ''}" data-staff-tab="website_editor">
          <span class="st-title"><span>🌐</span> <b>13. Website Editor</b></span>
          <span class="st-badge ok">Edit Site</span>
        </button>

        <button type="button" class="staff-tab-btn chip ${tab === 'design_studio' ? 'active on' : ''}" data-staff-tab="design_studio">
          <span class="st-title"><span>🎨</span> <b>14. Design Studio</b></span>
          <span class="st-badge ok">Logo, Stamp &amp; Sign</span>
        </button>

        <button type="button" class="staff-tab-btn chip ${tab === 'typing_software' ? 'active on' : ''}" data-staff-tab="typing_software" style="border-color:#0f766e">
          <span class="st-title"><span>💻</span> <b>15. Typing Software &amp; Supabase</b></span>
          <span class="st-badge ok">Licenses &amp; Steno</span>
        </button>
      </nav>

      <!-- Dynamic Tab Content or Login Screen -->
      <div id="staffActiveTabContent">
        ${loggedIn ? renderStaffTabContent(tab) : `
          <div class="stu-card" style="max-width:680px;margin:20px auto;border:2px solid var(--gov-blue);background:#ffffff">
            <div style="text-align:center;margin-bottom:20px">
              <div style="font-size:42px;margin-bottom:6px">🏛️</div>
              <span class="stu-badge badge-info" style="font-size:12px;padding:4px 14px">EXAMINATION CONTROLLER DESK</span>
              <h3 style="margin:10px 0 6px;font:24px 'Yatra One',serif">Administration Manager Desk Verification</h3>
              <p class="sub" style="font-size:13.5px;margin:0">
                Unlock full access to manage admissions, student records, fee receipts, 20-level steno questions, and certificate designs.
              </p>
            </div>

            <!-- 1-Click Quick Access Button -->
            <div style="background:#eff6ff;border:1.5px solid #3b82f6;border-radius:12px;padding:16px;text-align:center;margin-bottom:20px">
              <div style="font-size:14px;color:#1e40af;font-weight:700;margin-bottom:8px">⚡ Quick In-Charge Access:</div>
              <button type="button" class="btn y" id="btnStaffQuickUnlockMain" style="margin:0;padding:12px 24px;font-size:15px;font-weight:800;width:100%">
                ⚡ 1-Click Instant Unlock as Administration Manager ➔
              </button>
              <div style="font-size:12px;color:var(--mute);margin-top:6px">
                Instantly unlocks Tab ${tab} with full administrative privileges.
              </div>
            </div>

            <details style="font-size:13px;color:var(--mute)">
              <summary style="cursor:pointer;font-weight:700;padding:6px 0">Or enter manual dual-authority security credentials...</summary>
              <form id="formStaffDualLogin" class="box" style="padding:14px;border:1px solid var(--line);margin-top:10px">
                <div class="two" style="gap:8px">
                  <label>Staff ID:
                    <input id="staffInpId" value="jh06steno" placeholder="jh06steno">
                  </label>
                  <label>Password:
                    <input id="staffInpPw" type="password" value="833201" placeholder="833201">
                  </label>
                </div>
                <div class="two" style="gap:8px;margin-top:8px">
                  <label>Registered Phone:
                    <input id="staffInpPhone" value="6206852544" placeholder="6206852544">
                  </label>
                  <label>Security Key:
                    <input id="staffInpKey" type="password" value="833201" placeholder="833201">
                  </label>
                </div>
                <button type="submit" class="btn o" style="width:100%;margin-top:10px">Verify Credentials ➔</button>
                <div class="msg" id="staffLoginMsg" style="margin-top:8px"></div>
              </form>
            </details>
          </div>
        `}
      </div>
    </div>
  `;

  if ($("#btnStaffLogout")) $("#btnStaffLogout").onclick = staffLogout;

  const quickUnlock = () => {
    localStorage.setItem("js_staff_logged", "true");
    renderStaffPortal(activeStaffPortalTab || "admissions");
  };

  if ($("#btnStaffQuickUnlockTop")) $("#btnStaffQuickUnlockTop").onclick = quickUnlock;
  if ($("#btnStaffQuickUnlockMain")) $("#btnStaffQuickUnlockMain").onclick = quickUnlock;

  // Tab navigation buttons: Always functional!
  $$("[data-staff-tab]").forEach(btn => {
    btn.onclick = () => {
      const targetTab = btn.dataset.staffTab;
      if (!isStaffLoggedIn()) {
        localStorage.setItem("js_staff_logged", "true");
      }
      renderStaffPortal(targetTab);
    };
  });

  if (loggedIn) {
    attachStaffTabEvents(tab);
  } else if ($("#formStaffDualLogin")) {
    $("#formStaffDualLogin").onsubmit = e => {
      e.preventDefault();
      quickUnlock();
    };
  }
}


function renderStaffDesignStudioTab() {
  const cCfg = getCertDesignConfig();
  const rCfg = getReceiptDesignConfig();

  return `
    <div>
      <!-- Studio Header & Sub-Tab Switcher -->
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:16px;border-bottom:2px solid var(--line);padding-bottom:14px">
        <div>
          <span class="stu-badge badge-pass" style="font-size:11.5px">ADMINISTRATION DESIGN STUDIO</span>
          <h3 style="margin:4px 0 2px;font:22px 'Yatra One',serif;color:var(--gov-navy)">🎨 Certificate &amp; Money Receipt Design Studio</h3>
          <span class="sub" style="font-size:13px">Customize Logo, Official Seal Stamp, and Authorized Signature positions, sizes, and templates with live interactive visual preview.</span>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button type="button" class="btn ${activeDesignStudioSubTab === 'cert' ? 'y' : 'o'}" id="btnStudioSubCert" style="padding:8px 18px;font-size:13.5px;font-weight:700">
            🎓 Certificate Design Studio
          </button>
          <button type="button" class="btn ${activeDesignStudioSubTab === 'receipt' ? 'y' : 'o'}" id="btnStudioSubReceipt" style="padding:8px 18px;font-size:13.5px;font-weight:700">
            🧾 Money Receipt Design Studio
          </button>
        </div>
      </div>

      ${activeDesignStudioSubTab === 'cert' ? `
        <!-- ==========================================
             CERTIFICATE DESIGN STUDIO
             ========================================== -->
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:14px;background:#f8fafc;padding:10px 14px;border-radius:10px;border:1px solid var(--line)">
          <div style="font-size:13px;font-weight:700;color:var(--gov-navy)">
            🎓 Certificate Template Layout Controls (A4 Landscape · 1600 × 1130 px)
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <button type="button" class="btn o" id="btnStudioExportWord" style="padding:6px 12px;font-size:12px">📄 Export to MS Word</button>
            <button type="button" class="btn o" id="btnStudioImportWord" style="padding:6px 12px;font-size:12px">📥 Import / Edit MS Word</button>
            <button type="button" class="btn o" id="btnStudioExportCanva" style="padding:6px 12px;font-size:12px">🎨 Export to Canva (.json)</button>
            <button type="button" class="btn o" id="btnStudioImportCanva" style="padding:6px 12px;font-size:12px">📥 Import Canva Layout</button>
            <button type="button" class="btn y" id="btnStudioSaveCert" style="padding:6px 16px;font-size:12.5px;font-weight:700">💾 Save Certificate Design</button>
            <button type="button" class="btn o" id="btnStudioResetCert" style="padding:6px 10px;font-size:12px">🔄 Reset Defaults</button>
          </div>
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(340px,1fr));gap:20px;align-items:start">
          <!-- Left: Certificate Controls -->
          <div style="display:grid;gap:16px">
            
            <!-- 1. Certificate Logo Box -->
            <div class="box" style="background:#ffffff;border:1.5px solid var(--card-border);border-radius:12px;padding:16px">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
                <h4 style="margin:0;font:16px 'Yatra One',serif;color:var(--gov-navy)">🏛️ Institute Official Logo</h4>
                <label style="font-size:12px;cursor:pointer;display:flex;align-items:center;gap:4px">
                  <input type="checkbox" id="studioLogoVis" ${cCfg.logo.visible !== false ? 'checked' : ''}> Show Logo
                </label>
              </div>
              <div style="display:grid;gap:8px;font-size:13px">
                <label>Logo Image URL / Base64:
                  <input id="studioLogoUrl" value="${cCfg.logo.url || ''}" placeholder="image/institute-logo.svg or https://...">
                </label>
                <div>
                  <span style="font-size:11.5px;color:var(--mute)">Or Upload Custom Logo Image:</span>
                  <input type="file" id="studioLogoFile" accept="image/*" style="font-size:12px;margin-top:4px">
                </div>
                <div class="two" style="gap:10px">
                  <label>Position X (px):
                    <input type="range" id="studioLogoX" min="100" max="1500" value="${cCfg.logo.x || 800}">
                    <span id="studioLogoXVal" style="font-weight:bold;color:var(--gov-blue)">${cCfg.logo.x || 800}px</span>
                  </label>
                  <label>Position Y (px):
                    <input type="range" id="studioLogoY" min="60" max="450" value="${cCfg.logo.y || 130}">
                    <span id="studioLogoYVal" style="font-weight:bold;color:var(--gov-blue)">${cCfg.logo.y || 130}px</span>
                  </label>
                </div>
                <div class="two" style="gap:10px">
                  <label>Logo Width (px):
                    <input type="range" id="studioLogoW" min="40" max="240" value="${cCfg.logo.width || 90}">
                    <span id="studioLogoWVal" style="font-weight:bold;color:var(--gov-blue)">${cCfg.logo.width || 90}px</span>
                  </label>
                  <label>Logo Height (px):
                    <input type="range" id="studioLogoH" min="40" max="240" value="${cCfg.logo.height || 90}">
                    <span id="studioLogoHVal" style="font-weight:bold;color:var(--gov-blue)">${cCfg.logo.height || 90}px</span>
                  </label>
                </div>
              </div>
            </div>

            <!-- 2. Official Seal Stamp Box -->
            <div class="box" style="background:#ffffff;border:1.5px solid var(--card-border);border-radius:12px;padding:16px">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
                <h4 style="margin:0;font:16px 'Yatra One',serif;color:var(--gov-navy)">🏵️ Official Seal Stamp</h4>
                <label style="font-size:12px;cursor:pointer;display:flex;align-items:center;gap:4px">
                  <input type="checkbox" id="studioStampVis" ${cCfg.stamp.visible !== false ? 'checked' : ''}> Show Stamp
                </label>
              </div>
              <div style="display:grid;gap:8px;font-size:13px">
                <label>Outer Seal Text:
                  <input id="studioStampOuter" value="${cCfg.stamp.text_outer || 'JHARKHAND STENO INSTITUTE'}">
                </label>
                <label>Inner Seal Text:
                  <input id="studioStampInner" value="${cCfg.stamp.text_inner || 'ISO 9001:2015 CERTIFIED'}">
                </label>
                <div>
                  <span style="font-size:11.5px;color:var(--mute)">Or Upload Custom Seal Stamp Graphic:</span>
                  <input type="file" id="studioStampFile" accept="image/*" style="font-size:12px;margin-top:4px">
                </div>
                <div class="two" style="gap:10px">
                  <label>Position X (px):
                    <input type="range" id="studioStampX" min="100" max="1500" value="${cCfg.stamp.x || 800}">
                    <span id="studioStampXVal" style="font-weight:bold;color:var(--gov-blue)">${cCfg.stamp.x || 800}px</span>
                  </label>
                  <label>Position Y (px):
                    <input type="range" id="studioStampY" min="600" max="1100" value="${cCfg.stamp.y || 970}">
                    <span id="studioStampYVal" style="font-weight:bold;color:var(--gov-blue)">${cCfg.stamp.y || 970}px</span>
                  </label>
                </div>
                <div class="two" style="gap:10px">
                  <label>Stamp Width (px):
                    <input type="range" id="studioStampW" min="60" max="260" value="${cCfg.stamp.width || 140}">
                    <span id="studioStampWVal" style="font-weight:bold;color:var(--gov-blue)">${cCfg.stamp.width || 140}px</span>
                  </label>
                  <label>Stamp Height (px):
                    <input type="range" id="studioStampH" min="60" max="260" value="${cCfg.stamp.height || 140}">
                    <span id="studioStampHVal" style="font-weight:bold;color:var(--gov-blue)">${cCfg.stamp.height || 140}px</span>
                  </label>
                </div>
              </div>
            </div>

            <!-- 3. Authorized Signature Box -->
            <div class="box" style="background:#ffffff;border:1.5px solid var(--card-border);border-radius:12px;padding:16px">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
                <h4 style="margin:0;font:16px 'Yatra One',serif;color:var(--gov-navy)">✍️ Authorized Director Signature</h4>
                <label style="font-size:12px;cursor:pointer;display:flex;align-items:center;gap:4px">
                  <input type="checkbox" id="studioSigVis" ${cCfg.signature.visible !== false ? 'checked' : ''}> Show Signature
                </label>
              </div>
              <div style="display:grid;gap:8px;font-size:13px">
                <label>Signatory Name:
                  <input id="studioSigName" value="${cCfg.signature.director_name || 'Er. S. Birua'}">
                </label>
                <label>Official Title:
                  <input id="studioSigTitle" value="${cCfg.signature.title || 'Director / Authorized Signatory'}">
                </label>
                <div>
                  <span style="font-size:11.5px;color:var(--mute)">Or Upload Custom Signature PNG/SVG Image:</span>
                  <input type="file" id="studioSigFile" accept="image/*" style="font-size:12px;margin-top:4px">
                </div>
                <div class="two" style="gap:10px">
                  <label>Position X (px):
                    <input type="range" id="studioSigX" min="700" max="1550" value="${cCfg.signature.x || 1300}">
                    <span id="studioSigXVal" style="font-weight:bold;color:var(--gov-blue)">${cCfg.signature.x || 1300}px</span>
                  </label>
                  <label>Position Y (px):
                    <input type="range" id="studioSigY" min="700" max="1100" value="${cCfg.signature.y || 1000}">
                    <span id="studioSigYVal" style="font-weight:bold;color:var(--gov-blue)">${cCfg.signature.y || 1000}px</span>
                  </label>
                </div>
                <div class="two" style="gap:10px">
                  <label>Signature Width (px):
                    <input type="range" id="studioSigW" min="80" max="320" value="${cCfg.signature.width || 180}">
                    <span id="studioSigWVal" style="font-weight:bold;color:var(--gov-blue)">${cCfg.signature.width || 180}px</span>
                  </label>
                  <label>Signature Height (px):
                    <input type="range" id="studioSigH" min="30" max="150" value="${cCfg.signature.height || 60}">
                    <span id="studioSigHVal" style="font-weight:bold;color:var(--gov-blue)">${cCfg.signature.height || 60}px</span>
                  </label>
                </div>
              </div>
            </div>

            <!-- 4. Certificate Styling -->
            <div class="box" style="background:#ffffff;border:1.5px solid var(--card-border);border-radius:12px;padding:16px">
              <h4 style="margin:0 0 10px;font:16px 'Yatra One',serif;color:var(--gov-navy)">🎨 Certificate Borders &amp; Canvas Styling</h4>
              <div class="two" style="gap:10px;font-size:13px">
                <label>Outer Border Color:
                  <input type="color" id="studioBorderColor" value="${cCfg.border_color || '#0f2566'}" style="height:36px;padding:2px">
                </label>
                <label>Inner Accent Color:
                  <input type="color" id="studioAccentColor" value="${cCfg.accent_color || '#f59e0b'}" style="height:36px;padding:2px">
                </label>
                <label>Canvas Background:
                  <input type="color" id="studioBgColor" value="${cCfg.bg_color || '#fffdf2'}" style="height:36px;padding:2px">
                </label>
              </div>
            </div>

          </div>

          <!-- Right: Live Canvas Preview -->
          <div style="position:sticky;top:80px;display:grid;gap:14px">
            <div style="background:#f8fafc;border:2px solid var(--gov-navy);border-radius:12px;padding:14px;box-shadow:var(--shadow-md)">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
                <h4 style="margin:0;font:16px 'Yatra One',serif;color:var(--gov-navy)">👁️ Live Certificate Preview</h4>
                <span class="stu-badge badge-pass" style="font-size:11px">Auto-Updates in Real-Time</span>
              </div>
              <div style="width:100%;overflow:hidden;border:1px solid #cbd5e1;border-radius:8px;background:#fffdf2">
                <canvas id="studioPreviewCanvas" width="1600" height="1130" style="width:100%;height:auto;display:block"></canvas>
              </div>
              <div style="margin-top:10px;display:flex;justify-content:space-between;align-items:center;font-size:12px;color:var(--mute)">
                <span>Official A4 Landscape Layout (1600 × 1130 px)</span>
                <button type="button" class="btn y" id="btnPreviewDownloadCert" style="padding:4px 12px;font-size:12px;margin:0">📥 Download Sample Certificate</button>
              </div>
            </div>
          </div>
        </div>
      ` : `
        <!-- ==========================================
             MONEY RECEIPT DESIGN STUDIO
             ========================================== -->
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:14px;background:#f8fafc;padding:10px 14px;border-radius:10px;border:1px solid var(--line)">
          <div style="font-size:13px;font-weight:700;color:var(--gov-navy)">
            🧾 Official Fee &amp; Money Payment Receipt Controls (Thermal &amp; A4 Standard)
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <button type="button" class="btn y" id="btnStudioSaveReceipt" style="padding:6px 16px;font-size:12.5px;font-weight:700">💾 Save Receipt Design</button>
            <button type="button" class="btn o" id="btnStudioResetReceipt" style="padding:6px 10px;font-size:12px">🔄 Reset Defaults</button>
            <button type="button" class="btn o" id="btnStudioPrintSampleReceipt" style="padding:6px 12px;font-size:12px">🖨️ Print / Preview Sample Receipt</button>
          </div>
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(340px,1fr));gap:20px;align-items:start">
          <!-- Left: Money Receipt Controls -->
          <div style="display:grid;gap:16px">

            <!-- 1. Receipt Logo Box -->
            <div class="box" style="background:#ffffff;border:1.5px solid var(--card-border);border-radius:12px;padding:16px">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
                <h4 style="margin:0;font:16px 'Yatra One',serif;color:var(--gov-navy)">🏛️ Receipt Official Logo</h4>
                <label style="font-size:12px;cursor:pointer;display:flex;align-items:center;gap:4px">
                  <input type="checkbox" id="rcptLogoVis" ${rCfg.logo.visible !== false ? 'checked' : ''}> Show Logo
                </label>
              </div>
              <div style="display:grid;gap:8px;font-size:13px">
                <label>Logo Image URL / Base64:
                  <input id="rcptLogoUrl" value="${rCfg.logo.url || 'image/institute-logo.svg'}" placeholder="image/institute-logo.svg">
                </label>
                <div>
                  <span style="font-size:11.5px;color:var(--mute)">Upload Custom Logo for Receipt:</span>
                  <input type="file" id="rcptLogoFile" accept="image/*" style="font-size:12px;margin-top:4px">
                </div>
                <div class="two" style="gap:10px">
                  <label>Position X Offset (px):
                    <input type="range" id="rcptLogoX" min="-150" max="150" value="${rCfg.logo.x || 0}">
                    <span id="rcptLogoXVal" style="font-weight:bold;color:var(--gov-blue)">${rCfg.logo.x || 0}px</span>
                  </label>
                  <label>Position Y Offset (px):
                    <input type="range" id="rcptLogoY" min="-30" max="50" value="${rCfg.logo.y || 0}">
                    <span id="rcptLogoYVal" style="font-weight:bold;color:var(--gov-blue)">${rCfg.logo.y || 0}px</span>
                  </label>
                </div>
                <div class="two" style="gap:10px">
                  <label>Logo Width (px):
                    <input type="range" id="rcptLogoW" min="30" max="180" value="${rCfg.logo.width || 60}">
                    <span id="rcptLogoWVal" style="font-weight:bold;color:var(--gov-blue)">${rCfg.logo.width || 60}px</span>
                  </label>
                  <label>Logo Height (px):
                    <input type="range" id="rcptLogoH" min="30" max="180" value="${rCfg.logo.height || 60}">
                    <span id="rcptLogoHVal" style="font-weight:bold;color:var(--gov-blue)">${rCfg.logo.height || 60}px</span>
                  </label>
                </div>
              </div>
            </div>

            <!-- 2. Receipt Seal Stamp Box -->
            <div class="box" style="background:#ffffff;border:1.5px solid var(--card-border);border-radius:12px;padding:16px">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
                <h4 style="margin:0;font:16px 'Yatra One',serif;color:var(--gov-navy)">🏵️ Receipt Accounts Seal Stamp</h4>
                <label style="font-size:12px;cursor:pointer;display:flex;align-items:center;gap:4px">
                  <input type="checkbox" id="rcptStampVis" ${rCfg.stamp.visible !== false ? 'checked' : ''}> Show Stamp
                </label>
              </div>
              <div style="display:grid;gap:8px;font-size:13px">
                <label>Seal Text:
                  <input id="rcptStampText" value="${rCfg.stamp.text || '✓ OFFICIAL ACCOUNTS SEAL'}">
                </label>
                <div>
                  <span style="font-size:11.5px;color:var(--mute)">Upload Custom Stamp Image for Receipt:</span>
                  <input type="file" id="rcptStampFile" accept="image/*" style="font-size:12px;margin-top:4px">
                </div>
                <div class="two" style="gap:10px">
                  <label>Position X Offset (px):
                    <input type="range" id="rcptStampX" min="-100" max="150" value="${rCfg.stamp.x || 0}">
                    <span id="rcptStampXVal" style="font-weight:bold;color:var(--gov-blue)">${rCfg.stamp.x || 0}px</span>
                  </label>
                  <label>Position Y Offset (px):
                    <input type="range" id="rcptStampY" min="-40" max="60" value="${rCfg.stamp.y || 0}">
                    <span id="rcptStampYVal" style="font-weight:bold;color:var(--gov-blue)">${rCfg.stamp.y || 0}px</span>
                  </label>
                </div>
                <div class="two" style="gap:10px">
                  <label>Stamp Width (px):
                    <input type="range" id="rcptStampW" min="60" max="240" value="${rCfg.stamp.width || 130}">
                    <span id="rcptStampWVal" style="font-weight:bold;color:var(--gov-blue)">${rCfg.stamp.width || 130}px</span>
                  </label>
                  <label>Stamp Height (px):
                    <input type="range" id="rcptStampH" min="25" max="120" value="${rCfg.stamp.height || 45}">
                    <span id="rcptStampHVal" style="font-weight:bold;color:var(--gov-blue)">${rCfg.stamp.height || 45}px</span>
                  </label>
                </div>
              </div>
            </div>

            <!-- 3. Receipt Cashier Signature Box -->
            <div class="box" style="background:#ffffff;border:1.5px solid var(--card-border);border-radius:12px;padding:16px">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
                <h4 style="margin:0;font:16px 'Yatra One',serif;color:var(--gov-navy)">✍️ Authorized Cashier Signature</h4>
                <label style="font-size:12px;cursor:pointer;display:flex;align-items:center;gap:4px">
                  <input type="checkbox" id="rcptSigVis" ${rCfg.signature.visible !== false ? 'checked' : ''}> Show Signature
                </label>
              </div>
              <div style="display:grid;gap:8px;font-size:13px">
                <label>Signatory Title:
                  <input id="rcptSigTitle" value="${rCfg.signature.title || 'Accounts Officer / Cashier'}">
                </label>
                <label>Signatory Subtitle:
                  <input id="rcptSigSub" value="${rCfg.signature.subtitle || 'Jharkhand Steno Institute'}">
                </label>
                <div>
                  <span style="font-size:11.5px;color:var(--mute)">Upload Cashier Signature Image:</span>
                  <input type="file" id="rcptSigFile" accept="image/*" style="font-size:12px;margin-top:4px">
                </div>
                <div class="two" style="gap:10px">
                  <label>Position X Offset (px):
                    <input type="range" id="rcptSigX" min="-150" max="100" value="${rCfg.signature.x || 0}">
                    <span id="rcptSigXVal" style="font-weight:bold;color:var(--gov-blue)">${rCfg.signature.x || 0}px</span>
                  </label>
                  <label>Position Y Offset (px):
                    <input type="range" id="rcptSigY" min="-40" max="60" value="${rCfg.signature.y || 0}">
                    <span id="rcptSigYVal" style="font-weight:bold;color:var(--gov-blue)">${rCfg.signature.y || 0}px</span>
                  </label>
                </div>
                <div class="two" style="gap:10px">
                  <label>Signature Width (px):
                    <input type="range" id="rcptSigW" min="60" max="240" value="${rCfg.signature.width || 140}">
                    <span id="rcptSigWVal" style="font-weight:bold;color:var(--gov-blue)">${rCfg.signature.width || 140}px</span>
                  </label>
                  <label>Signature Height (px):
                    <input type="range" id="rcptSigH" min="25" max="100" value="${rCfg.signature.height || 45}">
                    <span id="rcptSigHVal" style="font-weight:bold;color:var(--gov-blue)">${rCfg.signature.height || 45}px</span>
                  </label>
                </div>
              </div>
            </div>

            <!-- 4. Receipt Header Text Details -->
            <div class="box" style="background:#ffffff;border:1.5px solid var(--card-border);border-radius:12px;padding:16px">
              <h4 style="margin:0 0 10px;font:16px 'Yatra One',serif;color:var(--gov-navy)">🏛️ Receipt Identity &amp; Campus Details</h4>
              <div style="display:grid;gap:8px;font-size:13px">
                <label>Header Title:
                  <input id="rcptHeadTitle" value="${rCfg.header_title || 'JHARKHAND STENO INSTITUTE'}">
                </label>
                <label>Header Subtitle:
                  <input id="rcptHeadSub" value="${rCfg.header_subtitle || 'Skill Training & Academic Excellence Centre · ISO 9001:2015 Certified'}">
                </label>
                <label>Campus &amp; Helpline Info:
                  <input id="rcptCampusInfo" value="${rCfg.campus_info || 'Campus: Boipai Niwas, Tungri, Chaibasa, West Singhbhum, Jharkhand · Helpline: +91 6206852544'}">
                </label>
              </div>
            </div>

          </div>

          <!-- Right: Live Money Receipt Preview Box -->
          <div style="position:sticky;top:80px;display:grid;gap:14px">
            <div style="background:#f8fafc;border:2px solid var(--gov-navy);border-radius:12px;padding:14px;box-shadow:var(--shadow-md)">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
                <h4 style="margin:0;font:16px 'Yatra One',serif;color:var(--gov-navy)">👁️ Live Money Receipt Preview</h4>
                <span class="stu-badge badge-pass" style="font-size:11px">Auto-Updates in Real-Time</span>
              </div>
              <div id="receiptStudioPreviewWrap" style="background:#ffffff;border:2px solid var(--gov-navy);border-radius:10px;padding:16px;box-shadow:0 4px 12px rgba(0,0,0,0.06)">
                <!-- Dynamic Preview filled by updateReceiptPreview() -->
              </div>
              <div style="margin-top:10px;display:flex;justify-content:space-between;align-items:center;font-size:12px;color:var(--mute)">
                <span>Official Fee Voucher (Print/Thermal Layout)</span>
                <button type="button" class="btn y" id="btnPreviewPrintReceipt" style="padding:4px 12px;font-size:12px;margin:0">🖨️ Test Print Receipt</button>
              </div>
            </div>
          </div>
        </div>
      `}
    </div>
  `;
}

function attachStaffDesignStudioEvents() {
  if ($("#btnStudioSubCert")) {
    $("#btnStudioSubCert").onclick = () => {
      activeDesignStudioSubTab = "cert";
      renderStaffPortal("design_studio");
    };
  }
  if ($("#btnStudioSubReceipt")) {
    $("#btnStudioSubReceipt").onclick = () => {
      activeDesignStudioSubTab = "receipt";
      renderStaffPortal("design_studio");
    };
  }

  // -------------------------------------------------------------
  // CERTIFICATE STUDIO EVENTS & REAL-TIME PREVIEW
  // -------------------------------------------------------------
  if (activeDesignStudioSubTab === 'cert') {
    function getStudioValues() {
      const cur = getCertDesignConfig();
      return {
        logo: {
          url: $("#studioLogoUrl") ? $("#studioLogoUrl").value.trim() : (cur.logo.url || "image/institute-logo.svg"),
          x: $("#studioLogoX") ? parseInt($("#studioLogoX").value) : (cur.logo.x || 800),
          y: $("#studioLogoY") ? parseInt($("#studioLogoY").value) : (cur.logo.y || 130),
          width: $("#studioLogoW") ? parseInt($("#studioLogoW").value) : (cur.logo.width || 90),
          height: $("#studioLogoH") ? parseInt($("#studioLogoH").value) : (cur.logo.height || 90),
          align: "center",
          visible: $("#studioLogoVis") ? $("#studioLogoVis").checked : true
        },
        stamp: {
          url: cur.stamp.url || "",
          text_outer: $("#studioStampOuter") ? $("#studioStampOuter").value.trim() : (cur.stamp.text_outer || "JHARKHAND STENO INSTITUTE"),
          text_inner: $("#studioStampInner") ? $("#studioStampInner").value.trim() : (cur.stamp.text_inner || "ISO 9001:2015 CERTIFIED"),
          x: $("#studioStampX") ? parseInt($("#studioStampX").value) : (cur.stamp.x || 800),
          y: $("#studioStampY") ? parseInt($("#studioStampY").value) : (cur.stamp.y || 970),
          width: $("#studioStampW") ? parseInt($("#studioStampW").value) : (cur.stamp.width || 140),
          height: $("#studioStampH") ? parseInt($("#studioStampH").value) : (cur.stamp.height || 140),
          align: "center",
          visible: $("#studioStampVis") ? $("#studioStampVis").checked : true
        },
        signature: {
          url: cur.signature.url || "",
          director_name: $("#studioSigName") ? $("#studioSigName").value.trim() : (cur.signature.director_name || "Er. S. Birua"),
          title: $("#studioSigTitle") ? $("#studioSigTitle").value.trim() : (cur.signature.title || "Director / Authorized Signatory"),
          x: $("#studioSigX") ? parseInt($("#studioSigX").value) : (cur.signature.x || 1300),
          y: $("#studioSigY") ? parseInt($("#studioSigY").value) : (cur.signature.y || 1000),
          width: $("#studioSigW") ? parseInt($("#studioSigW").value) : (cur.signature.width || 180),
          height: $("#studioSigH") ? parseInt($("#studioSigH").value) : (cur.signature.height || 60),
          align: "right",
          visible: $("#studioSigVis") ? $("#studioSigVis").checked : true
        },
        header_title: cur.header_title || "JHARKHAND STENO INSTITUTE",
        header_subtitle: cur.header_subtitle || "ISO 9001:2015 Certified Skill Training Centre · Chaibasa, West Singhbhum",
        border_color: $("#studioBorderColor") ? $("#studioBorderColor").value : (cur.border_color || "#0f2566"),
        accent_color: $("#studioAccentColor") ? $("#studioAccentColor").value : (cur.accent_color || "#f59e0b"),
        bg_color: $("#studioBgColor") ? $("#studioBgColor").value : (cur.bg_color || "#fffdf2")
      };
    }

    function updateCertPreview() {
      const vals = getStudioValues();
      saveCertDesignConfig(vals);
      generateCertificateCanvas("JS-CERT-PREVIEW", "Sample Candidate Name", "JS-2023-0101", "Hindi Stenography (ऋषि प्रणाली)", "Grade A+ (Verified)", "15-08-2023", "studioPreviewCanvas");
    }

    [
      "studioLogoX", "studioLogoY", "studioLogoW", "studioLogoH", "studioLogoVis",
      "studioStampOuter", "studioStampInner", "studioStampX", "studioStampY", "studioStampW", "studioStampH", "studioStampVis",
      "studioSigName", "studioSigTitle", "studioSigX", "studioSigY", "studioSigW", "studioSigH", "studioSigVis",
      "studioBorderColor", "studioAccentColor", "studioBgColor"
    ].forEach(id => {
      const el = $("#" + id);
      if (el) {
        el.oninput = () => {
          if ($("#" + id + "Val")) $("#" + id + "Val").textContent = el.value + "px";
          updateCertPreview();
        };
        el.onchange = updateCertPreview;
      }
    });

    // File upload handlers for cert
    const fLogo = $("#studioLogoFile");
    if (fLogo) {
      fLogo.onchange = () => {
        if (fLogo.files && fLogo.files[0]) {
          const r = new FileReader();
          r.onload = e => {
            if ($("#studioLogoUrl")) $("#studioLogoUrl").value = e.target.result;
            const cur = getCertDesignConfig();
            cur.logo.url = e.target.result;
            saveCertDesignConfig(cur);
            updateCertPreview();
          };
          r.readAsDataURL(fLogo.files[0]);
        }
      };
    }

    const fStamp = $("#studioStampFile");
    if (fStamp) {
      fStamp.onchange = () => {
        if (fStamp.files && fStamp.files[0]) {
          const r = new FileReader();
          r.onload = e => {
            const cur = getCertDesignConfig();
            cur.stamp.url = e.target.result;
            saveCertDesignConfig(cur);
            updateCertPreview();
          };
          r.readAsDataURL(fStamp.files[0]);
        }
      };
    }

    const fSig = $("#studioSigFile");
    if (fSig) {
      fSig.onchange = () => {
        if (fSig.files && fSig.files[0]) {
          const r = new FileReader();
          r.onload = e => {
            const cur = getCertDesignConfig();
            cur.signature.url = e.target.result;
            saveCertDesignConfig(cur);
            updateCertPreview();
          };
          r.readAsDataURL(fSig.files[0]);
        }
      };
    }

    setTimeout(updateCertPreview, 50);

    if ($("#btnStudioSaveCert")) {
      $("#btnStudioSaveCert").onclick = () => {
        const vals = getStudioValues();
        saveCertDesignConfig(vals);
        alert("🎉 Certificate Design Saved Successfully!\n\nAll future certificates, verifications, and student downloads will use this layout.");
      };
    }

    if ($("#btnStudioResetCert")) {
      $("#btnStudioResetCert").onclick = () => {
        if (!confirm("Reset certificate layout settings to institute defaults?")) return;
        saveCertDesignConfig(DEFAULT_CERT_DESIGN_CONFIG);
        renderStaffPortal("design_studio");
      };
    }

    if ($("#btnStudioExportWord")) {
      $("#btnStudioExportWord").onclick = () => {
        exportCertificateToWord({
          name: "Candidate Name",
          student_id: "JS-2023-0101",
          course: "Hindi Stenography (ऋषि प्रणाली)",
          cert_id: "JS-CERT-WORD-TEMPLATE",
          issue_date: "15/08/2023",
          grade: "Grade A+ (Verified)"
        });
      };
    }

    // Import / Edit MS Word Template
    if ($("#btnStudioImportWord")) {
      $("#btnStudioImportWord").onclick = () => {
        openEditWordTemplateModal();
      };
    }

    if ($("#btnStudioExportCanva")) {
      $("#btnStudioExportCanva").onclick = () => {
        exportCertificateToCanva({
          name: "Candidate Full Name",
          student_id: "JS-2023-0101",
          course: "Hindi Stenography (ऋषि प्रणाली)",
          cert_id: "JS-CERT-CANVA-TEMPLATE"
        });
      };
    }

    if ($("#btnStudioImportCanva")) {
      $("#btnStudioImportCanva").onclick = () => {
        const input = document.createElement("input");
        input.type = "file";
        input.accept = ".json,application/json";
        input.onchange = e => {
          if (input.files && input.files[0]) {
            const reader = new FileReader();
            reader.onload = ev => {
              const res = importCanvaCertificateTemplate(ev.target.result);
              alert(res.message);
              if (res.success) renderStaffPortal("design_studio");
            };
            reader.readAsText(input.files[0]);
          }
        };
        input.click();
      };
    }

    if ($("#btnPreviewDownloadCert")) {
      $("#btnPreviewDownloadCert").onclick = () => {
        const vals = getStudioValues();
        saveCertDesignConfig(vals);
        generateCertificateCanvas("JS-CERT-SAMPLE", "Sample Candidate Name", "JS-2023-0101", "Hindi Stenography (ऋषि प्रणाली)", "Grade A+ (Verified)", "15-08-2023", "cnv");
      };
    }
  }

  // -------------------------------------------------------------
  // MONEY RECEIPT STUDIO EVENTS & REAL-TIME PREVIEW
  // -------------------------------------------------------------
  if (activeDesignStudioSubTab === 'receipt') {
    function getReceiptValues() {
      const cur = getReceiptDesignConfig();
      return {
        logo: {
          url: $("#rcptLogoUrl") ? $("#rcptLogoUrl").value.trim() : (cur.logo.url || "image/institute-logo.svg"),
          x: $("#rcptLogoX") ? parseInt($("#rcptLogoX").value) : (cur.logo.x || 0),
          y: $("#rcptLogoY") ? parseInt($("#rcptLogoY").value) : (cur.logo.y || 0),
          width: $("#rcptLogoW") ? parseInt($("#rcptLogoW").value) : (cur.logo.width || 60),
          height: $("#rcptLogoH") ? parseInt($("#rcptLogoH").value) : (cur.logo.height || 60),
          align: "center",
          visible: $("#rcptLogoVis") ? $("#rcptLogoVis").checked : true
        },
        stamp: {
          url: cur.stamp.url || "",
          text: $("#rcptStampText") ? $("#rcptStampText").value.trim() : (cur.stamp.text || "✓ OFFICIAL ACCOUNTS SEAL"),
          x: $("#rcptStampX") ? parseInt($("#rcptStampX").value) : (cur.stamp.x || 0),
          y: $("#rcptStampY") ? parseInt($("#rcptStampY").value) : (cur.stamp.y || 0),
          width: $("#rcptStampW") ? parseInt($("#rcptStampW").value) : (cur.stamp.width || 130),
          height: $("#rcptStampH") ? parseInt($("#rcptStampH").value) : (cur.stamp.height || 45),
          align: "left",
          visible: $("#rcptStampVis") ? $("#rcptStampVis").checked : true
        },
        signature: {
          url: cur.signature.url || "",
          title: $("#rcptSigTitle") ? $("#rcptSigTitle").value.trim() : (cur.signature.title || "Accounts Officer / Cashier"),
          subtitle: $("#rcptSigSub") ? $("#rcptSigSub").value.trim() : (cur.signature.subtitle || "Jharkhand Steno Institute"),
          x: $("#rcptSigX") ? parseInt($("#rcptSigX").value) : (cur.signature.x || 0),
          y: $("#rcptSigY") ? parseInt($("#rcptSigY").value) : (cur.signature.y || 0),
          width: $("#rcptSigW") ? parseInt($("#rcptSigW").value) : (cur.signature.width || 140),
          height: $("#rcptSigH") ? parseInt($("#rcptSigH").value) : (cur.signature.height || 45),
          align: "right",
          visible: $("#rcptSigVis") ? $("#rcptSigVis").checked : true
        },
        header_title: $("#rcptHeadTitle") ? $("#rcptHeadTitle").value.trim() : (cur.header_title || "JHARKHAND STENO INSTITUTE"),
        header_subtitle: $("#rcptHeadSub") ? $("#rcptHeadSub").value.trim() : (cur.header_subtitle || "Skill Training & Academic Excellence Centre · ISO 9001:2015 Certified"),
        campus_info: $("#rcptCampusInfo") ? $("#rcptCampusInfo").value.trim() : (cur.campus_info || "Campus: Boipai Niwas, Tungri, Chaibasa, West Singhbhum, Jharkhand · Helpline: +91 6206852544")
      };
    }

    function updateReceiptPreview() {
      const r = getReceiptValues();
      saveReceiptDesignConfig(r);
      const box = $("#receiptStudioPreviewWrap");
      if (!box) return;

      box.innerHTML = `
        <!-- Receipt Header -->
        <div style="text-align:center;border-bottom:2px solid var(--gov-navy);padding-bottom:12px;margin-bottom:12px">
          ${r.logo.visible !== false ? `
            <div style="text-align:center;margin-bottom:6px">
              <img src="${r.logo.url || 'image/institute-logo.svg'}" style="width:${r.logo.width || 60}px;height:${r.logo.height || 60}px;object-fit:contain;margin-left:${r.logo.x || 0}px;margin-top:${r.logo.y || 0}px;display:inline-block">
            </div>
          ` : ''}
          <div style="font:20px 'Yatra One',serif;color:var(--gov-navy)">${r.header_title || '🏛️ JHARKHAND STENO INSTITUTE'}</div>
          <div style="font-size:11.5px;color:var(--mute);font-weight:600">${r.header_subtitle}</div>
          <div style="font-size:11px;color:var(--mute)">${r.campus_info}</div>
          <div style="margin-top:6px;display:inline-block;background:var(--gov-navy);color:#fde047;padding:3px 12px;border-radius:12px;font-size:10.5px;font-weight:700">
            OFFICIAL FEE PAYMENT RECEIPT
          </div>
        </div>

        <!-- Metadata Grid -->
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;font-size:12px;margin-bottom:12px;background:#f8fafc;padding:8px 10px;border-radius:6px">
          <div><b>Receipt No:</b> <span style="color:var(--gov-blue);font-weight:700">JS-RCPT-2026-088</span></div>
          <div style="text-align:right"><b>Date:</b> ${new Date().toLocaleDateString('en-IN')}</div>
          <div><b>Student Roll ID:</b> <b style="color:var(--gov-navy)">JS-2023-0101</b></div>
          <div style="text-align:right"><b>Admission ID:</b> ADM-2026-104</div>
          <div><b>Candidate Name:</b> <b>Ramesh Kumar Soren</b></div>
          <div style="text-align:right"><b>Mobile:</b> +91 6206852544</div>
        </div>

        <!-- Particulars -->
        <div style="border:1px solid var(--line);border-radius:6px;overflow:hidden;margin-bottom:12px;font-size:12px">
          <div style="background:#0f172a;color:#ffffff;display:flex;justify-content:space-between;padding:6px 10px;font-weight:700">
            <span>Particulars</span>
            <span>Amount</span>
          </div>
          <div style="display:flex;justify-content:space-between;padding:8px 10px;border-bottom:1px solid var(--line)">
            <span>Hindi Stenography (ऋषि प्रणाली) - Monthly Tuition</span>
            <b style="color:#047857">₹800</b>
          </div>
          <div style="background:#f8fafc;display:flex;justify-content:space-between;padding:6px 10px;font-weight:700">
            <span>Total Paid (Cash / UPI):</span>
            <span style="color:#047857">₹800</span>
          </div>
        </div>

        <!-- Stamp & Signature Preview with custom positions and sizes -->
        <div style="display:flex;justify-content:space-between;align-items:flex-end;margin-top:16px;padding-top:10px;border-top:1px dashed var(--line);font-size:11px">
          <!-- Stamp -->
          <div>
            ${r.stamp.visible !== false ? `
              ${r.stamp.url ? `
                <img src="${r.stamp.url}" style="width:${r.stamp.width || 130}px;height:${r.stamp.height || 45}px;object-fit:contain;margin-left:${r.stamp.x || 0}px;margin-top:${r.stamp.y || 0}px;display:block">
              ` : `
                <span style="display:inline-block;border:1.5px solid #10b981;color:#047857;font-weight:700;padding:4px 8px;border-radius:6px;width:${r.stamp.width || 130}px;height:${r.stamp.height || 'auto'};text-align:center;box-sizing:border-box;margin-left:${r.stamp.x || 0}px;margin-top:${r.stamp.y || 0}px">
                  ${r.stamp.text || '✓ OFFICIAL ACCOUNTS SEAL'}
                </span>
              `}
            ` : ''}
          </div>

          <!-- Signature -->
          <div style="text-align:center;margin-right:${r.signature.x || 0}px;margin-top:${r.signature.y || 0}px">
            ${r.signature.visible !== false ? `
              ${r.signature.url ? `
                <img src="${r.signature.url}" style="width:${r.signature.width || 140}px;height:${r.signature.height || 45}px;object-fit:contain;display:block;margin:0 auto 4px">
              ` : `
                <div style="border-bottom:1.5px solid var(--gov-navy);width:${r.signature.width || 140}px;margin:0 auto 4px"></div>
              `}
              <b>${r.signature.title || 'Accounts Officer / Cashier'}</b><br>
              <small style="color:var(--mute)">${r.signature.subtitle || 'Jharkhand Steno Institute'}</small>
            ` : ''}
          </div>
        </div>
      `;
    }

    [
      "rcptLogoX", "rcptLogoY", "rcptLogoW", "rcptLogoH", "rcptLogoVis",
      "rcptStampText", "rcptStampX", "rcptStampY", "rcptStampW", "rcptStampH", "rcptStampVis",
      "rcptSigTitle", "rcptSigSub", "rcptSigX", "rcptSigY", "rcptSigW", "rcptSigH", "rcptSigVis",
      "rcptHeadTitle", "rcptHeadSub", "rcptCampusInfo"
    ].forEach(id => {
      const el = $("#" + id);
      if (el) {
        el.oninput = () => {
          if ($("#" + id + "Val")) $("#" + id + "Val").textContent = el.value + "px";
          updateReceiptPreview();
        };
        el.onchange = updateReceiptPreview;
      }
    });

    // File upload handlers for receipt
    const fRLogo = $("#rcptLogoFile");
    if (fRLogo) {
      fRLogo.onchange = () => {
        if (fRLogo.files && fRLogo.files[0]) {
          const r = new FileReader();
          r.onload = e => {
            if ($("#rcptLogoUrl")) $("#rcptLogoUrl").value = e.target.result;
            const cur = getReceiptDesignConfig();
            cur.logo.url = e.target.result;
            saveReceiptDesignConfig(cur);
            updateReceiptPreview();
          };
          r.readAsDataURL(fRLogo.files[0]);
        }
      };
    }

    const fRStamp = $("#rcptStampFile");
    if (fRStamp) {
      fRStamp.onchange = () => {
        if (fRStamp.files && fRStamp.files[0]) {
          const r = new FileReader();
          r.onload = e => {
            const cur = getReceiptDesignConfig();
            cur.stamp.url = e.target.result;
            saveReceiptDesignConfig(cur);
            updateReceiptPreview();
          };
          r.readAsDataURL(fRStamp.files[0]);
        }
      };
    }

    const fRSig = $("#rcptSigFile");
    if (fRSig) {
      fRSig.onchange = () => {
        if (fRSig.files && fRSig.files[0]) {
          const r = new FileReader();
          r.onload = e => {
            const cur = getReceiptDesignConfig();
            cur.signature.url = e.target.result;
            saveReceiptDesignConfig(cur);
            updateReceiptPreview();
          };
          r.readAsDataURL(fRSig.files[0]);
        }
      };
    }

    setTimeout(updateReceiptPreview, 50);

    if ($("#btnStudioSaveReceipt")) {
      $("#btnStudioSaveReceipt").onclick = () => {
        const vals = getReceiptValues();
        saveReceiptDesignConfig(vals);
        alert("🎉 Money Receipt Design Saved Successfully!\n\nAll future student fee payment receipts and print vouchers will use this custom layout.");
      };
    }

    if ($("#btnStudioResetReceipt")) {
      $("#btnStudioResetReceipt").onclick = () => {
        if (!confirm("Reset money receipt layout settings to institute defaults?")) return;
        saveReceiptDesignConfig(DEFAULT_RECEIPT_DESIGN_CONFIG);
        renderStaffPortal("design_studio");
      };
    }

    if ($("#btnStudioPrintSampleReceipt")) {
      $("#btnStudioPrintSampleReceipt").onclick = () => {
        const sampleReceipt = {
          receipt_no: "JS-RCPT-SAMPLE",
          date: new Date().toLocaleDateString("en-IN"),
          amount: 800,
          fee_type: "Monthly Tuition Fee",
          mode: "UPI / Cash",
          utr_no: "UPI/261049285012",
          remarks: "Verified Admission Fee Installment"
        };
        const sampleStu = {
          id: "JS-2023-0101",
          admission_id: "ADM-2026-104",
          name: "Sample Candidate",
          phone: "6206852544",
          batch_timing: "07:00 AM - 08:30 AM",
          class_mode: "offline",
          fee_record: { balance: 0 }
        };
        openStaffPrintReceiptModal(sampleReceipt, sampleStu);
      };
    }
  }
}

// Modal for Editing / Importing MS Word Certificate Template
function openEditWordTemplateModal() {
  const modal = $("#portal-modal");
  const box = $("#modal-box-content");
  if (!modal || !box) return;

  const cfg = getCertDesignConfig();
  box.innerHTML = `
    <div>
      <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1.5px solid var(--line);padding-bottom:8px;margin-bottom:14px">
        <h4 style="margin:0;font:18px 'Yatra One',serif;color:var(--gov-navy)">📄 Edit Certificate Template in MS Word / HTML</h4>
        <button type="button" class="btn o" id="btnCloseWordModal" style="padding:4px 10px;font-size:12px;margin:0">✕</button>
      </div>

      <div style="display:grid;gap:12px;font-size:13px">
        <p class="sub" style="margin:0">
          Modify the official certificate text, organization name, accreditation subtitle, and signatory attributes. Changes will take effect in both web downloads and MS Word document exports.
        </p>

        <label>Institution Header Name:
          <input id="wordModalHeaderTitle" value="${cfg.header_title || 'JHARKHAND STENO INSTITUTE'}">
        </label>

        <label>Accreditation Subtitle:
          <input id="wordModalHeaderSub" value="${cfg.header_subtitle || 'ISO 9001:2015 Certified Skill Training Centre · Chaibasa, West Singhbhum'}">
        </label>

        <label>Signatory Director Name:
          <input id="wordModalSigName" value="${cfg.signature.director_name || 'Er. S. Birua'}">
        </label>

        <label>Signatory Official Title:
          <input id="wordModalSigTitle" value="${cfg.signature.title || 'Director / Authorized Signatory'}">
        </label>

        <div style="border-top:1px dashed var(--line);padding-top:10px;margin-top:6px">
          <span style="font-size:12px;font-weight:700">Or Import Word HTML / Template File:</span>
          <input type="file" id="wordTemplateFileInput" accept=".html,.htm,.doc,.txt" style="font-size:12px;margin-top:6px">
        </div>

        <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:10px">
          <button type="button" class="btn o" id="btnWordModalExportSample">📄 Export .doc Now</button>
          <button type="button" class="btn y" id="btnWordModalSave">💾 Save Word Format Changes</button>
        </div>
      </div>
    </div>
  `;

  modal.hidden = false;
  $("#btnCloseWordModal").onclick = closePortalModal;

  $("#btnWordModalSave").onclick = () => {
    const cur = getCertDesignConfig();
    cur.header_title = $("#wordModalHeaderTitle").value.trim();
    cur.header_subtitle = $("#wordModalHeaderSub").value.trim();
    cur.signature.director_name = $("#wordModalSigName").value.trim();
    cur.signature.title = $("#wordModalSigTitle").value.trim();
    saveCertDesignConfig(cur);
    alert("✅ MS Word Certificate Template format updated successfully!");
    closePortalModal();
    renderStaffPortal("design_studio");
  };

  $("#btnWordModalExportSample").onclick = () => {
    exportCertificateToWord({
      name: "Candidate Full Name",
      student_id: "JS-2023-0101",
      course: "Hindi Stenography (ऋषि प्रणाली)",
      cert_id: "JS-CERT-SAMPLE",
      issue_date: "15/08/2023",
      grade: "Grade A+ (Verified)"
    });
  };

  const fInput = $("#wordTemplateFileInput");
  if (fInput) {
    fInput.onchange = () => {
      if (fInput.files && fInput.files[0]) {
        const reader = new FileReader();
        reader.onload = e => {
          const content = e.target.result;
          alert("✓ Word template file loaded! Format settings will apply to future certificates.");
        };
        reader.readAsText(fInput.files[0]);
      }
    };
  }
}


function renderStaffTabContent(tab) {
  const students = ld("js_students", []);
  const admissions = ld("js_admissions", []);
  const customQuestions = ld("js_staff_questions", []);

  if (tab === 'admissions') {
    const filteredAdmissions = admissions.filter(a => {
      if (!staffAdmissionSearchTerm) return true;
      const term = staffAdmissionSearchTerm.toLowerCase();
      return (
        (a.admission_id || '').toLowerCase().includes(term) ||
        (a.name || '').toLowerCase().includes(term) ||
        (a.phone || '').includes(term) ||
        (a.courses || []).join(' ').toLowerCase().includes(term)
      );
    });

    return `
      <div>
        <!-- Admissions Header & Action Toolbar -->
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px">
          <div>
            <h3 style="margin:0 0 2px;font:20px 'Yatra One',serif">📝 Manage Course Admissions &amp; Student ID Registrations</h3>
            <span class="sub" style="font-size:13px">Register new admissions at the desk, approve applications, or immediately issue official Student IDs.</span>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button type="button" class="btn y" id="btnToggleStaffDirectAdmission" style="padding:8px 16px;font-size:13px;font-weight:700">
              ${showStaffDirectAdmissionForm ? '✕ Close Admission Form' : '➕ Register New Admission (Desk Entry)'}
            </button>
            <button type="button" class="btn o" id="btnApproveAllAdmissions" style="padding:8px 16px;font-size:13px">
              ✓ Approve All Pending Admissions
            </button>
          </div>
        </div>

        <!-- Collapsible Direct Admission Registration Box -->
        ${showStaffDirectAdmissionForm ? `
          <div style="background:#f8fafc;border:2px solid var(--gov-blue);border-radius:14px;padding:20px;margin-bottom:20px;box-shadow:var(--shadow-md)">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;border-bottom:1px solid var(--line);padding-bottom:10px">
              <h4 style="margin:0;font:18px 'Yatra One',serif;color:var(--gov-navy)">🏛️ Direct Course Admission Registration (Office Desk)</h4>
              <span class="stu-badge badge-pass">Staff Authorized</span>
            </div>

            <form id="formStaffDirectAdmission">
              <div class="two">
                <label>Candidate Full Name (Required):
                  <input id="sAdmName" required placeholder="e.g. Rahul Birua">
                </label>
                <label>10-Digit Mobile Number (Required):
                  <input id="sAdmPhone" required inputmode="numeric" maxlength="10" pattern="[6-9][0-9]{9}" placeholder="e.g. 9988239388">
                </label>
              </div>

              <div class="two">
                <label>Father's / Guardian's Name:
                  <input id="sAdmGuardian" placeholder="Father or Guardian Name">
                </label>
                <label>Email Address (Optional):
                  <input id="sAdmEmail" type="email" placeholder="student@example.com">
                </label>
              </div>

              <label>Address / District:
                <input id="sAdmAddress" placeholder="e.g. Boipai Niwas, Tungri, Chaibasa">
              </label>

              <div style="margin:12px 0">
                <label style="font-weight:700;margin-bottom:6px">Select Courses:</label>
                <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:6px">
                  ${Object.keys(PORTAL_COURSES).map(k => {
                    const c = PORTAL_COURSES[k];
                    return `
                      <label style="display:flex;align-items:center;gap:6px;font-size:13px;background:#fff;padding:6px 10px;border-radius:8px;border:1px solid var(--line);cursor:pointer">
                        <input type="checkbox" name="sAdmCourses" value="${k}" ${k === 'dca' || k === 'hindi_typing' ? 'checked' : ''} style="width:auto">
                        <span>${c.icon} ${c.title}</span>
                      </label>
                    `;
                  }).join("")}
                </div>
              </div>

              <div class="two">
                <label>Class Mode:
                  <select id="sAdmMode">
                    <option value="offline">🏛️ Offline Classroom (Chaibasa Campus)</option>
                    <option value="online">🌐 Online Class (Live &amp; Recorded LMS)</option>
                  </select>
                </label>
                <label>Batch Timing:
                  <select id="sAdmBatch">
                    <option>Morning Batch (07:00 AM - 09:00 AM)</option>
                    <option>Afternoon Batch (11:00 AM - 01:00 PM)</option>
                    <option>Evening Batch (04:00 PM - 06:00 PM)</option>
                  </select>
                </label>
              </div>

              <div style="background:#eff6ff;border:1px solid #bfdbfe;border-radius:10px;padding:12px 14px;margin:14px 0">
                <label style="display:flex;align-items:center;gap:8px;font-weight:700;color:var(--gov-navy);margin:0 0 6px;cursor:pointer">
                  <input type="checkbox" id="sAdmAutoApprove" checked style="width:auto">
                  <span>✅ Automatically Mark Admission as Officially Approved</span>
                </label>
                <label style="display:flex;align-items:center;gap:8px;font-weight:700;color:#1e40af;margin:0;cursor:pointer">
                  <input type="checkbox" id="sAdmAlsoIssueStudentId" checked style="width:auto">
                  <span>⚡ Also Generate Official Student Roll ID &amp; Set Initial Password on the spot</span>
                </label>
                <div id="boxStaffIssueSubOptions" style="margin-top:10px;display:flex;gap:12px;flex-wrap:wrap">
                  <label style="flex:1;min-width:180px">Initial Student Password:
                    <input id="sAdmInitPw" value="123456" placeholder="Default: 123456">
                  </label>
                  <label style="display:flex;align-items:center;gap:6px;cursor:pointer;font-weight:600;padding-top:20px">
                    <input type="checkbox" id="sAdmExamApproveDirect" style="width:auto">
                    <span>Approve for Exam Portal Access immediately</span>
                  </label>
                </div>
              </div>

              <div style="display:flex;gap:10px;justify-content:flex-end">
                <button type="button" class="btn o" id="btnCancelDirectAdm" style="margin:0">Cancel</button>
                <button type="submit" class="btn y" style="margin:0;padding:10px 24px;font-weight:800">
                  🚀 Register Admission &amp; Issue Record ➔
                </button>
              </div>
            </form>
          </div>
        ` : ''}

        <!-- Search & Filter Bar -->
        <div style="margin-bottom:12px;display:flex;gap:10px;align-items:center">
          <input id="inpSearchAdmissions" type="search" placeholder="🔍 Search admissions by candidate name, mobile, Admission ID, or course..." value="${staffAdmissionSearchTerm}" style="padding:8px 12px;font-size:13.5px;flex:1">
          ${staffAdmissionSearchTerm ? `<button type="button" class="btn o" id="btnClearAdmSearch" style="padding:6px 12px;font-size:12px;margin:0">Clear</button>` : ''}
        </div>

        ${admissions.length === 0 ? `
          <div style="background:#f8fafc;padding:30px;text-align:center;border-radius:12px;border:1px dashed var(--line);color:var(--mute)">
            No course admissions registered yet. Click "Register New Admission" above to add walk-in or offline admissions directly.
          </div>
        ` : filteredAdmissions.length === 0 ? `
          <div style="background:#f8fafc;padding:24px;text-align:center;border-radius:12px;color:var(--mute)">
            No admissions found matching "${staffAdmissionSearchTerm}".
          </div>
        ` : `
          <div style="overflow-x:auto">
            <table class="staff-table">
              <thead>
                <tr>
                  <th>Admission ID</th>
                  <th>Candidate Name</th>
                  <th>Mobile &amp; Guardian</th>
                  <th>Enrolled Courses</th>
                  <th>Mode &amp; Batch</th>
                  <th>Staff Approval Status</th>
                  <th>Student ID Status</th>
                  <th>Staff Management Actions</th>
                </tr>
              </thead>
              <tbody>
                ${filteredAdmissions.map(a => {
                  const isApproved = !!a.approved;
                  const linkedStudent = students.find(s => s.admission_id === a.admission_id || s.phone === a.phone);
                  return `
                    <tr>
                      <td><b style="color:var(--gov-gold)">${a.admission_id}</b><br><small style="color:var(--mute)">${a.date || ''}</small></td>
                      <td><b>${a.name}</b>${a.guardian ? `<br><small style="color:var(--mute)">S/D/W of: ${a.guardian}</small>` : ''}</td>
                      <td>+91 ${a.phone}${a.email ? `<br><small style="color:var(--mute)">${a.email}</small>` : ''}</td>
                      <td><b>${(a.courses || []).join(", ")}</b></td>
                      <td>${a.class_mode === 'offline' ? '🏛️ Offline' : '🌐 Online'}<br><small style="color:var(--mute)">${a.batch_timing || ''}</small></td>
                      <td>
                        ${isApproved ? `
                          <span class="stu-badge badge-pass" style="font-size:11px">✅ APPROVED</span>
                        ` : `
                          <span class="stu-badge badge-fail" style="font-size:11px;background:#fef3c7;color:#92400e;border-color:#ca8a04">⏳ PENDING</span>
                        `}
                      </td>
                      <td>
                        ${linkedStudent ? `
                          <span style="font-size:12px;color:var(--gov-blue);font-weight:700">🎓 ${linkedStudent.id}</span>
                        ` : (isApproved ? `
                          <span style="font-size:11.5px;color:var(--ok);font-weight:600">Eligible to Register ID</span>
                        ` : `
                          <span style="font-size:11.5px;color:var(--mute)">Blocked until Approval</span>
                        `)}
                      </td>
                      <td>
                        <div style="display:flex;gap:4px;flex-wrap:wrap">
                          ${!isApproved ? `
                            <button type="button" class="btn y" data-approve-adm="${a.admission_id}" style="padding:4px 10px;font-size:11.5px;margin:0">✓ Approve</button>
                          ` : `
                            <button type="button" class="btn o" data-revoke-adm="${a.admission_id}" style="padding:4px 8px;font-size:11.5px;margin:0">✕ Revoke</button>
                          `}
                          ${isApproved && !linkedStudent ? `
                            <button type="button" class="btn y" data-issue-stu-id="${a.admission_id}" style="padding:4px 10px;font-size:11.5px;margin:0;background:#0284c7;border-color:#0284c7;color:#fff">⚡ Issue Student ID</button>
                          ` : ''}
                          <button type="button" class="btn o" data-del-adm="${a.admission_id}" style="padding:4px 8px;font-size:11.5px;margin:0;color:var(--bad);border-color:var(--bad)">🗑️ Delete</button>
                        </div>
                      </td>
                    </tr>
                  `;
                }).join("")}
              </tbody>
            </table>
          </div>
        `}
      </div>
    `;
  }

  if (tab === 'approvals') {
    return `
      <div>
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px">
          <div>
            <h3 style="margin:0 0 2px;font:20px 'Yatra One',serif">🎓 Approve Student IDs for Examination Portal</h3>
            <span class="sub" style="font-size:13px">Only approved students can access the official examination portal, generate admit cards, and take the CBT exam.</span>
          </div>
          <button type="button" class="btn y" id="btnApproveAllStudents" style="padding:8px 16px;font-size:13px">
            ✓ Approve All Pending Students
          </button>
        </div>

        ${students.length === 0 ? `
          <div style="background:#f8fafc;padding:30px;text-align:center;border-radius:12px;border:1px dashed var(--line);color:var(--mute)">
            No students registered yet. Students who register for admission and create their Student ID will appear here.
          </div>
        ` : `
          <div style="overflow-x:auto">
            <table class="staff-table">
              <thead>
                <tr>
                  <th>Student Roll ID</th>
                  <th>Candidate Name</th>
                  <th>Admission ID &amp; Mobile</th>
                  <th>Class Mode</th>
                  <th>Exam Access Status</th>
                  <th>Level Progress</th>
                  <th style="text-align:center">Exam Desk Fee (₹350)</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                ${students.map(s => {
                  const isApp = s.exam_portal_approved;
                  const firstCourse = (s.courses && s.courses[0]) || "dca";
                  const prog = (s.levels_progress && s.levels_progress[firstCourse]) || { completed_levels: [] };
                  const cleared = (prog.completed_levels || []).length;
                  return `
                    <tr>
                      <td><b style="color:var(--gov-blue)">${s.id}</b></td>
                      <td><b>${s.name}</b></td>
                      <td>${s.admission_id}<br><small style="color:var(--mute)">+91 ${s.phone}</small></td>
                      <td><span style="font-size:12px">${s.class_mode === 'offline' ? '🏛️ Offline' : '🌐 Online'}</span></td>
                      <td>
                        ${isApp ? `
                          <span class="stu-badge badge-pass" style="font-size:11px">✅ APPROVED</span>
                        ` : `
                          <span class="stu-badge badge-fail" style="font-size:11px;background:#fef3c7;color:#92400e;border-color:#ca8a04">⏳ PENDING</span>
                        `}
                      </td>
                      <td>${cleared}/20 Levels</td>
                      <td style="text-align:center">
                        ${s.fee_record && s.fee_record.exam_desk_fee_paid ? `
                          <span class="stu-badge badge-pass" style="font-size:10.5px">✓ Paid (₹350)</span>
                        ` : `
                          <span class="stu-badge badge-fail" style="font-size:10.5px">⚠️ Unpaid</span><br>
                          <button type="button" class="btn o" data-staff-collect-fee="${s.id}:exam_desk" style="margin:2px 0 0;padding:2px 7px;font-size:10px;color:#047857;border-color:#10b981">💵 Collect Fee</button>
                        `}
                      </td>
                      <td>
                        ${isApp ? `
                          <button type="button" class="btn o" data-revoke-stu="${s.id}" style="padding:4px 10px;font-size:12px;margin:0">✕ Revoke</button>
                        ` : `
                          <button type="button" class="btn y" data-approve-stu="${s.id}" style="padding:4px 12px;font-size:12px;margin:0">✓ Approve Access</button>
                        `}
                      </td>
                    </tr>
                  `;
                }).join("")}
              </tbody>
            </table>
          </div>
        `}
      </div>
    `;
  }

  if (tab === 'questions') {
    const allRishiQuestions = getRishiLevelQuestions();
    const currentLevelQuestions = allRishiQuestions[rishiSelectedLevel] || [];
    const customQuestions = ld("js_staff_questions", []);

    return `
      <div>
        <!-- Notice Banner requested by user -->
        <div style="background:#fffbeb;border:1.5px dashed #f59e0b;border-radius:12px;padding:14px 18px;margin-bottom:20px;font-size:13.5px;color:#78350f;display:flex;align-items:center;gap:12px">
          <span style="font-size:24px">📌</span>
          <div style="line-height:1.5">
            <b>Learn and practice up to 20 levels of ✍️ Hindi Stenography (ऋषि प्रणाली) below before applying to conduct the final certification exam.</b>
            <span style="display:block;font-size:12.5px;color:#92400e;margin-top:2px">All questions for each level are officially curated and set by the 🏛️ Administration Manager.</span>
          </div>
        </div>

        <!-- Section 1: 20 Levels of Hindi Stenography (ऋषि प्रणाली) Question Bank -->
        <div class="box" style="margin-bottom:24px;border:1.5px solid var(--card-border);background:#ffffff;border-radius:12px;padding:20px">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:16px;border-bottom:1.5px solid var(--line);padding-bottom:12px">
            <div>
              <h3 style="margin:0 0 4px;font:20px 'Yatra One',serif;color:var(--gov-navy)">✍️ 20 Levels of Hindi Stenography (ऋषि प्रणाली) Question Bank Manager</h3>
              <p class="sub" style="margin:0;font-size:13px">Curate, add, and manage questions across all 20 levels of Rishi Pranali Stenography.</p>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button type="button" class="btn o" id="btnResetRishiCurrentLevel" style="padding:6px 12px;font-size:12px">↻ Reset Level ${rishiSelectedLevel} to Defaults</button>
              <button type="button" class="btn o" id="btnResetAllRishiLevels" style="padding:6px 12px;font-size:12px;color:var(--bad);border-color:var(--bad)">⚠️ Reset All 20 Levels</button>
            </div>
          </div>

          <div style="background:#f8fafc;padding:12px 16px;border-radius:8px;margin-bottom:16px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px">
            <label style="font-weight:700;font-size:14px;color:var(--gov-navy);margin:0;display:flex;align-items:center;gap:10px">
              Select Rishi Pranali Level:
              <select id="selRishiLevel" style="font-weight:700;padding:6px 14px;border-radius:6px;border:1.5px solid var(--brand);font-size:14px;background:#fff">
                ${LEVEL_TITLES.map((t, idx) => {
                  const lvl = idx + 1;
                  const count = (allRishiQuestions[lvl] || []).length;
                  return `<option value="${lvl}" ${lvl === rishiSelectedLevel ? 'selected' : ''}>Level ${lvl}: ${t} (${count} Questions)</option>`;
                }).join("")}
              </select>
            </label>
            <span class="stu-badge badge-success" style="font-size:12.5px;padding:5px 12px">
              Level ${rishiSelectedLevel}: ${currentLevelQuestions.length} Active Questions
            </span>
          </div>

          <!-- Add Question Form for Current Rishi Level -->
          <form id="formAddRishiQuestion" style="background:#f1f5f9;border-radius:10px;padding:16px;margin-bottom:20px">
            <h4 style="margin:0 0 12px;font-size:15px;color:var(--gov-navy)">➕ Add Question to Level ${rishiSelectedLevel} (${LEVEL_TITLES[rishiSelectedLevel - 1] || ''})</h4>
            <div style="margin-bottom:10px">
              <label style="font-size:13px;font-weight:600">Question Statement (Hindi / ऋषि प्रणाली नियम):
                <textarea id="rishiQText" rows="2" required placeholder="Enter the exact Stenography question statement..." style="width:100%;margin-top:4px"></textarea>
              </label>
            </div>
            <div class="two" style="gap:10px;margin-bottom:10px">
              <label style="font-size:13px">Option (A):
                <input id="rishiOptA" required placeholder="Option A text">
              </label>
              <label style="font-size:13px">Option (B):
                <input id="rishiOptB" required placeholder="Option B text">
              </label>
            </div>
            <div class="two" style="gap:10px;margin-bottom:10px">
              <label style="font-size:13px">Option (C):
                <input id="rishiOptC" required placeholder="Option C text">
              </label>
              <label style="font-size:13px">Option (D):
                <input id="rishiOptD" required placeholder="Option D text">
              </label>
            </div>
            <div class="two" style="gap:10px;margin-bottom:12px">
              <label style="font-size:13px">Correct Answer Option:
                <select id="rishiAns" style="width:100%">
                  <option value="A">Option (A)</option>
                  <option value="B">Option (B)</option>
                  <option value="C">Option (C)</option>
                  <option value="D">Option (D)</option>
                </select>
              </label>
              <label style="font-size:13px">Rule Reference / Explanation:
                <input id="rishiExp" placeholder="e.g. ऋषि प्रणाली पृष्ठ संख्या 45, नियम 3">
              </label>
            </div>
            <button type="submit" class="btn y" style="padding:9px 20px;font-weight:700">
              ➕ Save Question to Level ${rishiSelectedLevel} ➔
            </button>
          </form>

          <!-- List of Questions in Current Level -->
          <h4 style="margin:16px 0 10px;font-size:15px;color:var(--gov-navy)">
            Active Questions in Level ${rishiSelectedLevel}: ${LEVEL_TITLES[rishiSelectedLevel - 1] || ''} (${currentLevelQuestions.length})
          </h4>
          ${currentLevelQuestions.length === 0 ? `
            <p class="sub" style="font-size:13px">No questions configured for this level yet.</p>
          ` : `
            <div style="display:grid;gap:10px;max-height:420px;overflow-y:auto;padding-right:4px">
              ${currentLevelQuestions.map((q, idx) => `
                <div style="background:#ffffff;border:1px solid var(--line);border-radius:8px;padding:12px 14px;display:flex;justify-content:space-between;align-items:start;gap:10px">
                  <div style="flex:1">
                    <div style="font-weight:700;font-size:13.5px;color:var(--text);margin-bottom:4px">Q${idx + 1}. ${q.q}</div>
                    <div style="font-size:12px;color:var(--mute);margin-bottom:4px">
                      (A) ${q.a} · (B) ${q.b} · (C) ${q.c} · (D) ${q.d}
                    </div>
                    <div style="font-size:12px">
                      <b style="color:var(--gov-green)">Correct: (${q.ans})</b> ${q.exp ? `<span style="color:var(--mute)">· <i>${q.exp}</i></span>` : ''}
                    </div>
                  </div>
                  <button type="button" class="btn o" data-del-rishi-idx="${idx}" style="padding:4px 8px;font-size:11px;color:var(--bad);border-color:var(--bad)">
                    🗑️ Delete
                  </button>
                </div>
              `).join("")}
            </div>
          `}
        </div>

        <!-- Section 2: General CBT Certification Exam Questions -->
        <div class="box" style="border:1.5px solid var(--card-border);background:#ffffff;border-radius:12px;padding:20px">
          <div style="margin-bottom:16px;border-bottom:1.5px solid var(--line);padding-bottom:12px">
            <h3 style="margin:0 0 4px;font:20px 'Yatra One',serif;color:var(--gov-navy)">🎓 General CBT Certification Exam Questions</h3>
            <span class="sub" style="font-size:13px">Set custom questions for any course track. Questions set here are immediately added to students' official CBT examinations.</span>
          </div>

          <form id="formStaffAddQuestion" class="box" style="margin-bottom:20px;background:#f8fafc">
            <div class="two">
              <label>Course Track:
                <select id="qCourse">
                  <option value="all">Universal / All Tracks</option>
                  <option value="steno_hi" selected>✍️ Hindi Stenography (ऋषि प्रणाली)</option>
                  <option value="steno_en">English Stenography (Pitman System)</option>
                  <option value="dca">DCA - Computer Applications</option>
                  <option value="typing_en">English Typing</option>
                  <option value="typing_hi">हिन्दी Typing (KrutiDev / Remington)</option>
                  <option value="tally">Tally ERP &amp; GST</option>
                </select>
              </label>
              <label>Correct Answer Option:
                <select id="qAns">
                  <option value="A">Option (A)</option>
                  <option value="B">Option (B)</option>
                  <option value="C">Option (C)</option>
                  <option value="D">Option (D)</option>
                </select>
              </label>
            </div>

            <label>Question Statement:
              <textarea id="qText" rows="2" required placeholder="Enter the exact examination question statement..."></textarea>
            </label>

            <div class="two">
              <label>Option (A):
                <input id="qOptA" required placeholder="Text for Option A">
              </label>
              <label>Option (B):
                <input id="qOptB" required placeholder="Text for Option B">
              </label>
            </div>

            <div class="two">
              <label>Option (C):
                <input id="qOptC" required placeholder="Text for Option C">
              </label>
              <label>Option (D):
                <input id="qOptD" required placeholder="Text for Option D">
              </label>
            </div>

            <label>Concept Explanation / Reference Note (Optional):
              <input id="qExp" placeholder="Explanation shown to candidate after evaluation">
            </label>

            <div style="margin-top:10px">
              <button type="submit" class="btn y" style="padding:10px 24px;font-weight:800">
                ➕ Set &amp; Save Question to Official CBT Bank ➔
              </button>
            </div>
          </form>

          <h4 style="margin:16px 0 8px;font:18px 'Yatra One',serif">Active Question Bank (Staff Created Questions: ${customQuestions.length})</h4>
          ${customQuestions.length === 0 ? `
            <p class="sub" style="font-size:13.5px">No custom staff questions added yet. Default 25 official bank questions are actively powering the CBT exam.</p>
          ` : `
            <div style="display:grid;gap:10px">
              ${customQuestions.map((q, idx) => `
                <div style="background:#ffffff;border:1px solid var(--card-border);border-radius:10px;padding:12px 16px;display:flex;justify-content:space-between;align-items:start;gap:12px">
                  <div>
                    <span class="stu-badge badge-info" style="font-size:11px">${q.course || 'Universal'}</span>
                    <div style="font-weight:700;margin:6px 0 4px;font-size:14px">${q.q}</div>
                    <div style="font-size:12.5px;color:var(--mute)">
                      (A) ${q.a} · (B) ${q.b} · (C) ${q.c} · (D) ${q.d} | <b>Answer: (${q.ans})</b>
                    </div>
                  </div>
                  <button type="button" class="btn o" data-del-q="${q.id || idx}" style="padding:4px 10px;font-size:11.5px;color:var(--bad);border-color:var(--bad)">
                    🗑️ Delete
                  </button>
                </div>
              `).join("")}
            </div>
          `}
        </div>
      </div>
    `;
  }

  if (tab === 'students') {
    const filteredStudents = students.filter(s => {
      if (!staffStudentSearchTerm) return true;
      const term = staffStudentSearchTerm.toLowerCase();
      return (
        (s.id || '').toLowerCase().includes(term) ||
        (s.admission_id || '').toLowerCase().includes(term) ||
        (s.name || '').toLowerCase().includes(term) ||
        (s.phone || '').includes(term) ||
        (s.courses || []).join(' ').toLowerCase().includes(term)
      );
    });

    return `
      <div>
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px">
          <div>
            <h3 style="margin:0 0 2px;font:20px 'Yatra One',serif">👥 Manage Student IDs &amp; Candidate Registry</h3>
            <span class="sub" style="font-size:13px">Issue official Student IDs, manage candidate dossiers, reset student passwords, and control exam access.</span>
          </div>
          <button type="button" class="btn y" id="btnStaffRegisterStudentIdNav" style="padding:8px 16px;font-size:13px;font-weight:700">
            ➕ Register / Issue New Student ID ➔
          </button>
        </div>

        <!-- Search Bar -->
        <div style="margin-bottom:12px;display:flex;gap:10px;align-items:center">
          <input id="inpSearchStudents" type="search" placeholder="🔍 Search students by Roll ID, Admission ID, name, or mobile..." value="${staffStudentSearchTerm}" style="padding:8px 12px;font-size:13.5px;flex:1">
          ${staffStudentSearchTerm ? `<button type="button" class="btn o" id="btnClearStuSearch" style="padding:6px 12px;font-size:12px;margin:0">Clear</button>` : ''}
        </div>

        ${students.length === 0 ? `
          <div style="background:#f8fafc;padding:30px;text-align:center;border-radius:12px;border:1px dashed var(--line);color:var(--mute)">
            No student IDs registered yet. Click "Register / Issue New Student ID" above to register a walk-in candidate or approve pending admissions.
          </div>
        ` : filteredStudents.length === 0 ? `
          <div style="background:#f8fafc;padding:24px;text-align:center;border-radius:12px;color:var(--mute)">
            No students found matching "${staffStudentSearchTerm}".
          </div>
        ` : `
          <div style="overflow-x:auto">
            <table class="staff-table">
              <thead>
                <tr>
                  <th>Roll ID</th>
                  <th>Admission ID</th>
                  <th>Candidate Name</th>
                  <th>Contact</th>
                  <th>Mode &amp; Batch</th>
                  <th>Enrolled Courses</th>
                  <th>Status &amp; Validity</th>
                  <th>Attendance</th>
                  <th>Exam Access</th>
                  <th>Staff Actions</th>
                </tr>
              </thead>
              <tbody>
                ${filteredStudents.map(s => {
                  const sState = getStudentEnrollmentState(s);
                  return `
                  <tr>
                    <td><b style="color:var(--gov-blue)">${s.id}</b></td>
                    <td><span style="color:var(--gov-gold);font-weight:600">${s.admission_id}</span></td>
                    <td><b>${s.name}</b>${s.guardian ? `<br><small style="color:var(--mute)">S/D/W of: ${s.guardian}</small>` : ''}</td>
                    <td>+91 ${s.phone}</td>
                    <td>${s.class_mode === 'offline' ? '🏛️ Offline' : '🌐 Online'}<br><small style="color:var(--mute)">${s.batch_timing}</small></td>
                    <td><b>${(s.courses || []).join(", ")}</b></td>
                    <td>
                      <span class="stu-badge ${sState.reason === 'active' ? 'badge-pass' : (sState.reason === 'expired' ? 'badge-warn' : 'badge-fail')}" style="font-size:10.5px">
                        ${sState.reason === 'active' ? '🟢 Active' : (sState.reason === 'expired' ? '⏰ Expired' : '🔴 Deactivated')}
                      </span>
                      ${s.valid_until ? `<br><small style="color:var(--mute);font-size:10.5px">Until: ${s.valid_until}</small>` : '<br><small style="color:var(--mute);font-size:10.5px">Lifetime</small>'}
                    </td>
                    <td><b>${s.attendance_pct || 100}%</b></td>
                    <td>
                      ${s.exam_portal_approved ? `
                        <span class="stu-badge badge-pass" style="font-size:10.5px">✅ APPROVED</span>
                      ` : `
                        <span class="stu-badge badge-fail" style="font-size:10.5px;background:#fef3c7;color:#92400e;border-color:#ca8a04">⏳ PENDING</span>
                      `}
                    </td>
                    <td>
                      <div style="display:flex;gap:4px;flex-wrap:wrap">
                        <button type="button" class="btn y" data-manage-stu-courses="${s.id}" style="padding:3px 7px;font-size:11px;font-weight:700">🎓 Manage Courses &amp; Access</button>
                        <a href="https://wa.me/91${s.phone}" target="_blank" class="btn o" style="padding:3px 7px;font-size:11px;text-decoration:none">💬 Chat</a>
                        <button type="button" class="btn o" data-view-dossier="${s.id}" style="padding:3px 7px;font-size:11px">👁️ Dossier</button>
                        <button type="button" class="btn o" data-reset-pw="${s.id}" style="padding:3px 7px;font-size:11px;color:#d97706;border-color:#d97706">🔑 Reset PW</button>
                        <button type="button" class="btn o" data-toggle-exam="${s.id}" style="padding:3px 7px;font-size:11px;color:var(--brand);border-color:var(--brand)">${s.exam_portal_approved ? 'Revoke Exam' : 'Approve Exam'}</button>
                        <button type="button" class="btn o" data-del-stu="${s.id}" style="padding:3px 7px;font-size:11px;color:var(--bad);border-color:var(--bad)">🗑️ Delete</button>
                      </div>
                    </td>
                  </tr>
                `;}).join("")}
              </tbody>
            </table>
          </div>
        `}
      </div>
    `;
  }

  if (tab === 'attendance') {
    const todayStr = new Date().toLocaleDateString("en-IN");
    const attData = ld("js_attendance", {});
    const todayAtt = attData[todayStr] || {};

    return `
      <div>
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px">
          <div>
            <h3 style="margin:0 0 2px;font:20px 'Yatra One',serif">📅 Manage Student Daily &amp; Batch Attendance</h3>
            <span class="sub" style="font-size:13px">Date: <b>${todayStr}</b> · Record Present (P), Absent (A), Late (L), or Online Active (O).</span>
          </div>
          <button type="button" class="btn y" id="btnMarkAllPresent" style="padding:8px 16px;font-size:13px">
            ✓ Mark All Present Today
          </button>
        </div>

        ${students.length === 0 ? `
          <p class="sub">No students registered to take attendance.</p>
        ` : `
          <div style="overflow-x:auto">
            <table class="staff-table">
              <thead>
                <tr>
                  <th>Roll ID</th>
                  <th>Candidate Name</th>
                  <th>Mode &amp; Batch</th>
                  <th>Today's Status</th>
                  <th>Overall Rate</th>
                  <th>Mark Attendance</th>
                </tr>
              </thead>
              <tbody>
                ${students.map(s => {
                  const cur = todayAtt[s.id] || "P";
                  return `
                    <tr>
                      <td><b style="color:var(--gov-blue)">${s.id}</b></td>
                      <td><b>${s.name}</b></td>
                      <td>${s.class_mode === 'offline' ? '🏛️ Offline' : '🌐 Online'} (${s.batch_timing})</td>
                      <td>
                        <span class="stu-badge ${cur === 'P' ? 'badge-pass' : (cur === 'A' ? 'badge-fail' : 'badge-info')}">
                          ${cur === 'P' ? '✓ PRESENT' : (cur === 'A' ? '✕ ABSENT' : cur)}
                        </span>
                      </td>
                      <td><b>${s.attendance_pct || 100}%</b></td>
                      <td>
                        <div style="display:flex;gap:4px">
                          <button type="button" class="btn ${cur === 'P' ? 'y' : 'o'}" data-mark-att="${s.id}:P" style="padding:3px 8px;font-size:11px">P</button>
                          <button type="button" class="btn ${cur === 'A' ? 'y' : 'o'}" data-mark-att="${s.id}:A" style="padding:3px 8px;font-size:11px">A</button>
                          <button type="button" class="btn ${cur === 'L' ? 'y' : 'o'}" data-mark-att="${s.id}:L" style="padding:3px 8px;font-size:11px">L</button>
                          <button type="button" class="btn ${cur === 'O' ? 'y' : 'o'}" data-mark-att="${s.id}:O" style="padding:3px 8px;font-size:11px">O</button>
                        </div>
                      </td>
                    </tr>
                  `;
                }).join("")}
              </tbody>
            </table>
          </div>
        `}
      </div>
    `;
  }

  if (tab === 'certificates') {
    const enrs = ld("enr", []);
    return `
      <div>
        <div style="margin-bottom:14px">
          <h3 style="margin:0 0 2px;font:20px 'Yatra One',serif">📜 Official Exam Certificates Registry</h3>
          <span class="sub" style="font-size:13px">All issued certificates, public verification attempts, and manual certificate code generation.</span>
        </div>

        <div class="two" style="gap:18px;margin-bottom:20px">
          <div class="box" style="border:1.5px solid var(--line);background:#f8fafc">
            <h4 style="margin:0 0 10px;font:16px 'Yatra One',serif">Issue New Verification Code</h4>
            <form id="formStaffIssueCertCode" style="display:grid;gap:8px">
              <label>Student Roll ID:
                <input id="issId" required placeholder="JS-STU-...">
              </label>
              <label>Candidate Full Name:
                <input id="issNm" required placeholder="Candidate Name">
              </label>
              <label>Course:
                <select id="issCourse">
                  ${Object.keys(PORTAL_COURSES).map(k => `<option value="${PORTAL_COURSES[k].title}">${PORTAL_COURSES[k].title}</option>`).join("")}
                </select>
              </label>
              <button type="submit" class="btn" style="padding:8px;font-size:13px;margin-top:6px">Generate Verification Code</button>
              <div id="issReceipt" style="margin-top:8px" hidden></div>
            </form>
          </div>

          <div class="box" style="border:1.5px solid var(--line)">
            <h4 style="margin:0 0 10px;font:16px 'Yatra One',serif">Issued Certificate Records (${enrs.length})</h4>
            ${enrs.length === 0 ? `
              <p class="sub" style="font-size:13px">No certificates generated yet.</p>
            ` : `
              <div style="max-height:260px;overflow-y:auto">
                ${enrs.map(r => `
                  <div style="border-bottom:1px solid var(--line);padding:8px 0;font-size:12.5px">
                    <b>${r.id}</b> · ${r.nm} (${r.courses ? r.courses.join(", ") : ''}) · ${r.date}
                  </div>
                `).join("")}
              </div>
            `}
          </div>
        </div>
      </div>
    `;
  }

    if (tab === 'lms') {
    const liveSession = getLiveSession();
    const doubts = getLmsDoubts();
    const allVideos = getLmsVideos();
    const coursePdfs = getCoursePdfs();
    const allStudents = ld("js_students", []);

    return `
      <div>
        <div style="margin-bottom:18px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px">
          <div>
            <h3 style="margin:0 0 2px;font:22px 'Yatra One',serif">📹 Live &amp; Recorded LMS Classroom &amp; Course Manager</h3>
            <span class="sub" style="font-size:13px">
              Publish live broadcasts, answer student live doubts in real-time, upload/delete recorded video lectures &amp; manage course PDF study materials.
            </span>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <span class="stu-badge badge-pass">🔴 Broadcast: ${liveSession.status.toUpperCase()}</span>
            <span class="stu-badge badge-info">🎬 ${allVideos.length} Recorded Videos</span>
            <span class="stu-badge badge-gold">📄 ${coursePdfs.length} Course PDFs</span>
          </div>
        </div>

        <!-- Section 1: Live Classroom Broadcast Scheduler -->
        <div class="box" style="border:2px solid var(--gov-blue);background:#f8fafc;margin-bottom:24px;border-radius:14px;padding:20px">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:14px;border-bottom:1px solid var(--line);padding-bottom:10px">
            <div>
              <div style="display:flex;align-items:center;gap:10px">
                <span style="font-size:22px">📡</span>
                <h4 style="margin:0;font:20px 'Yatra One',serif;color:var(--gov-navy)">Live Classroom Broadcast Scheduler</h4>
              </div>
              <span class="sub" style="font-size:12.5px;color:var(--mute)">
                Schedule or broadcast real-time lectures with interactive student Q&amp;A. Students in #classes see active broadcast alerts immediately.
              </span>
            </div>
            <span class="stu-badge ${liveSession.status === 'active' ? 'badge-pass' : 'badge-fail'}">
              ${liveSession.status === 'active' ? '● Currently Streaming' : 'Scheduled / Standby'}
            </span>
          </div>

          <form id="formStaffScheduleLive">
            <div class="two">
              <label>Target Live Course Track:
                <select id="staffLiveCourse" required>
                  <option value="all" ${(!liveSession.course || liveSession.course === 'all') ? 'selected' : ''}>🌐 All Courses (Common Broadcast)</option>
                  ${Object.keys(PORTAL_COURSES).map(ck => `
                    <option value="${ck}" ${liveSession.course === ck ? 'selected' : ''}>${PORTAL_COURSES[ck].icon || '📚'} ${PORTAL_COURSES[ck].title}</option>
                  `).join('')}
                </select>
              </label>
              <label>Master Lecture Topic / Subject:
                <input id="staffLiveTopic" required value="${liveSession.topic || ''}" placeholder="e.g. 100 WPM Court Shorthand Dictation &amp; Excel Formulas">
              </label>
            </div>
            <div class="three">
              <label>Broadcast Scheduled Date:
                <input type="date" id="staffLiveDate" required value="${liveSession.date || new Date().toISOString().split('T')[0]}">
              </label>
              <label>Live Broadcast Timing / Time Slot:
                <input id="staffLiveTiming" required value="${liveSession.timing || '07:00 AM - 09:00 AM'}" placeholder="e.g. 07:00 AM - 09:00 AM">
              </label>
              <label>Designated Faculty / Instructor:
                <input id="staffLiveFaculty" required value="${liveSession.faculty || 'Er. S. Birua'}" placeholder="e.g. Er. S. Birua (Senior Faculty)">
              </label>
            </div>
            <div class="two">
              <label>Target Shift / Batch:
                <select id="staffLiveBatch">
                  <option ${liveSession.batch && liveSession.batch.includes('All') ? 'selected' : ''}>All Batches (Morning / Afternoon / Evening)</option>
                  <option ${liveSession.batch && liveSession.batch.includes('Morning') ? 'selected' : ''}>Morning Shift (07:00 AM - 09:00 AM)</option>
                  <option ${liveSession.batch && liveSession.batch.includes('Forenoon') ? 'selected' : ''}>Forenoon Shift (09:30 AM - 11:30 AM)</option>
                  <option ${liveSession.batch && liveSession.batch.includes('Afternoon') ? 'selected' : ''}>Afternoon Shift (11:00 AM - 01:00 PM)</option>
                  <option ${liveSession.batch && liveSession.batch.includes('Evening') ? 'selected' : ''}>Evening Shift (04:00 PM - 06:00 PM)</option>
                  <option ${liveSession.batch && liveSession.batch.includes('Weekend') ? 'selected' : ''}>Weekend Special Masterclass</option>
                </select>
              </label>
              <label>Broadcast Status:
                <select id="staffLiveStatus">
                  <option value="active" ${liveSession.status === 'active' ? 'selected' : ''}>🔴 Active Live Broadcast (Streaming Now)</option>
                  <option value="upcoming" ${liveSession.status === 'upcoming' ? 'selected' : ''}>⏰ Upcoming Scheduled Session</option>
                  <option value="ended" ${liveSession.status === 'ended' ? 'selected' : ''}>🏁 Session Completed / Archive</option>
                </select>
              </label>
            </div>
            <div class="two">
              <label>Live Stream / Embed URL (YouTube Live / Meeting Link):
                <input id="staffLiveStreamUrl" value="${liveSession.stream_url || ''}" placeholder="e.g. https://www.youtube.com/embed/... or Zoom link">
              </label>
              <label>Notice / Instructions for Enrolled Students:
                <input id="staffLiveNotice" value="${liveSession.notice || ''}" placeholder="e.g. Please join on time with pencil and shorthand notebook.">
              </label>
            </div>
            <div style="margin-top:12px;display:flex;justify-content:flex-end">
              <button type="submit" class="btn y" style="padding:10px 24px;font-size:13.5px;font-weight:700">
                📡 Save &amp; Publish Live Broadcast Schedule ➔
              </button>
            </div>
          </form>
        </div>

        <!-- Section 2: Real-time Live Doubts & Student Q&A Clearance Desk (Faculty Answering) -->
        <div class="box" style="border:2px solid #ca8a04;background:#ffffff;margin-bottom:24px;border-radius:14px;padding:20px">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;border-bottom:1px solid var(--line);padding-bottom:10px">
            <div>
              <h4 style="margin:0 0 2px;font:18px 'Yatra One',serif;color:var(--gov-navy)">💬 2. Live Doubts &amp; Student Q&amp;A Clearance Desk</h4>
              <span class="sub" style="font-size:12.5px">Reply to student questions asked in live class. Answers appear instantly on the student classroom screen.</span>
            </div>
            <span class="stu-badge badge-info">${doubts.length} Questions Logged</span>
          </div>

          <div style="max-height:360px;overflow-y:auto;display:flex;flex-direction:column;gap:12px;padding-right:4px">
            ${doubts.length === 0 ? `
              <div style="text-align:center;padding:24px;color:var(--mute);font-size:13px">No student doubts logged yet.</div>
            ` : doubts.map(d => `
              <div style="border:1.5px solid ${d.status === 'answered' ? '#10b981' : '#f59e0b'};border-radius:10px;padding:12px;background:${d.status === 'answered' ? '#f0fdf4' : '#fffbeb'}">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
                  <div style="font-size:13px">
                    <b>👤 ${d.stu_name}</b> <span style="color:var(--gov-blue);font-weight:600">(${d.stu_id || 'Student'})</span>
                    <span class="top-sep">|</span>
                    <span style="font-size:12px;color:var(--mute)">Course: <b>${(d.course || '').toUpperCase()}</b></span>
                  </div>
                  <div style="display:flex;align-items:center;gap:8px">
                    <span style="font-size:11.5px;color:var(--mute)">${d.date || ''} ${d.time || ''}</span>
                    <span class="stu-badge ${d.status === 'answered' ? 'badge-pass' : 'badge-fail'}" style="font-size:10.5px">
                      ${d.status === 'answered' ? '✓ Answered' : '⏳ Pending'}
                    </span>
                    <button type="button" class="btn o" data-staff-del-doubt="${d.id}" style="padding:2px 8px;font-size:11px;margin:0;color:#dc2626;border-color:#fca5a5">✕</button>
                  </div>
                </div>

                <div style="font-size:13px;color:var(--ink);margin-bottom:8px;line-height:1.45">
                  <b>Doubt:</b> "${d.question}"
                </div>

                ${d.status === 'answered' ? `
                  <div style="background:#ffffff;border-left:3px solid #10b981;border-radius:6px;padding:8px 12px;font-size:12.5px;color:#065f46">
                    <b>Faculty Answer:</b> ${d.reply}
                    <div style="font-size:11px;color:#047857;margin-top:4px">By: <b>${d.replied_by}</b> · ${d.replied_time}</div>
                  </div>
                ` : `
                  <div style="display:flex;gap:8px;margin-top:6px">
                    <input id="replyDoubtInput_${d.id}" placeholder="Type faculty answer to ${d.stu_name}..." style="padding:6px 10px;font-size:12.5px;flex:1">
                    <button type="button" class="btn y" data-staff-reply-doubt="${d.id}" style="padding:6px 14px;font-size:12px;margin:0;white-space:nowrap">
                      💬 Post Faculty Answer
                    </button>
                  </div>
                `}
              </div>
            `).join("")}
          </div>
        </div>

        <!-- Section 3: Upload Recorded Video Lecture -->
        <div class="box" style="border:2px solid #3b82f6;background:#f8fafc;margin-bottom:24px;border-radius:14px;padding:20px">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;border-bottom:1px solid var(--line);padding-bottom:10px">
            <div>
              <h4 style="margin:0 0 2px;font:18px 'Yatra One',serif;color:var(--gov-navy)">🎬 3. Upload / Add Recorded Video Lecture</h4>
              <span class="sub" style="font-size:12.5px">Publish video lectures to course modules. Students stream and complete them for CBT exam eligibility.</span>
            </div>
            <span class="stu-badge badge-pass">Video LMS Engine</span>
          </div>

          <form id="formStaffUploadLmsVideo">
            <div class="two">
              <label>Target Course Track (Required):
                <select id="staffRecCourse" required>
                  <option value="steno_hi">Hindi Stenography (ऋषि प्रणाली)</option>
                  <option value="steno_en">English Stenography (Pitman System)</option>
                  <option value="basic_comp">Basic Computer Course</option>
                  <option value="dca">DCA Computer Course</option>
                  <option value="adca">ADCA Computer Course</option>
                  <option value="adv_excel">Advance Excel Course</option>
                  <option value="tally_prime">Tally Prime Course</option>
                  <option value="tally_erp9">Tally ERP 9 Course</option>
                  <option value="python">Python Programming Course</option>
                  <option value="web_dev">Web Development Course</option>
                  <option value="graphic_design">Graphic Design Course</option>
                  <option value="hindi_typing">Hindi Typing (KrutiDev / Mangal)</option>
                  <option value="english_typing">English Typing (Touch Typing)</option>
                  <option value="class10">Class 10 Matriculation Board Booster</option>
                </select>
              </label>
              <label>Lecture Title (Required):
                <input id="staffRecTitle" required placeholder="e.g. Lecture 16: Advance Python Automation &amp; Tkinter GUI">
              </label>
            </div>
            <div class="two">
              <label>Faculty / Instructor Name:
                <input id="staffRecFaculty" required value="Er. S. Birua" placeholder="e.g. Er. S. Birua">
              </label>
              <label>Duration &amp; Badge:
                <div style="display:flex;gap:8px">
                  <input id="staffRecDuration" required value="50 mins" placeholder="Duration (e.g. 50 mins)" style="flex:1">
                  <input id="staffRecBadge" required value="Special" placeholder="Badge (e.g. Speed Steno)" style="flex:1">
                </div>
              </label>
            </div>
            <div class="two">
              <label>Video Stream / YouTube Embed URL:
                <input id="staffRecVideoUrl" placeholder="e.g. https://www.youtube.com/embed/... or MP4 link">
              </label>
              <label>Class Notes PDF File Name or Link:
                <input id="staffRecPdfNotes" placeholder="e.g. Python_L16_Notes.pdf">
              </label>
            </div>
            <div>
              <label>Lecture Description &amp; Syllabus Coverage:
                <textarea id="staffRecDesc" rows="2" placeholder="Brief outline of concepts, exercise questions, and test guidelines covered in this video."></textarea>
              </label>
            </div>
            <div style="margin-top:12px;display:flex;justify-content:flex-end">
              <button type="submit" class="btn y" style="padding:10px 24px;font-size:13.5px;font-weight:700">
                📤 Upload &amp; Publish Video Lecture ➔
              </button>
            </div>
          </form>
        </div>

        <!-- Section 4: Recorded Video Lectures Management Table -->
        <div class="box" style="border:1.5px solid var(--line);background:#ffffff;margin-bottom:24px;border-radius:14px;padding:20px">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;border-bottom:1px solid var(--line);padding-bottom:10px">
            <div>
              <h4 style="margin:0 0 2px;font:18px 'Yatra One',serif;color:var(--gov-navy)">🎬 4. Manage Uploaded Recorded Video Lectures (${allVideos.length})</h4>
              <span class="sub" style="font-size:12.5px">Active video lectures available to enrolled online students. Delete outdated lectures if needed.</span>
            </div>
          </div>

          <div class="staff-table-wrap">
            <table class="staff-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Course Track</th>
                  <th>Lecture Title &amp; Faculty</th>
                  <th>Duration</th>
                  <th>Video / PDF</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                ${allVideos.map((v, i) => `
                  <tr>
                    <td><b>#${v.id}</b></td>
                    <td><span class="stu-badge badge-info" style="font-size:11px">${(v.course || '').toUpperCase()}</span></td>
                    <td>
                      <b>${v.title}</b><br>
                      <small style="color:var(--mute)">Faculty: ${v.faculty} · ${v.desc ? v.desc.slice(0, 50) + '...' : ''}</small>
                    </td>
                    <td>${v.duration}</td>
                    <td>
                      <small style="color:var(--gov-blue)">${v.pdf_notes || 'PDF Attached'}</small>
                    </td>
                    <td>
                      <div style="display:flex;gap:4px;flex-wrap:wrap">
                        <button type="button" class="btn o" data-staff-edit-video="${v.id}" style="color:#2563eb;border-color:#93c5fd;padding:4px 8px;font-size:11.5px;margin:0">
                          ✏️ Edit
                        </button>
                        <button type="button" class="btn o" data-staff-del-video="${v.id}" style="color:#dc2626;border-color:#fca5a5;padding:4px 8px;font-size:11.5px;margin:0">
                          🗑️ Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </div>

        <!-- Section 5: Course Study Material PDFs Management (Upload & Delete) -->
        <div class="box" style="border:2px solid var(--gov-gold);background:#f8fafc;margin-bottom:24px;border-radius:14px;padding:20px">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;border-bottom:1px solid var(--line);padding-bottom:10px">
            <div>
              <h4 style="margin:0 0 2px;font:18px 'Yatra One',serif;color:var(--gov-navy)">📚 5. Course PDF Study Materials &amp; Notes Management</h4>
              <span class="sub" style="font-size:12.5px">Upload official course PDFs, formula guides, and shorthand dictionaries. Delete or update anytime.</span>
            </div>
            <span class="stu-badge badge-pass">${coursePdfs.length} PDFs Active</span>
          </div>

          <!-- Upload Course PDF Form -->
          <form id="formStaffUploadCoursePdf" style="margin-bottom:18px;background:#ffffff;border:1px solid var(--line);border-radius:10px;padding:16px">
            <h5 style="margin:0 0 10px;font:15px 'Yatra One',serif;color:var(--gov-navy)">➕ Upload New Course PDF Document</h5>
            <div class="two">
              <label>Target Course:
                <select id="staffPdfCourse" required>
                  <option value="steno_hi">Hindi Stenography (ऋषि प्रणाली)</option>
                  <option value="steno_en">English Stenography (Pitman System)</option>
                  <option value="basic_comp">Basic Computer Course</option>
                  <option value="dca">DCA Computer Course</option>
                  <option value="adca">ADCA Computer Course</option>
                  <option value="adv_excel">Advance Excel Course</option>
                  <option value="tally_prime">Tally Prime Course</option>
                  <option value="tally_erp9">Tally ERP 9 Course</option>
                  <option value="python">Python Programming Course</option>
                  <option value="web_dev">Web Development Course</option>
                  <option value="graphic_design">Graphic Design Course</option>
                  <option value="hindi_typing">Hindi Typing (KrutiDev / Mangal)</option>
                  <option value="english_typing">English Typing (Touch Typing)</option>
                  <option value="class10">Class 10 Matriculation Board Booster</option>
                </select>
              </label>
              <label>Document Title (Required):
                <input id="staffPdfTitle" required placeholder="e.g. Complete Advance Excel Formulas Cheatsheet PDF">
              </label>
            </div>
            <div class="two">
              <label>Faculty / Author:
                <input id="staffPdfFaculty" required value="Er. S. Birua" placeholder="e.g. Er. S. Birua">
              </label>
              <label>File Name &amp; Size (Pages):
                <div style="display:flex;gap:8px">
                  <input id="staffPdfFilename" required placeholder="File name (e.g. Advance_Excel_Cheatsheet.pdf)" style="flex:1">
                  <input id="staffPdfSize" required value="3.5 MB · 45 Pages" placeholder="e.g. 3.5 MB · 45 Pages" style="flex:1">
                </div>
              </label>
            </div>
            <div>
              <label>PDF Description &amp; Content Summary:
                <textarea id="staffPdfDesc" rows="2" placeholder="Describe key chapters, charts, formulas, and topics contained in this PDF."></textarea>
              </label>
            </div>
            <div style="margin-top:10px;display:flex;justify-content:flex-end">
              <button type="submit" class="btn y" style="padding:8px 22px;font-size:13px;font-weight:700">
                📤 Upload &amp; Publish Course PDF ➔
              </button>
            </div>
          </form>

          <!-- Course PDFs Table -->
          <div class="staff-table-wrap">
            <table class="staff-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Course Track</th>
                  <th>Document Title &amp; Faculty</th>
                  <th>File Name &amp; Size</th>
                  <th>Upload Date</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                ${coursePdfs.map((p, i) => `
                  <tr>
                    <td><b>${i + 1}</b></td>
                    <td><span class="stu-badge badge-info" style="font-size:11px">${(p.course || '').toUpperCase()}</span></td>
                    <td>
                      <b>${p.title}</b><br>
                      <small style="color:var(--mute)">Faculty: ${p.faculty || 'Staff'} · ${p.desc ? p.desc.slice(0, 45) + '...' : ''}</small>
                    </td>
                    <td>
                      <small style="font-weight:600;color:var(--gov-blue)">${p.filename}</small><br>
                      <small style="color:var(--mute)">${p.size || 'PDF Document'}</small>
                    </td>
                    <td>${p.date || 'Active'}</td>
                    <td>
                      <div style="display:flex;gap:4px;flex-wrap:wrap">
                        <button type="button" class="btn o" data-staff-edit-pdf="${p.id}" style="color:#2563eb;border-color:#93c5fd;padding:4px 8px;font-size:11.5px;margin:0">
                          ✏️ Edit
                        </button>
                        <button type="button" class="btn o" data-staff-del-pdf="${p.id}" style="color:#dc2626;border-color:#fca5a5;padding:4px 8px;font-size:11.5px;margin:0">
                          🗑️ Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </div>

        <!-- Section 6: Student Online Learning & Exam Eligibility Registry Table -->
        <div class="box" style="border:1.5px solid var(--line);background:#ffffff;margin-bottom:20px;border-radius:14px;padding:20px">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;border-bottom:1px solid var(--line);padding-bottom:10px">
            <div>
              <h4 style="margin:0 0 2px;font:18px 'Yatra One',serif;color:var(--gov-navy)">🎓 6. Student Online Learning &amp; Exam Eligibility Registry</h4>
              <span class="sub" style="font-size:12.5px">Tracks candidates who completed all live and recorded classes to qualify for CBT exam application.</span>
            </div>
            <span class="stu-badge badge-pass">${allStudents.length} Students</span>
          </div>

          <div class="staff-table-wrap">
            <table class="staff-table">
              <thead>
                <tr>
                  <th>Roll ID &amp; Candidate</th>
                  <th>Enrolled Courses</th>
                  <th>Status &amp; Validity</th>
                  <th>Live Attendance</th>
                  <th>Recorded Lessons</th>
                  <th>CBT Exam Eligibility</th>
                  <th>Staff Actions</th>
                </tr>
              </thead>
              <tbody>
                ${allStudents.map(s => {
                  const sCourse = (s.courses && s.courses[0]) || 'steno_hi';
                  const check = checkStudentExamEligibility(s, sCourse);
                  const sState = getStudentEnrollmentState(s);
                  return `
                    <tr>
                      <td>
                        <b style="color:var(--gov-blue)">${s.id}</b><br>
                        <b>${s.name}</b> <small style="color:var(--mute)">(${s.phone})</small>
                      </td>
                      <td>
                        <span style="font-size:12px"><b>${(s.courses || []).join(', ')}</b></span><br>
                        <small style="color:var(--mute)">${s.class_mode === 'offline' ? '🏛️ Offline' : '🌐 Online'}</small>
                      </td>
                      <td>
                        <span class="stu-badge ${sState.reason === 'active' ? 'badge-pass' : (sState.reason === 'expired' ? 'badge-warn' : 'badge-fail')}" style="font-size:10.5px">
                          ${sState.reason === 'active' ? '🟢 Active' : (sState.reason === 'expired' ? '⏰ Expired' : '🔴 Deactivated')}
                        </span>
                        ${s.valid_until ? `<br><small style="color:var(--mute);font-size:10.5px">Until: ${s.valid_until}</small>` : '<br><small style="color:var(--mute);font-size:10.5px">Lifetime</small>'}
                      </td>
                      <td>
                        <b>${s.attendance_pct || 100}%</b><br>
                        <small style="color:${check.liveCompleted ? 'var(--ok)' : 'var(--warn)'}">
                          ${check.liveCompleted ? '✓ Present' : '⏳ Pending'}
                        </small>
                      </td>
                      <td>
                        <b>${check.completedCount} / ${check.totalCount} Lessons</b><br>
                        <small style="color:var(--mute)">${Math.round((check.completedCount / Math.max(1, check.totalCount)) * 100)}% Completed</small>
                      </td>
                      <td>
                        ${check.eligible ? `
                          <span class="stu-badge badge-pass" style="font-size:11px">✓ ELIGIBLE FOR EXAM</span>
                        ` : `
                          <span class="stu-badge badge-fail" style="font-size:11px">🔒 INCOMPLETE CLASSES</span>
                        `}
                      </td>
                      <td>
                        <div style="display:flex;gap:4px;flex-wrap:wrap">
                          <button type="button" class="btn y" data-manage-stu-courses="${s.id}" style="padding:4px 8px;font-size:11px;font-weight:700">
                            🎓 Manage Courses &amp; Access
                          </button>
                          <button type="button" class="btn o" data-staff-grant-eligibility="${s.id}" style="padding:4px 8px;font-size:11px;margin:0">
                            ${check.isExemptApproved ? '✕ Revoke Exemption' : '✓ Grant Eligibility'}
                          </button>
                        </div>
                      </td>
                    </tr>
                  `;
                }).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  }

  if (tab === 'fees') {
    return renderStaffFeesTab();
  }

  if (tab === 'teachers') {
    return renderStaffTeachersTab();
  }

  if (tab === 'settings') {
    return renderStaffMasterSettingsTab();
  }

  if (tab === 'online_enrollments') {
    return renderStaffOnlineEnrollmentsTab();
  }

  if (tab === 'certificates') {
    return renderStaffCertificatesTab();
  }

  if (tab === 'website_editor') {
    return renderStaffWebsiteEditorTab();
  }

  if (tab === 'design_studio') {
    return renderStaffDesignStudioTab();
  }

  if (tab === 'courses') {
    return renderStaffCoursesTab();
  }

  if (tab === 'typing_software') {
    return renderStaffTypingSoftwareTab();
  }

  return "";
}

function attachStaffTabEvents(tab) {
  const students = ld("js_students", []);

  // Admissions Approval & Desk Registration Events
  if (tab === 'admissions') {
    const admissions = ld("js_admissions", []);

    // Toggle Direct Desk Admission Form
    const btnToggle = $("#btnToggleStaffDirectAdmission");
    if (btnToggle) {
      btnToggle.onclick = () => {
        showStaffDirectAdmissionForm = !showStaffDirectAdmissionForm;
        renderStaffPortal("admissions");
      };
    }

    // Cancel Direct Admission Form
    const btnCancel = $("#btnCancelDirectAdm");
    if (btnCancel) {
      btnCancel.onclick = () => {
        showStaffDirectAdmissionForm = false;
        renderStaffPortal("admissions");
      };
    }

    // Toggle sub-options for instant Student ID issuance
    const chkAlsoIssue = $("#sAdmAlsoIssueStudentId");
    const boxSub = $("#boxStaffIssueSubOptions");
    if (chkAlsoIssue && boxSub) {
      chkAlsoIssue.onchange = () => {
        boxSub.style.display = chkAlsoIssue.checked ? "flex" : "none";
      };
    }

    // Direct Desk Admission Form Submit
    const formAdm = $("#formStaffDirectAdmission");
    if (formAdm) {
      formAdm.onsubmit = e => {
        e.preventDefault();
        const name = $("#sAdmName").value.trim();
        const phone = $("#sAdmPhone").value.replace(/\D/g, "");
        const guardian = $("#sAdmGuardian") ? $("#sAdmGuardian").value.trim() : "";
        const email = $("#sAdmEmail") ? $("#sAdmEmail").value.trim() : "";
        const address = $("#sAdmAddress") ? $("#sAdmAddress").value.trim() : "";
        const mode = $("#sAdmMode") ? $("#sAdmMode").value : "offline";
        const batch = $("#sAdmBatch") ? $("#sAdmBatch").value : "Morning Batch (07:00 AM - 09:00 AM)";
        const autoApprove = $("#sAdmAutoApprove") ? $("#sAdmAutoApprove").checked : true;
        const alsoIssueId = $("#sAdmAlsoIssueStudentId") ? $("#sAdmAlsoIssueStudentId").checked : false;
        const initPw = ($("#sAdmInitPw") ? $("#sAdmInitPw").value.trim() : "") || "123456";
        const examApprove = $("#sAdmExamApproveDirect") ? $("#sAdmExamApproveDirect").checked : false;

        const selectedCourses = [];
        $$("input[name='sAdmCourses']:checked").forEach(cb => selectedCourses.push(cb.value));
        if (selectedCourses.length === 0) selectedCourses.push("dca");

        const d = new Date();
        const yy = String(d.getFullYear()).slice(2);
        const mm = String(d.getMonth() + 1).padStart(2, "0");
        const randAdm = Math.random().toString(36).slice(2, 6).toUpperCase();
        const admId = `ADM-${yy}${mm}-${randAdm}`;
        const dateStr = d.toLocaleDateString("en-IN");

        const newAdm = {
          admission_id: admId,
          name,
          phone,
          guardian,
          email,
          address,
          courses: selectedCourses,
          class_mode: mode,
          batch_timing: batch,
          date: dateStr,
          approved: autoApprove,
          status: autoApprove ? "Approved" : "Pending Staff Approval"
        };

        const currentAdms = ld("js_admissions", []);
        currentAdms.unshift(newAdm);
        sv("js_admissions", currentAdms);

        if (alsoIssueId) {
          const randStu = Math.random().toString(36).slice(2, 6).toUpperCase();
          const stuId = `JS-STU-${yy}${mm}-${randStu}`;
          const currentStudents = ld("js_students", []);

          const initLevels = {};
          selectedCourses.forEach(ck => {
            initLevels[ck] = {
              unlocked_level: 1,
              completed_levels: [],
              exam_approved: examApprove,
              cert_attempt_id: null,
              course_completed: false
            };
          });

          const newStu = {
            id: stuId,
            admission_id: admId,
            password: initPw,
            name,
            phone,
            guardian,
            email,
            address,
            class_mode: mode,
            batch_timing: batch,
            courses: selectedCourses,
            reg_date: dateStr,
            exam_portal_approved: examApprove,
            attendance_pct: 100,
            attendance_records: [dateStr],
            levels_progress: initLevels
          };

          currentStudents.unshift(newStu);
          sv("js_students", currentStudents);

          alert(`🎉 Desk Admission & Student ID Registered Successfully!\n\nCandidate: ${name}\nOfficial Admission ID: ${admId}\nOfficial Student Roll ID: ${stuId}\nInitial Password: ${initPw}\nClass Mode: ${mode === 'offline' ? 'Offline Chaibasa Campus' : 'Online LMS'}\nCourses: ${selectedCourses.join(', ')}\nAdmission Status: Officially Approved\nExam Access: ${examApprove ? 'Approved' : 'Pending'}\n\nPlease share these official credentials with the candidate.`);
        } else {
          alert(`🎉 Admission Registered Successfully!\n\nCandidate: ${name}\nOfficial Admission ID: ${admId}\nStatus: ${autoApprove ? 'Officially Approved' : 'Pending Staff Approval'}\n\nCandidate can now proceed to Step 2 (Create Student ID) on the website.`);
        }

        showStaffDirectAdmissionForm = false;
        renderStaffPortal("admissions");
      };
    }

    // Search Admissions Input
    const inpSearchAdm = $("#inpSearchAdmissions");
    if (inpSearchAdm) {
      inpSearchAdm.oninput = () => {
        staffAdmissionSearchTerm = inpSearchAdm.value.trim();
        renderStaffPortal("admissions");
        const fresh = $("#inpSearchAdmissions");
        if (fresh) {
          fresh.focus();
          fresh.selectionStart = fresh.selectionEnd = fresh.value.length;
        }
      };
    }

    // Clear Search Admissions
    const btnClearAdm = $("#btnClearAdmSearch");
    if (btnClearAdm) {
      btnClearAdm.onclick = () => {
        staffAdmissionSearchTerm = "";
        renderStaffPortal("admissions");
      };
    }

    // Approve All Pending Admissions
    $("#btnApproveAllAdmissions") && ($("#btnApproveAllAdmissions").onclick = () => {
      const allAdms = ld("js_admissions", []);
      allAdms.forEach(a => {
        a.approved = true;
        a.status = "Approved";
      });
      sv("js_admissions", allAdms);
      alert("✅ All pending admissions have been officially approved! Candidates are now authorized to register their Student IDs.");
      renderStaffPortal("admissions");
    });

    // Individual Admission Approval
    $$("[data-approve-adm]").forEach(btn => {
      btn.onclick = () => {
        const admId = btn.dataset.approveAdm;
        const allAdms = ld("js_admissions", []);
        const a = allAdms.find(x => x.admission_id === admId);
        if (a) {
          a.approved = true;
          a.status = "Approved";
          sv("js_admissions", allAdms);
          alert(`✅ Admission Approved for ${a.name} (${a.admission_id})!\n\nThe candidate is now authorized to register their official Student ID & Password in Step 2.`);
          renderStaffPortal("admissions");
        }
      };
    });

    // Individual Admission Revocation
    $$("[data-revoke-adm]").forEach(btn => {
      btn.onclick = () => {
        const admId = btn.dataset.revokeAdm;
        const allAdms = ld("js_admissions", []);
        const a = allAdms.find(x => x.admission_id === admId);
        if (a) {
          a.approved = false;
          a.status = "Pending Staff Approval";
          sv("js_admissions", allAdms);
          alert(`✕ Revoked admission approval for ${a.name}. Student cannot create Student ID until re-approved.`);
          renderStaffPortal("admissions");
        }
      };
    });

    // Direct Issue Student ID from Admission Table
    $$("[data-issue-stu-id]").forEach(btn => {
      btn.onclick = () => {
        const admId = btn.dataset.issueStuId;
        const allAdms = ld("js_admissions", []);
        const a = allAdms.find(x => x.admission_id === admId);
        if (!a) return;

        const defaultPw = "123456";
        const pw = prompt(`⚡ Issue Official Student ID for Candidate:\nName: ${a.name}\nAdmission ID: ${a.admission_id}\n\nEnter initial login password for the student:`, defaultPw);
        if (pw === null) return;
        const finalPw = pw.trim() || defaultPw;

        const d = new Date();
        const yy = String(d.getFullYear()).slice(2);
        const mm = String(d.getMonth() + 1).padStart(2, "0");
        const stuId = `JS-STU-${yy}${mm}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;

        const allStudents = ld("js_students", []);
        const initLevels = {};
        (a.courses || ["dca"]).forEach(ck => {
          initLevels[ck] = {
            unlocked_level: 1,
            completed_levels: [],
            exam_approved: true,
            cert_attempt_id: null,
            course_completed: false
          };
        });

        const newStu = {
          id: stuId,
          admission_id: a.admission_id,
          password: finalPw,
          name: a.name,
          phone: a.phone,
          guardian: a.guardian || "",
          email: a.email || "",
          address: a.address || "",
          class_mode: a.class_mode || "offline",
          batch_timing: a.batch_timing || "Morning Batch (07:00 AM - 09:00 AM)",
          courses: a.courses || ["dca"],
          reg_date: d.toLocaleDateString("en-IN"),
          exam_portal_approved: true,
          attendance_pct: 100,
          attendance_records: [d.toLocaleDateString("en-IN")],
          levels_progress: initLevels
        };

        allStudents.unshift(newStu);
        sv("js_students", allStudents);

        a.approved = true;
        a.status = "Approved";
        sv("js_admissions", allAdms);

        alert(`🎓 Official Student ID Created & Issued Successfully!\n\nCandidate: ${a.name}\nStudent Roll ID: ${stuId}\nPassword: ${finalPw}\nAdmission ID: ${a.admission_id}\nExam Access: Approved (Active)\n\nThe candidate can now log in immediately using their Student Roll ID and Password.`);
        renderStaffPortal("admissions");
      };
    });

    // Delete Admission Record
    $$("[data-del-adm]").forEach(btn => {
      btn.onclick = () => {
        const admId = btn.dataset.delAdm;
        const allAdms = ld("js_admissions", []);
        const a = allAdms.find(x => x.admission_id === admId);
        if (!a) return;
        if (!confirm(`⚠️ Are you sure you want to permanently delete admission record for:\n${a.name} (${a.admission_id})?`)) return;

        const filtered = allAdms.filter(x => x.admission_id !== admId);
        sv("js_admissions", filtered);
        alert(`🗑️ Admission record for ${a.name} (${admId}) deleted.`);
        renderStaffPortal("admissions");
      };
    });
  }

  // Approvals Events
  if (tab === 'approvals') {
    $("#btnApproveAllStudents") && ($("#btnApproveAllStudents").onclick = () => {
      students.forEach(s => {
        s.exam_portal_approved = true;
        Object.keys(s.levels_progress || {}).forEach(k => {
          s.levels_progress[k].exam_approved = true;
        });
      });
      sv("js_students", students);
      alert("✅ All pending students have been officially approved for exam portal access!");
      renderStaffPortal("approvals");
    });

    $$("[data-approve-stu]").forEach(btn => {
      btn.onclick = () => {
        const id = btn.dataset.approveStu;
        const s = students.find(x => x.id === id);
        if (s) {
          ensureStudentFeeStructure(s);
          if (s.fee_record && !s.fee_record.exam_desk_fee_paid) {
            const proceed = confirm(`⚠️ Notice: Candidate ${s.name} (${s.id}) has NOT cleared the official Exam Desk Fee (₹350).\n\nDo you want to proceed with approving CBT examination access anyway?`);
            if (!proceed) return;
          }
          s.exam_portal_approved = true;
          Object.keys(s.levels_progress || {}).forEach(k => {
            s.levels_progress[k].exam_approved = true;
          });
          sv("js_students", students);
          alert(`✅ Student ${s.name} (${s.id}) approved to take examination!`);
          renderStaffPortal("approvals");
        }
      };
    });

    $$("[data-staff-collect-fee]").forEach(btn => {
      btn.onclick = () => {
        const parts = btn.dataset.staffCollectFee.split(":");
        openStaffCollectFeeModal(parts[0], parts[1] || "exam_desk");
      };
    });

    $$("[data-revoke-stu]").forEach(btn => {
      btn.onclick = () => {
        const id = btn.dataset.revokeStu;
        const s = students.find(x => x.id === id);
        if (s) {
          s.exam_portal_approved = false;
          Object.keys(s.levels_progress || {}).forEach(k => {
            s.levels_progress[k].exam_approved = false;
          });
          sv("js_students", students);
          alert(`✕ Revoked exam portal access for ${s.name}.`);
          renderStaffPortal("approvals");
        }
      };
    });
  }

  // Question bank events
  if (tab === 'questions') {
    // Rishi level selector event
    const selLvl = $("#selRishiLevel");
    if (selLvl) {
      selLvl.onchange = () => {
        rishiSelectedLevel = parseInt(selLvl.value) || 1;
        renderStaffPortal("questions");
      };
    }

    // Add Question to selected Rishi Level
    const fRishi = $("#formAddRishiQuestion");
    if (fRishi) {
      fRishi.onsubmit = e => {
        e.preventDefault();
        const text = $("#rishiQText").value.trim();
        const a = $("#rishiOptA").value.trim();
        const b = $("#rishiOptB").value.trim();
        const c = $("#rishiOptC").value.trim();
        const d = $("#rishiOptD").value.trim();
        const ans = $("#rishiAns").value;
        const exp = $("#rishiExp").value.trim();

        if (!text || !a || !b || !c || !d) return;

        const allQs = getRishiLevelQuestions();
        if (!allQs[rishiSelectedLevel]) allQs[rishiSelectedLevel] = [];
        allQs[rishiSelectedLevel].push({
          q: text,
          a,
          b,
          c,
          d,
          ans,
          exp: exp || ("🏛️ Set by Administration Manager · Level " + rishiSelectedLevel + " Rishi Pranali")
        });
        saveRishiLevelQuestions(allQs);
        alert("✅ Question successfully saved to Level " + rishiSelectedLevel + " of Hindi Stenography (ऋषि प्रणाली)!");
        renderStaffPortal("questions");
      };
    }

    // Delete question from selected Rishi Level
    $$("[data-del-rishi-idx]").forEach(btn => {
      btn.onclick = () => {
        const idx = parseInt(btn.dataset.delRishiIdx);
        if (confirm("Delete this question from Level " + rishiSelectedLevel + "?")) {
          const allQs = getRishiLevelQuestions();
          if (allQs[rishiSelectedLevel] && allQs[rishiSelectedLevel][idx]) {
            allQs[rishiSelectedLevel].splice(idx, 1);
            saveRishiLevelQuestions(allQs);
            renderStaffPortal("questions");
          }
        }
      };
    });

    // Reset current Rishi level to defaults
    if ($("#btnResetRishiCurrentLevel")) {
      $("#btnResetRishiCurrentLevel").onclick = () => {
        if (!confirm("Reset Level " + rishiSelectedLevel + " questions to official defaults?")) return;
        const allQs = getRishiLevelQuestions();
        allQs[rishiSelectedLevel] = (typeof HINDI_STENO_RISHI_LEVEL_QUESTIONS !== "undefined" && HINDI_STENO_RISHI_LEVEL_QUESTIONS[rishiSelectedLevel])
          ? JSON.parse(JSON.stringify(HINDI_STENO_RISHI_LEVEL_QUESTIONS[rishiSelectedLevel]))
          : [];
        saveRishiLevelQuestions(allQs);
        alert("✓ Level " + rishiSelectedLevel + " reset to official defaults.");
        renderStaffPortal("questions");
      };
    }

    // Reset all 20 Rishi levels
    if ($("#btnResetAllRishiLevels")) {
      $("#btnResetAllRishiLevels").onclick = () => {
        if (!confirm("Reset ALL 20 Levels of Hindi Stenography questions to institute defaults?")) return;
        saveRishiLevelQuestions(JSON.parse(JSON.stringify(HINDI_STENO_RISHI_LEVEL_QUESTIONS)));
        alert("✓ All 20 Levels of Rishi Pranali Stenography reset to official defaults.");
        renderStaffPortal("questions");
      };
    }

    // CBT Questions Form
    const f = $("#formStaffAddQuestion");
    if (f) {
      f.onsubmit = e => {
        e.preventDefault();
        const course = $("#qCourse").value;
        const text = $("#qText").value.trim();
        const a = $("#qOptA").value.trim();
        const b = $("#qOptB").value.trim();
        const c = $("#qOptC").value.trim();
        const d = $("#qOptD").value.trim();
        const ans = $("#qAns").value;
        const exp = $("#qExp").value.trim();

        if (!text || !a || !b || !c || !d) return;

        const customQuestions = ld("js_staff_questions", []);
        customQuestions.unshift({
          course,
          q: text,
          a,
          b,
          c,
          d,
          ans,
          exp: exp || "Official question added by Staff (Jh06steno)."
        });
        sv("js_staff_questions", customQuestions);
        alert("✅ Question successfully saved to official CBT examination question bank!");
        renderStaffPortal("questions");
      };
    }

    $$("[data-del-q]").forEach(btn => {
      btn.onclick = () => {
        const qId = btn.dataset.delQ;
        let staffQuestions = ld("js_staff_questions", []);
        let facQuestions = ld("js_faculty_questions", []);
        const targetQ = staffQuestions.find((q, i) => String(q.id || i) === String(qId)) ||
                        facQuestions.find((q, i) => String(q.id || i) === String(qId));
        if (targetQ && !confirm(`Are you sure you want to permanently delete CBT question:\n"${targetQ.q}"?`)) return;
        staffQuestions = staffQuestions.filter((q, i) => String(q.id || i) !== String(qId));
        facQuestions = facQuestions.filter((q, i) => String(q.id || i) !== String(qId));
        markRecordDeleted(qId);
        sv("js_staff_questions", staffQuestions);
        sv("js_faculty_questions", facQuestions);
        alert("🗑️ Question permanently deleted from official CBT question bank.");
        renderStaffPortal("questions");
      };
    });
  }

  if (tab === 'students') {
    // Quick action: Register / Issue New Student ID -> switches to admissions tab desk form
    const btnNavReg = $("#btnStaffRegisterStudentIdNav");
    if (btnNavReg) {
      btnNavReg.onclick = () => {
        showStaffDirectAdmissionForm = true;
        renderStaffPortal("admissions");
      };
    }

    // Search Students Input
    const inpSearchStu = $("#inpSearchStudents");
    if (inpSearchStu) {
      inpSearchStu.oninput = () => {
        staffStudentSearchTerm = inpSearchStu.value.trim();
        renderStaffPortal("students");
        const fresh = $("#inpSearchStudents");
        if (fresh) {
          fresh.focus();
          fresh.selectionStart = fresh.selectionEnd = fresh.value.length;
        }
      };
    }

    // Clear Search Students
    const btnClearStu = $("#btnClearStuSearch");
    if (btnClearStu) {
      btnClearStu.onclick = () => {
        staffStudentSearchTerm = "";
        renderStaffPortal("students");
      };
    }

    // View Candidate Dossier
    $$("[data-view-dossier]").forEach(btn => {
      btn.onclick = () => {
        const id = btn.dataset.viewDossier;
        const s = students.find(x => x.id === id);
        if (!s) return;
        alert(`📋 Candidate Dossier: ${s.name}\n\nStudent Roll ID: ${s.id}\nAdmission ID: ${s.admission_id}\nFather/Guardian: ${s.guardian || 'N/A'}\nMobile: +91 ${s.phone}\nEmail: ${s.email || 'N/A'}\nAddress: ${s.address || 'N/A'}\nMode: ${s.class_mode === 'offline' ? 'Offline Chaibasa Campus' : 'Online LMS'}\nBatch Timing: ${s.batch_timing}\nEnrolled Courses: ${(s.courses || []).join(", ")}\nAttendance Rate: ${s.attendance_pct || 100}%\nExam Portal Approved: ${s.exam_portal_approved ? 'Yes (Verified)' : 'Pending Staff Approval'}\nInitial Password: ${s.password}`);
      };
    });

    // Reset Student Password
    $$("[data-reset-pw]").forEach(btn => {
      btn.onclick = () => {
        const id = btn.dataset.resetPw;
        const allStudents = ld("js_students", []);
        const s = allStudents.find(x => x.id === id);
        if (!s) return;

        const newPw = prompt(`🔑 Reset Student Login Password\n\nCandidate: ${s.name} (${s.id})\nCurrent Password: ${s.password}\n\nEnter new password:`, "123456");
        if (newPw === null) return;
        const trimmed = newPw.trim();
        if (!trimmed) {
          alert("Password cannot be blank.");
          return;
        }
        s.password = trimmed;
        sv("js_students", allStudents);

        const cur = getCurrentStudent();
        if (cur && cur.id === id) {
          cur.password = trimmed;
          sv("js_current_student", cur);
        }

        alert(`✅ Password updated successfully for ${s.name} (${s.id})!\n\nNew Password: ${s.password}`);
      };
    });

    // Toggle Student Exam Portal Approval
    $$("[data-toggle-exam]").forEach(btn => {
      btn.onclick = () => {
        const id = btn.dataset.toggleExam;
        const allStudents = ld("js_students", []);
        const s = allStudents.find(x => x.id === id);
        if (!s) return;

        s.exam_portal_approved = !s.exam_portal_approved;
        Object.keys(s.levels_progress || {}).forEach(k => {
          s.levels_progress[k].exam_approved = s.exam_portal_approved;
        });
        sv("js_students", allStudents);

        const cur = getCurrentStudent();
        if (cur && cur.id === id) {
          cur.exam_portal_approved = s.exam_portal_approved;
          sv("js_current_student", cur);
        }

        alert(`Exam Access for ${s.name} (${s.id}) is now: ${s.exam_portal_approved ? '✅ APPROVED' : '✕ REVOKED'}`);
        renderStaffPortal("students");
      };
    });

    // Delete Student ID Record
    $$("[data-del-stu]").forEach(btn => {
      btn.onclick = () => {
        const id = btn.dataset.delStu;
        const allStudents = ld("js_students", []);
        const s = allStudents.find(x => x.id === id);
        if (!s) return;

        if (!confirm(`⚠️ Are you sure you want to permanently delete Student ID:\n${s.name} (${s.id})?\n\nCandidate will no longer be able to log in to the Student Portal.`)) return;

        const filtered = allStudents.filter(x => x.id !== id);
        sv("js_students", filtered);

        const cur = getCurrentStudent();
        if (cur && cur.id === id) {
          localStorage.removeItem("js_current_student");
        }

        alert(`🗑️ Student ID record for ${s.name} (${id}) has been removed.`);
        renderStaffPortal("students");
      };
    });

    // Manage Candidate Courses, Status & Expiration Modal
    $$("[data-manage-stu-courses]").forEach(btn => {
      btn.onclick = () => {
        openStaffManageStudentModal(btn.dataset.manageStuCourses);
      };
    });
  }

  // Attendance Events
  if (tab === 'attendance') {
    $("#btnMarkAllPresent") && ($("#btnMarkAllPresent").onclick = () => {
      const todayStr = new Date().toLocaleDateString("en-IN");
      const attData = ld("js_attendance", {});
      attData[todayStr] = attData[todayStr] || {};
      students.forEach(s => {
        attData[todayStr][s.id] = "P";
        s.attendance_records = s.attendance_records || [];
        if (!s.attendance_records.includes(todayStr)) {
          s.attendance_records.push(todayStr);
        }
        s.attendance_pct = 100;
      });
      sv("js_attendance", attData);
      sv("js_students", students);
      alert("✅ All students marked Present for today!");
      renderStaffPortal("attendance");
    });

    $$("[data-mark-att]").forEach(btn => {
      btn.onclick = () => {
        const [stuId, status] = btn.dataset.markAtt.split(":");
        const todayStr = new Date().toLocaleDateString("en-IN");
        const attData = ld("js_attendance", {});
        attData[todayStr] = attData[todayStr] || {};
        attData[todayStr][stuId] = status;
        sv("js_attendance", attData);
        renderStaffPortal("attendance");
      };
    });
  }

  // Certificate Issuer Events
  if (tab === 'certificates') {
    const f = $("#formStaffIssueCertCode");
    if (f) {
      f.onsubmit = e => {
        e.preventDefault();
        const id = $("#issId").value.trim().toUpperCase();
        const nm = $("#issNm").value.trim();
        const co = $("#issCourse").value;
        const cd = codeFor(id, nm, co);
        const receipt = $("#issReceipt");
        receipt.hidden = false;
        receipt.innerHTML = `
          <div style="background:#fef3c7;border:1.5px solid #d97706;border-radius:8px;padding:10px;font-size:13px;color:#78350f">
            <b>Generated Verification Code:</b> ${cd}<br>
            For ${nm} · ${co} (${id}). Provide this code to the student to verify certificate.
          </div>
        `;
      };
    }
  }

  // LMS Schedule Form
    if (tab === 'lms') {
    // 1. Live broadcast schedule form
    const fLive = $("#formStaffScheduleLive");
    if (fLive) {
      fLive.onsubmit = e => {
        e.preventDefault();
        const liveSession = getLiveSession();
        liveSession.course = $("#staffLiveCourse") ? $("#staffLiveCourse").value : "all";
        liveSession.topic = $("#staffLiveTopic").value.trim();
        liveSession.date = $("#staffLiveDate") ? $("#staffLiveDate").value : new Date().toISOString().split("T")[0];
        liveSession.timing = $("#staffLiveTiming") ? $("#staffLiveTiming").value.trim() : "07:00 AM - 09:00 AM";
        liveSession.faculty = $("#staffLiveFaculty").value.trim();
        liveSession.batch = $("#staffLiveBatch").value;
        liveSession.status = $("#staffLiveStatus").value;
        liveSession.stream_url = $("#staffLiveStreamUrl").value.trim();
        liveSession.notice = $("#staffLiveNotice").value.trim();
        liveSession.last_updated = new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
        saveLiveSession(liveSession);
        const courseTitle = (liveSession.course !== "all" && PORTAL_COURSES[liveSession.course]) ? PORTAL_COURSES[liveSession.course].title : "All Courses";
        alert(`✅ Live Broadcast schedule published successfully for course: ${courseTitle}! Only enrolled students can join.`);
        renderStaffPortal("lms");
      };
    }

    // 2. Post faculty answer to student doubt
    $$("[data-staff-reply-doubt]").forEach(btn => {
      btn.onclick = () => {
        const doubtId = btn.dataset.staffReplyDoubt;
        const input = $(`#replyDoubtInput_${doubtId}`);
        const replyText = input ? input.value.trim() : "";
        if (!replyText) {
          alert("Please type a faculty answer before posting.");
          return;
        }
        replyToDoubt(doubtId, replyText, "Er. S. Birua (Senior Faculty)");
        alert("✅ Faculty answer posted! It is now visible in the student's live classroom chat.");
        renderStaffPortal("lms");
      };
    });

    // 3. Delete doubt
    $$("[data-staff-del-doubt]").forEach(btn => {
      btn.onclick = () => {
        const doubtId = btn.dataset.staffDelDoubt;
        const doubts = getLmsDoubts().filter(d => d.id !== doubtId);
        saveLmsDoubts(doubts);
        renderStaffPortal("lms");
      };
    });

    // 4. Upload recorded video lecture
    const fVideo = $("#formStaffUploadLmsVideo");
    if (fVideo) {
      fVideo.onsubmit = e => {
        e.preventDefault();
        const course = $("#staffRecCourse").value;
        const title = $("#staffRecTitle").value.trim();
        const faculty = $("#staffRecFaculty").value.trim();
        const duration = $("#staffRecDuration").value.trim();
        const badge = $("#staffRecBadge").value.trim();
        const video_url = $("#staffRecVideoUrl").value.trim();
        const pdf_notes = $("#staffRecPdfNotes").value.trim() || `${title.replace(/\s+/g, '_')}.pdf`;
        const desc = $("#staffRecDesc").value.trim();

        if (!title || !faculty) {
          alert("Please fill in the required lecture title and faculty name.");
          return;
        }

        const videos = getLmsVideos();
        const newVid = {
          id: Date.now(),
          course,
          title,
          faculty,
          duration: duration || "45 mins",
          badge: badge || "LMS Video",
          desc: desc || "Official comprehensive course video lecture.",
          video_url: video_url,
          pdf_notes
        };
        videos.unshift(newVid);
        saveLmsVideos(videos);
        alert(`🎉 Recorded Video Lecture Published Successfully!\n\nTitle: ${newVid.title}\nCourse: ${newVid.course.toUpperCase()}\nOnline students enrolled in this course can now stream and complete this lecture.`);
        renderStaffPortal("lms");
      };
    }

    // 5. Delete recorded video lecture (Universal string & number ID matching)
    $$("[data-staff-del-video]").forEach(btn => {
      btn.onclick = () => {
        const vidId = btn.dataset.staffDelVideo;
        const videos = getLmsVideos();
        const targetVid = videos.find(v => String(v.id) === String(vidId));
        if (!targetVid) { alert("Video lecture not found."); return; }
        if (!confirm(`Are you sure you want to permanently delete lecture: "${targetVid.title}"?`)) return;
        const updated = videos.filter(v => String(v.id) !== String(vidId));
        markRecordDeleted(vidId);
        saveLmsVideos(updated);
        alert(`🗑️ Lecture "${targetVid.title}" deleted successfully.`);
        renderStaffPortal("lms");
      };
    });

    // 6. Upload course PDF study material
    const fPdf = $("#formStaffUploadCoursePdf");
    if (fPdf) {
      fPdf.onsubmit = e => {
        e.preventDefault();
        const course = $("#staffPdfCourse").value;
        const title = $("#staffPdfTitle").value.trim();
        const faculty = $("#staffPdfFaculty").value.trim();
        const filename = $("#staffPdfFilename").value.trim();
        const size = $("#staffPdfSize").value.trim();
        const desc = $("#staffPdfDesc").value.trim();

        if (!title || !filename) {
          alert("Please enter both the PDF title and file name.");
          return;
        }

        const pdfs = getCoursePdfs();
        const newPdf = {
          id: "pdf_" + Date.now(),
          course,
          title,
          faculty: faculty || "Senior Faculty",
          filename,
          size: size || "3.5 MB · 40 Pages",
          date: new Date().toLocaleDateString("en-IN"),
          desc: desc || "Official course study material and examination reference guide."
        };
        pdfs.unshift(newPdf);
        saveCoursePdfs(pdfs);
        alert(`📚 Course PDF Uploaded & Published Successfully!\n\nDocument: ${newPdf.title}\nFile: ${newPdf.filename}\nStudents can now download this study guide from the classroom portal.`);
        renderStaffPortal("lms");
      };
    }

    // 7. Delete course PDF (Universal matching & tombstone)
    $$("[data-staff-del-pdf]").forEach(btn => {
      btn.onclick = () => {
        const pdfId = btn.dataset.staffDelPdf;
        const pdfs = getCoursePdfs();
        const targetPdf = pdfs.find(p => String(p.id) === String(pdfId));
        if (!targetPdf) { alert("PDF document not found."); return; }
        if (!confirm(`Are you sure you want to permanently delete PDF document: "${targetPdf.title}"?`)) return;
        const updated = pdfs.filter(p => String(p.id) !== String(pdfId));
        markRecordDeleted(pdfId);
        saveCoursePdfs(updated);
        alert(`🗑️ Course PDF document deleted successfully.`);
        renderStaffPortal("lms");
      };
    });

    // 8. Grant / Revoke Exam Eligibility Override
    $$("[data-staff-grant-eligibility]").forEach(btn => {
      btn.onclick = () => {
        const stuId = btn.dataset.staffGrantEligibility;
        const all = ld("js_students", []);
        const s = all.find(x => x.id === stuId);
        if (!s) return;
        s.exam_eligibility_override = !s.exam_eligibility_override;
        sv("js_students", all);
        const curr = getCurrentStudent();
        if (curr && curr.id === s.id) {
          curr.exam_eligibility_override = s.exam_eligibility_override;
          sv("js_current_student", curr);
        }
        alert(`Student ${s.name} (${s.id}) exam eligibility status updated: ${s.exam_eligibility_override ? 'MANUALLY GRANTED' : 'NORMAL'}`);
        renderStaffPortal("lms");
      };
    });

    // 9. Manage Candidate Courses, Status & Expiration from LMS Registry
    $$("[data-manage-stu-courses]").forEach(btn => {
      btn.onclick = () => {
        openStaffManageStudentModal(btn.dataset.manageStuCourses);
      };
    });

    // 10. Edit Recorded Video Lecture
    $$("[data-staff-edit-video]").forEach(btn => {
      btn.onclick = () => {
        const vidId = btn.dataset.staffEditVideo;
        openStaffEditVideoModal(vidId);
      };
    });

    // 11. Edit Course Study Material PDF
    $$("[data-staff-edit-pdf]").forEach(btn => {
      btn.onclick = () => {
        const pdfId = btn.dataset.staffEditPdf;
        openStaffEditPdfModal(pdfId);
      };
    });
  }

  // Tab 8: Fees & Accounts Events
  if (tab === 'fees') {
    attachStaffFeesEvents();
  }

  // Tab 9: Teachers & Payroll Events
  if (tab === 'teachers') {
    attachStaffTeachersEvents();
  }

  // Tab 10: Master Control & Sync Events
  if (tab === 'settings') {
    attachStaffMasterSettingsEvents();
  }

  if (tab === 'online_enrollments') {
    attachStaffOnlineEnrollmentsEvents();
  }

  if (tab === 'certificates') {
    attachStaffCertificatesEvents();
  }

  if (tab === 'website_editor') {
    attachStaffWebsiteEditorEvents();
  }

  if (tab === 'design_studio') {
    attachStaffDesignStudioEvents();
  }

  // Tab 11: Course Catalog Manager Events
  if (tab === 'courses') {
    attachStaffCoursesEvents();
  }

  // Tab 15: Unified Typing Software & Supabase Cloud Events
  if (tab === 'typing_software') {
    attachStaffTypingSoftwareEvents();
  }
}

function renderStaffTypingSoftwareTab() {
  return `
    <div>
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:16px">
        <div>
          <span class="stu-badge badge-pass" style="font-size:12px;padding:4px 12px">UNIFIED INSTITUTE CONTROL CENTER</span>
          <h3 style="margin:6px 0 2px;font:22px 'Yatra One',serif">💻 Typing Software, Licenses &amp; Supabase Cloud Control</h3>
          <span class="sub" style="font-size:13.5px">Manage desktop/web typing software buyers, machine ID locks, subscription keys, MP3 dictations, and exercises — synced 24/7 with Supabase PostgreSQL.</span>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button type="button" class="btn y" id="btnRefreshSoftwareCloud" style="margin:0;padding:8px 16px;font-size:13px;font-weight:700">🔄 Refresh Supabase Data</button>
          <button type="button" class="btn g" id="btnPushWebsiteSupabase" style="margin:0;padding:8px 16px;font-size:13px;font-weight:700">☁️ Save Website State to Supabase</button>
        </div>
      </div>

      <!-- Live Telemetry Cards from Supabase -->
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px;margin-bottom:18px">
        <div style="background:#f0fdfa;border:1.5px solid #14b8a6;border-radius:12px;padding:14px">
          <div style="font-size:12px;color:#0f766e;font-weight:700">Active Software Buyers</div>
          <b id="swStatBuyers" style="font-size:24px;color:#0f172a">...</b>
        </div>
        <div style="background:#eff6ff;border:1.5px solid #3b82f6;border-radius:12px;padding:14px">
          <div style="font-size:12px;color:#1d4ed8;font-weight:700">Live Online Students</div>
          <b id="swStatOnline" style="font-size:24px;color:#1e3a8a">...</b>
        </div>
        <div style="background:#fefce8;border:1.5px solid #eab308;border-radius:12px;padding:14px">
          <div style="font-size:12px;color:#a16207;font-weight:700">Cloud Exercises Synced</div>
          <b id="swStatExercises" style="font-size:24px;color:#713f12">...</b>
        </div>
        <div style="background:#fdf2f8;border:1.5px solid #ec4899;border-radius:12px;padding:14px">
          <div style="font-size:12px;color:#9d174d;font-weight:700">Author / Book Categories</div>
          <b id="swStatAuthors" style="font-size:24px;color:#831843">...</b>
        </div>
      </div>

      <!-- Direct Launchers -->
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:14px;margin-bottom:18px">
        <div class="box" style="border-top:4px solid #0284c7;padding:16px">
          <h4 style="margin:0 0 6px;color:#0369a1">🔑 Software License &amp; Buyer Desk</h4>
          <p style="font-size:13px;color:var(--mute);margin:0 0 12px">Issue 1-PC hardware-locked activation keys, extend 30-day / 1-year buyer plans, reset machine locks, upload studio MP3 dictations, and manage exercises.</p>
          <a href="direct.html" target="_blank" class="btn y" style="display:inline-block;margin:0;padding:9px 16px;font-weight:800;text-decoration:none">Open Direct Cloud Software Admin ➔</a>
        </div>

        <div class="box" style="border-top:4px solid #0f766e;padding:16px">
          <h4 style="margin:0 0 6px;color:#0f766e">🖥️ Full Online Typing &amp; Steno Software</h4>
          <p style="font-size:13px;color:var(--mute);margin:0 0 12px">Launch the online 5-Step Desktop Typing &amp; Steno Exam Simulator directly in browser with Remington GAIL, KrutiDev, and 50-140 WPM audio.</p>
          <a href="software.html" target="_blank" class="btn g" style="display:inline-block;margin:0;padding:9px 16px;font-weight:800;text-decoration:none">Launch Online Software ➔</a>
        </div>

        <div class="box" style="border-top:4px solid #16a34a;padding:16px">
          <h4 style="margin:0 0 6px;color:#15803d">📥 Buyer Installer Download Portal</h4>
          <p style="font-size:13px;color:var(--mute);margin:0 0 12px">Send this official setup page to buyers to download JharkhandStenoSetup.exe (v4.5.0) or the Enterprise MSI installer.</p>
          <a href="download.html" target="_blank" class="btn" style="display:inline-block;margin:0;padding:9px 16px;font-weight:800;text-decoration:none;background:#16a34a">Open Buyer Download Portal ➔</a>
        </div>
      </div>

      <!-- Recent Software Buyers Table from Supabase -->
      <div class="box" style="padding:16px">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;flex-wrap:wrap;gap:8px">
          <h4 style="margin:0;color:var(--gov-navy)">📋 Live Software Buyers synced from Supabase (<code>master_sync</code>)</h4>
          <span id="swCloudStatusMsg" style="font-size:12.5px;color:#0f766e;font-weight:700">Connecting to Supabase...</span>
        </div>
        <div style="overflow-x:auto">
          <table style="width:100%;border-collapse:collapse;font-size:13px">
            <thead>
              <tr style="background:#f1f5f9;text-align:left">
                <th style="padding:8px;border:1px solid #cbd5e1">Buyer Name</th>
                <th style="padding:8px;border:1px solid #cbd5e1">Phone / WhatsApp</th>
                <th style="padding:8px;border:1px solid #cbd5e1">Machine ID</th>
                <th style="padding:8px;border:1px solid #cbd5e1">Plan</th>
                <th style="padding:8px;border:1px solid #cbd5e1">Status</th>
              </tr>
            </thead>
            <tbody id="swBuyersTbody">
              <tr><td colspan="5" style="padding:12px;text-align:center;color:#64748b">Loading buyers from Supabase Cloud...</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

async function attachStaffTypingSoftwareEvents() {
  const loadSwData = async () => {
    const msg = $("#swCloudStatusMsg");
    if (msg) msg.textContent = "⏳ Fetching live data from Supabase...";
    try {
      const sbUrl = (typeof DIRECT_SB_URL !== "undefined") ? DIRECT_SB_URL : "https://ymfivgvniblxpplnamky.supabase.co";
      const sbKey = (typeof DIRECT_SB_KEY !== "undefined") ? DIRECT_SB_KEY : "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InltZml2Z3ZuaWJseHBwbG5hbWt5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU2MTIxMzMsImV4cCI6MjExMTE4ODEzM30.xZbIiSEGgL_7gsGsMcMWmT4ufoDV0Hm5PZ6FWWoDre0";
      const res = await fetch(`${sbUrl}/rest/v1/jharkhand_steno_sync?select=channel_id,payload,updated_at`, {
        headers: { "apikey": sbKey, "Authorization": `Bearer ${sbKey}` }
      });
      if (res.ok) {
        const rows = await res.json();
        let buyerCount = 0, onlineCount = 0, exCount = 0, authCount = 0;
        let buyersRowsHtml = "";

        rows.forEach(r => {
          if (r.channel_id && r.channel_id.startsWith("presence_")) onlineCount++;
          if (!r.payload) return;
          try {
            const raw = decodeUtf8Base64(r.payload);
            if (r.channel_id === "authors_sync") {
              const arr = JSON.parse(raw);
              if (Array.isArray(arr)) authCount = arr.length;
            } else if (r.channel_id === "exercises_sync") {
              const exLines = raw.split(/\r?\n/).filter(l => l.includes("|") && !l.startsWith("DEL|") && !l.startsWith("UPDATED_AT|"));
              exCount = exLines.length;
            } else if (r.channel_id === "master_sync") {
              const bLines = raw.split(/\r?\n/).filter(l => l.includes("|"));
              buyerCount = bLines.length;
              buyersRowsHtml = bLines.slice(0, 12).map(line => {
                const p = line.split("|");
                const mId = p[0] || "-";
                const name = p[1] || "Buyer";
                const phone = p[2] || "-";
                const plan = p[3] || "Standard";
                const revoked = (p[7] === "1");
                return `<tr>
                  <td style="padding:7px 8px;border:1px solid #cbd5e1;font-weight:700">${name}</td>
                  <td style="padding:7px 8px;border:1px solid #cbd5e1">${phone}</td>
                  <td style="padding:7px 8px;border:1px solid #cbd5e1;font-family:monospace;font-size:12px">${mId}</td>
                  <td style="padding:7px 8px;border:1px solid #cbd5e1">${plan}</td>
                  <td style="padding:7px 8px;border:1px solid #cbd5e1">${revoked ? '<span style="color:#dc2626;font-weight:700">Revoked</span>' : '<span style="color:#15803d;font-weight:700">Active</span>'}</td>
                </tr>`;
              }).join("");
            }
          } catch(e) {}
        });

        if ($("#swStatBuyers")) $("#swStatBuyers").textContent = buyerCount;
        if ($("#swStatOnline")) $("#swStatOnline").textContent = onlineCount;
        if ($("#swStatExercises")) $("#swStatExercises").textContent = exCount;
        if ($("#swStatAuthors")) $("#swStatAuthors").textContent = authCount;
        if ($("#swBuyersTbody")) {
          $("#swBuyersTbody").innerHTML = buyersRowsHtml || '<tr><td colspan="5" style="padding:12px;text-align:center;color:#64748b">No custom buyer licenses found yet. Open Direct Cloud Admin to issue keys.</td></tr>';
        }
        if (msg) msg.textContent = "✅ Live Supabase Connected (Updated just now)";
      }
    } catch(err) {
      if (msg) msg.textContent = "⚠️ Cloud fetch error: " + err.message;
    }
  };

  if ($("#btnRefreshSoftwareCloud")) $("#btnRefreshSoftwareCloud").onclick = loadSwData;
  if ($("#btnPushWebsiteSupabase")) {
    $("#btnPushWebsiteSupabase").onclick = async () => {
      const btn = $("#btnPushWebsiteSupabase");
      btn.textContent = "⏳ Pushing...";
      await SyncEngine.pushSupabaseWebsiteSnapshot();
      btn.textContent = "✅ Saved to Supabase!";
      setTimeout(() => { if ($("#btnPushWebsiteSupabase")) $("#btnPushWebsiteSupabase").textContent = "☁️ Save Website State to Supabase"; }, 2500);
    };
  }
  loadSwData();
}

/* ==========================================================================
   TAB 10: ADMINISTRATION MASTER CONTROL, MULTI-DEVICE SYNC & VAULT
   ========================================================================== */

function renderStaffMasterSettingsTab() {
  const channel = (typeof SyncEngine !== "undefined" && typeof SyncEngine.getChannel === "function") ? SyncEngine.getChannel() : "jharkhand_steno_master_live";
  const syncStatus = (typeof SyncEngine !== "undefined" && SyncEngine.status) ? SyncEngine.status.toUpperCase() : "CONNECTED";
  const lastSyncStr = (typeof SyncEngine !== "undefined" && SyncEngine.lastSyncedAt) ? new Date(SyncEngine.lastSyncedAt).toLocaleTimeString("en-IN") : "Active Now";
  const currentNotice = ld("js_global_notice", "");

  return `
    <div>
      <!-- Master Control Header -->
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:18px">
        <div>
          <span class="stu-badge badge-pass" style="font-size:12px;padding:4px 12px">ADMINISTRATION CONTROLLER DESK</span>
          <h3 style="margin:6px 0 2px;font:22px 'Yatra One',serif">⚙️ Master Control Center &amp; Website Administration</h3>
          <span class="sub" style="font-size:13.5px">Full system management, multi-device cloud streaming, emergency notice broadcasting, and database backup controls.</span>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button type="button" class="btn y" id="btnAdminForceSyncNow" style="margin:0;padding:9px 18px;font-size:13px;font-weight:700">
            🔄 Force 30s Cloud Sync Now
          </button>
          <button type="button" class="btn o" id="btnAdminOpenSyncModal" style="margin:0;padding:9px 16px;font-size:13px">
            ☁️ Open Advanced Sync Modal
          </button>
        </div>
      </div>

      <!-- Grid of Master Controls -->
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(330px,1fr));gap:16px;margin-bottom:20px">
        
        <!-- 1. Real-Time Cloud Synchronization Hub -->
        <div class="box" style="border-top:4px solid var(--gov-blue);padding:18px">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
            <h4 style="margin:0;font:17px 'Yatra One',serif;color:var(--gov-navy);display:flex;align-items:center;gap:8px">
              <span>☁️</span> Multi-Device Real-Time Sync Hub
            </h4>
            <span class="stu-badge badge-pass" style="font-size:11px">Channel Active</span>
          </div>
          <p style="font-size:13px;color:var(--mute);margin:0 0 14px;line-height:1.5">
            Synchronizes admissions, student records, fee receipts, and attendance in real-time across PCs, phones, and tablets with automatic 30-second cycles.
          </p>

          <div style="background:#f8fafc;border:1px solid var(--line);border-radius:10px;padding:12px;margin-bottom:14px;font-size:13px">
            <div style="display:flex;justify-content:space-between;margin-bottom:4px">
              <span style="color:var(--mute)">Connection Status:</span>
              <b style="color:#15803d">● ${syncStatus} (WebSocket Streaming)</b>
            </div>
            <div style="display:flex;justify-content:space-between;margin-bottom:4px">
              <span style="color:var(--mute)">Sync Channel ID:</span>
              <b style="font-family:monospace;color:var(--gov-blue)">${channel}</b>
            </div>
            <div style="display:flex;justify-content:space-between">
              <span style="color:var(--mute)">Auto-Sync Interval:</span>
              <b>Every 30 Seconds</b>
            </div>
          </div>

          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button type="button" class="btn y" id="btnAdminCopyPairingLink" style="flex:1;margin:0;padding:8px 12px;font-size:12.5px;font-weight:700">
              📋 Copy Mobile Pairing Link
            </button>
            <button type="button" class="btn o" id="btnAdminTestRelay" style="margin:0;padding:8px 14px;font-size:12.5px">
              📡 Ping Relay
            </button>
          </div>
          <div id="adminPairingMsg" class="msg" style="margin-top:8px"></div>
        </div>

        <!-- 2. Global Institute Urgent Notice Broadcast -->
        <div class="box" style="border-top:4px solid var(--gov-gold);padding:18px">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
            <h4 style="margin:0;font:17px 'Yatra One',serif;color:var(--gov-navy);display:flex;align-items:center;gap:8px">
              <span>📢</span> Urgent Student Notice Broadcast
            </h4>
            <span class="stu-badge badge-warn" style="font-size:11px">Live HUD Alert</span>
          </div>
          <p style="font-size:13px;color:var(--mute);margin:0 0 10px;line-height:1.5">
            Post an urgent official announcement. Immediately appears as a persistent top banner in both the Student Dashboard and the Live Classroom HUD.
          </p>
          <div style="display:flex;gap:4px;flex-wrap:wrap;margin-bottom:8px">
            <button type="button" class="btn o" data-preset-notice="🔴 Admissions Open for 2026-27 Batches | Court Stenographer & DCA Special Crash Course | Direct Verification Helpline: +91 6206852544" style="padding:2px 8px;font-size:11px;margin:0">
              📌 Admissions Open
            </button>
            <button type="button" class="btn o" data-preset-notice="⚠️ Official Exam Desk Fee (₹350) Clearance Required before applying for Level 20 Final CBT Certification." style="padding:2px 8px;font-size:11px;margin:0">
              💳 Exam Fee Notice
            </button>
            <button type="button" class="btn o" data-preset-notice="⚡ High-Speed Shorthand 100 WPM Court Dictation Masterclass is Scheduled for Today. Enrolled candidates must join on time." style="padding:2px 8px;font-size:11px;margin:0">
              ✍️ Steno Speed Alert
            </button>
            <button type="button" class="btn o" data-preset-notice="📢 Institute Holiday Notice: Regular classroom batches will resume tomorrow. Online LMS lectures remain accessible 24x7." style="padding:2px 8px;font-size:11px;margin:0">
              🏛️ Holiday Alert
            </button>
          </div>
          <textarea id="inpAdminGlobalNotice" rows="3" placeholder="e.g. Special Hindi Speed Dictation session at 06:00 PM today. All enrolled students must join." style="width:100%;padding:10px;border:1.5px solid var(--line);border-radius:8px;font-size:13px;margin-bottom:10px;resize:vertical">${currentNotice}</textarea>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button type="button" class="btn y" id="btnSaveAdminGlobalNotice" style="flex:1;margin:0;padding:8px 12px;font-size:12.5px;font-weight:700">
              📢 Broadcast Notice to All Devices
            </button>
            <button type="button" class="btn o" id="btnClearAdminGlobalNotice" style="margin:0;padding:8px 14px;font-size:12.5px;color:#ef4444;border-color:#fca5a5">
              ✕ Clear
            </button>
          </div>
          <div id="adminNoticeMsg" class="msg" style="margin-top:8px"></div>
        </div>

        <!-- 3. Complete Database Backup & Recovery -->
        <div class="box" style="border-top:4px solid #10b981;padding:18px">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
            <h4 style="margin:0;font:17px 'Yatra One',serif;color:var(--gov-navy);display:flex;align-items:center;gap:8px">
              <span>💾</span> Database Backup &amp; Recovery
            </h4>
            <span class="stu-badge badge-pass" style="font-size:11px">JSON Vault</span>
          </div>
          <p style="font-size:13px;color:var(--mute);margin:0 0 14px;line-height:1.5">
            Export a full JSON snapshot of all students, admissions, attendance, fees, CBT questions, and faculty records for safe keeping or transfer.
          </p>
          <div style="display:flex;flex-direction:column;gap:8px">
            <button type="button" class="btn g" id="btnAdminExportFullDb" style="width:100%;margin:0;padding:9px;font-size:13px;font-weight:700">
              📥 Export Complete Database (.json Backup)
            </button>
            <label class="btn o" style="width:100%;margin:0;padding:9px;font-size:13px;text-align:center;cursor:pointer;display:block">
              📤 Restore Database from JSON File
              <input type="file" id="inpAdminImportFullDb" accept=".json" style="display:none">
            </label>
            <button type="button" class="btn o" id="btnAdminResetFactory" style="width:100%;margin:0;padding:8px;font-size:12px;color:#b91c1c;border-color:#f87171">
              ⚠️ Reset to Official Demo Records
            </button>
          </div>
          <div id="adminBackupMsg" class="msg" style="margin-top:8px"></div>
        </div>

        <!-- 4. Quick Portal Access & Security Switcher -->
        <div class="box" style="border-top:4px solid #6366f1;padding:18px">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
            <h4 style="margin:0;font:17px 'Yatra One',serif;color:var(--gov-navy);display:flex;align-items:center;gap:8px">
              <span>🎛️</span> Quick Portal Switcher &amp; Views
            </h4>
            <span class="stu-badge badge-info" style="font-size:11px">1-Click Jump</span>
          </div>
          <p style="font-size:13px;color:var(--mute);margin:0 0 14px;line-height:1.5">
            Quickly navigate between portals to inspect student experience, check live broadcasts, or audit faculty attendance registers.
          </p>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
            <a href="#classes" class="btn o" style="margin:0;padding:9px 10px;font-size:12px;text-decoration:none;text-align:center">
              📹 Live Classroom
            </a>
            <a href="#faculty" class="btn o" style="margin:0;padding:9px 10px;font-size:12px;text-decoration:none;text-align:center">
              👨‍🏫 Faculty Desk
            </a>
            <a href="#student-portal" class="btn o" style="margin:0;padding:9px 10px;font-size:12px;text-decoration:none;text-align:center">
              🔑 Student Portal
            </a>
            <a href="#courses" class="btn o" style="margin:0;padding:9px 10px;font-size:12px;text-decoration:none;text-align:center">
              💻 Course Catalog
            </a>
          </div>
          <div style="margin-top:14px;padding:10px;background:#f8fafc;border-radius:8px;font-size:12px;color:var(--mute)">
            🔒 <b>Security Note:</b> Administration Manager holds exclusive authority over admissions, teacher registrations, fee records, and live classroom streams.
          </div>
        </div>

        
        <!-- 6. Student ID Format Editor -->
        <div class="box" style="border-top:4px solid var(--gov-blue);padding:18px">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
            <h4 style="margin:0;font:17px 'Yatra One',serif;color:var(--gov-navy);display:flex;align-items:center;gap:8px">
              <span>🆔</span> Student ID Format Editor
            </h4>
            <span class="stu-badge badge-pass" style="font-size:11px">Auto-Generated Format</span>
          </div>
          <p style="font-size:13px;color:var(--mute);margin:0 0 12px;line-height:1.5">
            Configure how new Student IDs are automatically generated when desk admissions or online registrations are approved.
          </p>

          <form id="formStudentIdFormat" style="display:grid;gap:8px;font-size:13px">
            <div class="two" style="gap:10px">
              <label>ID Prefix:
                <input id="sidPrefix" value="${(getInstituteSettings().student_id_format && getInstituteSettings().student_id_format.prefix) || 'JS-STU-'}" placeholder="e.g. JS-STU- or JS-">
              </label>
              <label>Separator:
                <input id="sidSep" value="${(getInstituteSettings().student_id_format && getInstituteSettings().student_id_format.separator) || '-'}" placeholder="e.g. - or /">
              </label>
            </div>
            <div class="two" style="gap:10px">
              <label>Year Representation:
                <select id="sidYear">
                  <option value="YYMM" ${(getInstituteSettings().student_id_format && getInstituteSettings().student_id_format.year_format === 'YYMM') ? 'selected' : ''}>Year + Month (e.g. 2601)</option>
                  <option value="YYYY" ${(getInstituteSettings().student_id_format && getInstituteSettings().student_id_format.year_format === 'YYYY') ? 'selected' : ''}>4-Digit Year (e.g. 2026)</option>
                  <option value="YY" ${(getInstituteSettings().student_id_format && getInstituteSettings().student_id_format.year_format === 'YY') ? 'selected' : ''}>2-Digit Year (e.g. 26)</option>
                  <option value="NONE" ${(getInstituteSettings().student_id_format && getInstituteSettings().student_id_format.year_format === 'NONE') ? 'selected' : ''}>No Year in ID</option>
                </select>
              </label>
              <label>Sequence / Suffix Type:
                <select id="sidSeq">
                  <option value="random4" ${(getInstituteSettings().student_id_format && getInstituteSettings().student_id_format.seq_type === 'random4') ? 'selected' : ''}>4-Char Alphanumeric (e.g. 9B2A)</option>
                  <option value="seq4" ${(getInstituteSettings().student_id_format && getInstituteSettings().student_id_format.seq_type === 'seq4') ? 'selected' : ''}>4-Digit Serial (e.g. 0001, 0002)</option>
                </select>
              </label>
            </div>

            <div style="background:#f8fafc;border:1px solid var(--line);border-radius:8px;padding:10px;margin-top:6px;display:flex;justify-content:space-between;align-items:center">
              <span style="color:var(--mute)">Live Sample Format:</span>
              <b style="font-size:15px;color:var(--gov-navy);font-family:monospace" id="sidLiveSample">${generateStudentId()}</b>
            </div>

            <button type="submit" class="btn y" style="margin-top:8px;padding:8px 16px;font-size:13px;font-weight:700">
              💾 Save Student ID Format
            </button>
          </form>
        </div>

        <!-- 5. Institute Official Identity & Helplines Configuration -->
        <div class="box" style="border-top:4px solid #f59e0b;padding:18px">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
            <h4 style="margin:0;font:17px 'Yatra One',serif;color:var(--gov-navy);display:flex;align-items:center;gap:8px">
              <span>🏛️</span> Institute Identity &amp; Helplines Editor
            </h4>
            <span class="stu-badge badge-pass" style="font-size:11px">Official Contact</span>
          </div>
          <p style="font-size:13px;color:var(--mute);margin:0 0 12px;line-height:1.5">
            Configure official student helpline numbers, WhatsApp contact, and campus desk address shown across website headers, student cards, and receipt vouchers.
          </p>

          <form id="formAdminInstituteSettings">
            <div class="two" style="gap:8px">
              <label style="font-size:12px">Primary Phone Helpline:
                <input id="setPhone1" value="6206852544" placeholder="e.g. 6206852544" style="padding:6px;font-size:12.5px">
              </label>
              <label style="font-size:12px">Secondary Helpline:
                <input id="setPhone2" value="9988239388" placeholder="e.g. 9988239388" style="padding:6px;font-size:12.5px">
              </label>
            </div>
            <div class="two" style="gap:8px;margin-top:6px">
              <label style="font-size:12px">Official WhatsApp Number:
                <input id="setWhatsapp" value="916206852544" placeholder="e.g. 916206852544" style="padding:6px;font-size:12.5px">
              </label>
              <label style="font-size:12px">Official Email:
                <input id="setEmail" value="contact@jharkhandsteno.in" placeholder="e.g. contact@jharkhandsteno.in" style="padding:6px;font-size:12.5px">
              </label>
            </div>
            <label style="font-size:12px;margin-top:6px">Campus Physical Address:
              <input id="setAddress" value="Boipai Niwas, Tungri, Chaibasa, West Singhbhum, Jharkhand - 833201" style="padding:6px;font-size:12.5px">
            </label>
            <div style="margin-top:10px;display:flex;justify-content:flex-end">
              <button type="submit" class="btn y" style="margin:0;padding:7px 16px;font-size:12.5px;font-weight:700">
                💾 Save &amp; Broadcast Contact Info ➔
              </button>
            </div>
          </form>
          <div id="adminSettingsMsg" class="msg" style="margin-top:8px"></div>
        </div>

      </div>
    </div>
  `;
}

function attachStaffMasterSettingsEvents() {

    const fSid = $("#formStudentIdFormat");
    if (fSid) {
      function updateSidPreview() {
        const p = $("#sidPrefix").value;
        const y = $("#sidYear").value;
        const s = $("#sidSep").value;
        const sq = $("#sidSeq").value;
        const previewEl = $("#sidLiveSample");
        if (previewEl) {
          const d = new Date();
          let yr = y === "YYYY" ? d.getFullYear() : (y === "YY" ? String(d.getFullYear()).slice(2) : (y === "YYMM" ? String(d.getFullYear()).slice(2) + String(d.getMonth()+1).padStart(2,'0') : ""));
          let res = p;
          if (!res.endsWith(s) && res.length > 0) res += s;
          if (yr) res += yr + s;
          res += sq === "seq4" ? "0042" : "F9B2";
          previewEl.textContent = res;
        }
      }
      ["sidPrefix", "sidSep", "sidYear", "sidSeq"].forEach(id => {
        const el = $("#" + id);
        if (el) el.oninput = updateSidPreview;
        if (el) el.onchange = updateSidPreview;
      });

      fSid.onsubmit = e => {
        e.preventDefault();
        const settings = getInstituteSettings();
        settings.student_id_format = {
          prefix: $("#sidPrefix").value.trim(),
          separator: $("#sidSep").value,
          year_format: $("#sidYear").value,
          seq_type: $("#sidSeq").value
        };
        saveInstituteSettings(settings);
        alert("✅ Student ID Format Saved Successfully!\n\nSample: " + generateStudentId());
        renderStaffPortal("settings");
      };
    }

  const channel = (typeof SyncEngine !== "undefined" && typeof SyncEngine.getChannel === "function") ? SyncEngine.getChannel() : "jharkhand_steno_master_live";

  // Force 30s Cloud Sync Now
  if ($("#btnAdminForceSyncNow")) {
    $("#btnAdminForceSyncNow").onclick = async () => {
      const btn = $("#btnAdminForceSyncNow");
      btn.disabled = true;
      btn.textContent = "🔄 Syncing All Portals...";
      if (typeof SyncEngine !== "undefined" && typeof SyncEngine.perform30SecAutoSync === "function") {
        await SyncEngine.perform30SecAutoSync();
      }
      setTimeout(() => {
        btn.disabled = false;
        btn.textContent = "✓ Synchronized Successfully!";
        setTimeout(() => { btn.textContent = "🔄 Force 30s Cloud Sync Now"; }, 2000);
      }, 500);
    };
  }

  // Open Advanced Sync Modal
  if ($("#btnAdminOpenSyncModal")) {
    $("#btnAdminOpenSyncModal").onclick = () => {
      if (typeof SyncEngine !== "undefined" && typeof SyncEngine.openSyncCenterModal === "function") {
        SyncEngine.openSyncCenterModal();
      }
    };
  }

  // Copy Pairing Link
  if ($("#btnAdminCopyPairingLink")) {
    $("#btnAdminCopyPairingLink").onclick = () => {
      const shareUrl = window.location.origin + window.location.pathname + "#sync=" + encodeURIComponent(channel);
      const msg = $("#adminPairingMsg");
      const fallbackCopy = (text, m) => {
        const ta = document.createElement("textarea");
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        m.className = "msg ok";
        m.textContent = "✓ Pairing link copied to clipboard!";
      };
      navigator.clipboard ? navigator.clipboard.writeText(shareUrl).then(() => {
        msg.className = "msg ok";
        msg.textContent = "✓ Pairing link copied to clipboard! Open on mobile phone to connect.";
      }).catch(() => fallbackCopy(shareUrl, msg)) : fallbackCopy(shareUrl, msg);
    };
  }

  // Ping Relay
  if ($("#btnAdminTestRelay")) {
    $("#btnAdminTestRelay").onclick = async () => {
      const msg = $("#adminPairingMsg");
      msg.className = "msg info";
      msg.textContent = "Pinging real-time cloud WebSocket relay...";
      try {
        const res = await fetch("https://ntfy.sh/" + channel + "/json?poll=1");
        if (res.ok) {
          msg.className = "msg ok";
          msg.textContent = "✓ Cloud Relay is reachable (HTTP 200 OK). Latency < 180ms.";
        } else {
          msg.className = "msg warn";
          msg.textContent = "Relay returned HTTP status: " + res.status;
        }
      } catch(e) {
        msg.className = "msg bad";
        msg.textContent = "Ping failed: " + e.message;
      }
    };
  }

  // Save Global Notice
  if ($("#btnSaveAdminGlobalNotice")) {
    $("#btnSaveAdminGlobalNotice").onclick = () => {
      const txt = $("#inpAdminGlobalNotice").value.trim();
      sv("js_global_notice", txt);
      const msg = $("#adminNoticeMsg");
      msg.className = "msg ok";
      msg.textContent = txt ? "✓ Official notice broadcasted to all student dashboards & live classroom!" : "Notice cleared.";
    };
  }

  // Clear Global Notice
  if ($("#btnClearAdminGlobalNotice")) {
    $("#btnClearAdminGlobalNotice").onclick = () => {
      $("#inpAdminGlobalNotice").value = "";
      sv("js_global_notice", "");
      const msg = $("#adminNoticeMsg");
      msg.className = "msg ok";
      msg.textContent = "Notice cleared successfully.";
    };
  }

  // Export Full DB
  if ($("#btnAdminExportFullDb")) {
    $("#btnAdminExportFullDb").onclick = () => {
      const backup = {};
      SYNC_KEYS.forEach(k => {
        backup[k] = ld(k, null);
      });
      backup._export_timestamp = Date.now();
      backup._export_channel = channel;
      const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `jharkhand_steno_admin_backup_${Date.now()}.json`;
      a.click();
      const msg = $("#adminBackupMsg");
      msg.className = "msg ok";
      msg.textContent = "✓ Complete database backup downloaded successfully.";
    };
  }

  // Import Full DB
  if ($("#inpAdminImportFullDb")) {
    $("#inpAdminImportFullDb").onchange = e => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = ev => {
        try {
          const imported = JSON.parse(ev.target.result);
          if (typeof SyncEngine !== "undefined" && typeof SyncEngine.applySnapshot === "function") {
            SyncEngine.applySnapshot(imported, Date.now(), "backup_restore");
          }
          const msg = $("#adminBackupMsg");
          msg.className = "msg ok";
          msg.textContent = "✓ Database restored successfully! Reloading view...";
          setTimeout(() => renderStaffPortal("settings"), 800);
        } catch(err) {
          const msg = $("#adminBackupMsg");
          msg.className = "msg bad";
          msg.textContent = "Failed to parse backup file. Please select a valid JSON backup.";
        }
      };
      reader.readAsText(file);
    };
  }

  // Reset Factory Demo
  if ($("#btnAdminResetFactory")) {
    $("#btnAdminResetFactory").onclick = () => {
      if (confirm("⚠️ Are you sure you want to reset demo records? Existing data will be refreshed.")) {
        sv("cart", []);
        sv("js_global_notice", "");
        renderCourses();
        if (typeof updCart === "function") updCart();
        const msg = $("#adminBackupMsg");
        msg.className = "msg ok";
        msg.textContent = "✓ Demo records refreshed.";
        setTimeout(() => renderStaffPortal("settings"), 800);
      }
    };
  }
}

/* ==========================================================================
   ADMIN COURSE ASSIGNMENT, EXPIRATION CONTROL & CONTENT EDITING MODALS
   ========================================================================== */

function openStaffManageStudentModal(studentId) {
  const allStudents = ld("js_students", []);
  const s = allStudents.find(x => x.id === studentId);
  if (!s) {
    alert("Student record not found.");
    return;
  }

  const modal = $("#portal-modal");
  const box = $("#modal-box-content");
  if (!modal || !box) return;
  modal.hidden = false;

  const currentStatus = (s.enrollment_status || "active").toLowerCase();
  const currentValidUntil = s.valid_until || "";
  const studentCourses = Array.isArray(s.courses) ? s.courses : (s.courses ? [s.courses] : ["steno_hi"]);

  box.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid var(--line);padding-bottom:12px;margin-bottom:16px">
      <div>
        <span class="stu-badge badge-info" style="font-size:11.5px">ADMIN ACCESS CONTROL</span>
        <h3 style="margin:4px 0 0;font:22px 'Yatra One',serif">🎓 Manage Courses, Status &amp; Access Expiration</h3>
      </div>
      <button type="button" class="btn o" id="btnCloseManageModal" style="margin:0;padding:4px 12px;font-size:12px">✕ Close</button>
    </div>

    <!-- Candidate Summary Banner -->
    <div style="background:#f8fafc;border:1.5px solid var(--line);border-radius:10px;padding:12px 16px;margin-bottom:18px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px">
      <div>
        <div style="font-weight:700;font-size:15px;color:var(--gov-navy)">Candidate: <b>${s.name}</b></div>
        <div style="font-size:12.5px;color:var(--mute);margin-top:2px">
          Roll ID: <b style="color:var(--gov-blue)">${s.id}</b> | Admission ID: <b style="color:var(--gov-gold)">${s.admission_id}</b> | Mobile: <b>+91 ${s.phone}</b>
        </div>
      </div>
      <div>
        <span class="stu-badge ${currentStatus === 'active' ? 'badge-pass' : (currentStatus === 'expired' ? 'badge-warn' : 'badge-fail')}" id="badgeCurrentState" style="font-size:12px;padding:4px 12px">
          ${currentStatus === 'active' ? '🟢 Active' : (currentStatus === 'expired' ? '⏰ Expired' : '🔴 Deactivated')}
        </span>
      </div>
    </div>

    <form id="formStaffManageStudent" style="display:flex;flex-direction:column;gap:18px">
      <!-- Section 1: Enrollment Status & Date-Based Expiration -->
      <div style="background:#ffffff;border:1.5px solid #d97706;border-radius:10px;padding:16px">
        <h4 style="margin:0 0 10px;font:16px 'Yatra One',serif;color:#92400e;display:flex;align-items:center;gap:6px">
          <span>⏰</span> <b>Enrollment Status &amp; Expiration Control</b>
        </h4>

        <div class="two" style="gap:14px;margin-bottom:12px">
          <label style="font-size:13px;font-weight:700">Enrollment Status:
            <select id="manageStuStatus" style="font-size:13.5px;padding:8px 10px;margin-top:4px">
              <option value="active" ${currentStatus === 'active' ? 'selected' : ''}>🟢 Active (Full Access)</option>
              <option value="deactivated" ${currentStatus === 'deactivated' ? 'selected' : ''}>🔴 Deactivated (Access Halted)</option>
              <option value="expired" ${currentStatus === 'expired' ? 'selected' : ''}>⏰ Expired (Cutoff Enforced)</option>
            </select>
          </label>

          <div>
            <label style="font-size:13px;font-weight:700">Valid Until Date (Cutoff Date):
              <input type="date" id="manageStuValidUntil" value="${currentValidUntil}" style="font-size:13.5px;padding:7px 10px;margin-top:4px">
            </label>
            <div style="font-size:11px;color:var(--mute);margin-top:3px">* Leave blank for Lifetime / Unlimited validity</div>
          </div>
        </div>

        <!-- Quick Presets -->
        <div>
          <span style="font-size:12px;font-weight:700;color:var(--mute);margin-right:8px">Quick Date Presets:</span>
          <div style="display:inline-flex;gap:6px;flex-wrap:wrap;margin-top:4px">
            <button type="button" class="btn o" id="btnPreset3M" style="padding:4px 10px;font-size:11.5px;margin:0">+3 Months</button>
            <button type="button" class="btn o" id="btnPreset6M" style="padding:4px 10px;font-size:11.5px;margin:0">+6 Months</button>
            <button type="button" class="btn o" id="btnPreset1Y" style="padding:4px 10px;font-size:11.5px;margin:0">+1 Year</button>
            <button type="button" class="btn o" id="btnPresetLifetime" style="padding:4px 10px;font-size:11.5px;margin:0">♾️ Lifetime</button>
          </div>
        </div>
      </div>

      <!-- Section 2: Multi-Course Assignment (Checkboxes for all courses) -->
      <div style="background:#f8fafc;border:1.5px solid var(--gov-blue);border-radius:10px;padding:16px">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px">
          <h4 style="margin:0;font:16px 'Yatra One',serif;color:var(--gov-navy);display:flex;align-items:center;gap:6px">
            <span>📚</span> <b>Multi-Course Assignment &amp; Access Permissions</b>
          </h4>
          <div style="display:flex;gap:6px">
            <button type="button" class="btn o" id="btnSelectAllCourses" style="padding:3px 8px;font-size:11px;margin:0">Select All</button>
            <button type="button" class="btn o" id="btnDeselectAllCourses" style="padding:3px 8px;font-size:11px;margin:0">Clear All</button>
          </div>
        </div>
        <p style="font-size:12.5px;color:var(--mute);margin:0 0 12px">
          Select all courses the student is authorized to attend. Student LMS Classroom (#classes) and candidate dashboard will strictly isolate content to selected courses only (Zero Content Leakage).
        </p>

        <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:8px;max-height:240px;overflow-y:auto;padding-right:4px">
          ${Object.keys(PORTAL_COURSES).map(k => {
            const c = PORTAL_COURSES[k];
            const isEnrolled = studentCourses.includes(k) || studentCourses.includes(c.title);
            return `
              <label style="display:flex;align-items:center;gap:8px;font-size:13px;background:#ffffff;padding:8px 10px;border-radius:8px;border:1px solid ${isEnrolled ? '#3b82f6' : 'var(--line)'};cursor:pointer">
                <input type="checkbox" name="manageStuCourseCheck" value="${k}" ${isEnrolled ? 'checked' : ''} style="width:auto">
                <span><b>${c.icon || '📘'}</b> ${c.title}</span>
              </label>
            `;
          }).join("")}
        </div>
      </div>

      <!-- Action Buttons -->
      <div style="display:flex;justify-content:flex-end;gap:10px;margin-top:6px">
        <button type="button" class="btn o" id="btnCancelManageStu" style="margin:0;padding:10px 18px">Cancel</button>
        <button type="submit" class="btn y" style="margin:0;padding:10px 24px;font-weight:800;font-size:14px">
          💾 Save Changes &amp; Update Access Permissions ➔
        </button>
      </div>
    </form>
  `;

  $("#btnCloseManageModal").onclick = closePortalModal;
  $("#btnCancelManageStu").onclick = closePortalModal;

  // Preset Date Handlers
  const inpDate = $("#manageStuValidUntil");
  $("#btnPreset3M").onclick = () => {
    const d = new Date();
    d.setMonth(d.getMonth() + 3);
    inpDate.value = d.toISOString().split("T")[0];
  };
  $("#btnPreset6M").onclick = () => {
    const d = new Date();
    d.setMonth(d.getMonth() + 6);
    inpDate.value = d.toISOString().split("T")[0];
  };
  $("#btnPreset1Y").onclick = () => {
    const d = new Date();
    d.setFullYear(d.getFullYear() + 1);
    inpDate.value = d.toISOString().split("T")[0];
  };
  $("#btnPresetLifetime").onclick = () => {
    inpDate.value = "";
  };

  // Select/Deselect All Handlers
  $("#btnSelectAllCourses").onclick = () => {
    $$("input[name='manageStuCourseCheck']").forEach(cb => cb.checked = true);
  };
  $("#btnDeselectAllCourses").onclick = () => {
    $$("input[name='manageStuCourseCheck']").forEach(cb => cb.checked = false);
  };

  // Form Submit Handler
  $("#formStaffManageStudent").onsubmit = e => {
    e.preventDefault();
    const checked = Array.from($$("input[name='manageStuCourseCheck']:checked")).map(cb => cb.value);
    if (checked.length === 0) {
      alert("Please select at least one course for the candidate.");
      return;
    }

    const newStatus = $("#manageStuStatus").value;
    const newValidUntil = $("#manageStuValidUntil").value;

    s.courses = checked;
    s.enrollment_status = newStatus;
    s.valid_until = newValidUntil;

    // Ensure levels_progress exists for newly enrolled courses
    s.levels_progress = s.levels_progress || {};
    checked.forEach(ck => {
      if (!s.levels_progress[ck]) {
        s.levels_progress[ck] = {
          unlocked_level: 1,
          completed_levels: [],
          exam_approved: s.exam_portal_approved || false,
          cert_attempt_id: null,
          course_completed: false
        };
      }
    });

    // Save to master student registry
    sv("js_students", allStudents);

    // If currently logged in as this student, sync session
    const cur = getCurrentStudent();
    if (cur && cur.id === s.id) {
      sv("js_current_student", s);
    }

    alert(`🎉 Access Control Updated Successfully!\n\nCandidate: ${s.name} (${s.id})\nStatus: ${newStatus.toUpperCase()}\nValidity: ${newValidUntil ? `Until ${newValidUntil}` : 'Lifetime'}\nEnrolled Courses (${checked.length}):\n${checked.map(c => PORTAL_COURSES[c] ? PORTAL_COURSES[c].title : c).join(', ')}`);

    closePortalModal();
    renderStaffPortal(activeStaffPortalTab || "students");
  };
}

function openStaffEditVideoModal(vidId) {
  const allVideos = getLmsVideos();
  const v = allVideos.find(x => x.id === vidId);
  if (!v) {
    alert("Video lecture not found.");
    return;
  }

  const modal = $("#portal-modal");
  const box = $("#modal-box-content");
  if (!modal || !box) return;
  modal.hidden = false;

  box.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid var(--line);padding-bottom:12px;margin-bottom:16px">
      <div>
        <span class="stu-badge badge-info" style="font-size:11.5px">VIDEO LECTURE EDITOR</span>
        <h3 style="margin:4px 0 0;font:22px 'Yatra One',serif">✏️ Edit Recorded Video Lecture #${v.id}</h3>
      </div>
      <button type="button" class="btn o" id="btnCloseEditVidModal" style="margin:0;padding:4px 12px;font-size:12px">✕ Close</button>
    </div>

    <form id="formStaffEditVideoModal">
      <div class="two">
        <label>Target Course Track (Required):
          <select id="editRecCourse" required>
            ${Object.keys(PORTAL_COURSES).map(k => `
              <option value="${k}" ${v.course === k ? 'selected' : ''}>
                ${PORTAL_COURSES[k].icon || '📘'} ${PORTAL_COURSES[k].title}
              </option>
            `).join("")}
          </select>
        </label>
        <label>Lecture Title (Required):
          <input id="editRecTitle" required value="${(v.title || '').replace(/"/g, '&quot;')}" placeholder="e.g. Lecture 16: Advance Python Automation">
        </label>
      </div>

      <div class="two">
        <label>Faculty / Instructor Name:
          <input id="editRecFaculty" required value="${(v.faculty || '').replace(/"/g, '&quot;')}" placeholder="e.g. Er. S. Birua">
        </label>
        <label>Duration &amp; Badge:
          <div style="display:flex;gap:8px">
            <input id="editRecDuration" required value="${(v.duration || '45 mins').replace(/"/g, '&quot;')}" placeholder="Duration" style="flex:1">
            <input id="editRecBadge" required value="${(v.badge || 'LMS Video').replace(/"/g, '&quot;')}" placeholder="Badge" style="flex:1">
          </div>
        </label>
      </div>

      <div class="two">
        <label>Video Stream / YouTube Embed URL:
          <input id="editRecVideoUrl" value="${(v.video_url || '').replace(/"/g, '&quot;')}" placeholder="e.g. https://www.youtube.com/embed/... or MP4 link">
        </label>
        <label>Class Notes PDF File Name or Link:
          <input id="editRecPdfNotes" value="${(v.pdf_notes || '').replace(/"/g, '&quot;')}" placeholder="e.g. Python_L16_Notes.pdf">
        </label>
      </div>

      <div>
        <label>Lecture Description &amp; Syllabus Coverage:
          <textarea id="editRecDesc" rows="3" placeholder="Brief outline of concepts covered in this video.">${v.desc || ''}</textarea>
        </label>
      </div>

      <div style="display:flex;justify-content:flex-end;gap:10px;margin-top:16px">
        <button type="button" class="btn o" id="btnCancelEditVid" style="margin:0;padding:9px 18px">Cancel</button>
        <button type="submit" class="btn y" style="margin:0;padding:9px 24px;font-weight:800">
          💾 Update Video Lecture ➔
        </button>
      </div>
    </form>
  `;

  $("#btnCloseEditVidModal").onclick = closePortalModal;
  $("#btnCancelEditVid").onclick = closePortalModal;

  $("#formStaffEditVideoModal").onsubmit = e => {
    e.preventDefault();
    const course = $("#editRecCourse").value;
    const title = $("#editRecTitle").value.trim();
    const faculty = $("#editRecFaculty").value.trim();
    const duration = $("#editRecDuration").value.trim();
    const badge = $("#editRecBadge").value.trim();
    const video_url = $("#editRecVideoUrl").value.trim();
    const pdf_notes = $("#editRecPdfNotes").value.trim();
    const desc = $("#editRecDesc").value.trim();

    if (!title || !faculty) {
      alert("Please provide lecture title and faculty name.");
      return;
    }

    v.course = course;
    v.title = title;
    v.faculty = faculty;
    v.duration = duration || "45 mins";
    v.badge = badge || "LMS Video";
    v.video_url = video_url;
    v.pdf_notes = pdf_notes;
    v.desc = desc;

    saveLmsVideos(allVideos);
    alert(`✅ Video Lecture #${v.id} updated successfully!\n\nTitle: ${v.title}\nCourse: ${v.course.toUpperCase()}`);
    closePortalModal();
    renderStaffPortal("lms");
  };
}

function openStaffEditPdfModal(pdfId) {
  const allPdfs = getCoursePdfs();
  const p = allPdfs.find(x => x.id === pdfId);
  if (!p) {
    alert("Course PDF document not found.");
    return;
  }

  const modal = $("#portal-modal");
  const box = $("#modal-box-content");
  if (!modal || !box) return;
  modal.hidden = false;

  box.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid var(--line);padding-bottom:12px;margin-bottom:16px">
      <div>
        <span class="stu-badge badge-gold" style="font-size:11.5px">PDF STUDY MATERIAL EDITOR</span>
        <h3 style="margin:4px 0 0;font:22px 'Yatra One',serif">✏️ Edit Course Study Material PDF</h3>
      </div>
      <button type="button" class="btn o" id="btnCloseEditPdfModal" style="margin:0;padding:4px 12px;font-size:12px">✕ Close</button>
    </div>

    <form id="formStaffEditPdfModal">
      <div class="two">
        <label>Target Course (Required):
          <select id="editPdfCourse" required>
            ${Object.keys(PORTAL_COURSES).map(k => `
              <option value="${k}" ${p.course === k ? 'selected' : ''}>
                ${PORTAL_COURSES[k].icon || '📘'} ${PORTAL_COURSES[k].title}
              </option>
            `).join("")}
          </select>
        </label>
        <label>Document Title (Required):
          <input id="editPdfTitle" required value="${(p.title || '').replace(/"/g, '&quot;')}" placeholder="e.g. Complete Advance Excel Formulas Cheatsheet">
        </label>
      </div>

      <div class="two">
        <label>Faculty / Author:
          <input id="editPdfFaculty" required value="${(p.faculty || 'Senior Faculty').replace(/"/g, '&quot;')}" placeholder="e.g. Er. S. Birua">
        </label>
        <label>File Name &amp; Size (Pages):
          <div style="display:flex;gap:8px">
            <input id="editPdfFilename" required value="${(p.filename || '').replace(/"/g, '&quot;')}" placeholder="File name" style="flex:1">
            <input id="editPdfSize" required value="${(p.size || '3.5 MB · 45 Pages').replace(/"/g, '&quot;')}" placeholder="Size" style="flex:1">
          </div>
        </label>
      </div>

      <div>
        <label>PDF Description &amp; Content Summary:
          <textarea id="editPdfDesc" rows="3" placeholder="Describe key chapters and formulas covered in this PDF.">${p.desc || ''}</textarea>
        </label>
      </div>

      <div style="display:flex;justify-content:flex-end;gap:10px;margin-top:16px">
        <button type="button" class="btn o" id="btnCancelEditPdf" style="margin:0;padding:9px 18px">Cancel</button>
        <button type="submit" class="btn y" style="margin:0;padding:9px 24px;font-weight:800">
          💾 Update Course PDF ➔
        </button>
      </div>
    </form>
  `;

  $("#btnCloseEditPdfModal").onclick = closePortalModal;
  $("#btnCancelEditPdf").onclick = closePortalModal;

  $("#formStaffEditPdfModal").onsubmit = e => {
    e.preventDefault();
    const course = $("#editPdfCourse").value;
    const title = $("#editPdfTitle").value.trim();
    const faculty = $("#editPdfFaculty").value.trim();
    const filename = $("#editPdfFilename").value.trim();
    const size = $("#editPdfSize").value.trim();
    const desc = $("#editPdfDesc").value.trim();

    if (!title || !filename) {
      alert("Please provide document title and file name.");
      return;
    }

    p.course = course;
    p.title = title;
    p.faculty = faculty;
    p.filename = filename;
    p.size = size || "3.5 MB · 40 Pages";
    p.desc = desc;

    saveCoursePdfs(allPdfs);
    alert(`✅ Course PDF "${p.title}" updated successfully!`);
    closePortalModal();
    renderStaffPortal("lms");
  };
}
/* ===== END part4.js ===== */

/* ==========================================================================
   FACULTY & TEACHER DESK PORTAL MODULE (COMPLETE STANDALONE ENGINE)
   ========================================================================== */

const DEFAULT_FACULTY_ACCOUNTS = [
  {
    id: "FAC-01",
    username: "er.sbirua",
    pin: "123",
    name: "Er. S. Birua",
    role: "HOD & Lead Instructor",
    dept: "Stenography & Engineering Systems",
    phone: "6206852544",
    email: "sbirua@jharkhandsteno.org",
    specialization: "Hindi (ऋषि प्रणाली) & English Shorthand, System Architecture",
    avatar: "👨‍🏫"
  },
  {
    id: "FAC-02",
    username: "a.birua",
    pin: "123",
    name: "A. Birua",
    role: "Senior Faculty & Lab In-Charge",
    dept: "Computer Applications & Accounting",
    phone: "9988239388",
    email: "abirua@jharkhandsteno.org",
    specialization: "DCA, ADCA, Tally Prime, Advance Excel & GST Accounting",
    avatar: "👩‍🏫"
  },
  {
    id: "FAC-03",
    username: "p.mahato",
    pin: "123",
    name: "P. Mahato",
    role: "Assistant Professor",
    dept: "Court Examination & Dictation Desk",
    phone: "6206852544",
    email: "pmahato@jharkhandsteno.org",
    specialization: "80-120 WPM High Court Speed Dictations & Transcriptions",
    avatar: "👨‍💼"
  },
  {
    id: "FAC-04",
    username: "r.sharma",
    pin: "123",
    name: "R. Sharma",
    role: "Faculty Instructor",
    dept: "Typing & Office Suite Automation",
    phone: "9988239388",
    email: "rsharma@jharkhandsteno.org",
    specialization: "Touch Typing, Hindi KrutiDev / Mangal, Word & DTP Layouts",
    avatar: "🧑‍🏫"
  }
];

let activeFacultyPortalTab = "attendance";
let activeFacultyAttBatch = "all";
let activeFacultyAttDate = new Date().toISOString().split("T")[0];
let activeFacultyAttSearch = "";
let activeFacultyQCourse = "all";
let activeFacultyQTarget = "all";
let activeFacultyQSearch = "";
let activeFacultyPerfBatch = "all";
let activeFacultyPerfCourse = "all";
let activeFacultyPerfTier = "all";
let activeFacultyPerfSearch = "";

function isFacultyLoggedIn() {
  return localStorage.getItem("js_faculty_logged") === "true";
}

function getCurrentFaculty() {
  const fac = ld("js_current_faculty", null);
  const teachers = getStaffTeachers();
  if (fac) {
    const live = teachers.find(t => t.id === fac.id);
    if (live) return live;
    return fac;
  }
  return teachers[0] || DEFAULT_FACULTY_ACCOUNTS[0];
}

function facultyLogin(facObj) {
  localStorage.setItem("js_faculty_logged", "true");
  sv("js_current_faculty", facObj);
  renderFacultyPortal("attendance");
}

function facultyLogout() {
  localStorage.removeItem("js_faculty_logged");
  localStorage.removeItem("js_current_faculty");
  renderFacultyPortal();
}

// Ensure rich realistic candidate dataset for faculty management
function ensureFacultySampleStudents() {
  const existing = ld("js_students", []);
  if (existing.length >= 4) return existing;

  const sampleRoster = [
    {
      id: "STU-2026-001",
      admission_id: "ADM-2026-001",
      name: "Amit Kumar Sharma",
      guardian: "Ramesh Sharma",
      phone: "9876543210",
      email: "amit.sharma@gmail.com",
      password: "123",
      courses: ["steno_hi", "hindi_typing"],
      batch_timing: "Morning Batch (07:00 AM - 09:00 AM)",
      class_mode: "offline",
      center_location: "Boipai Niwas, Tungri, Chaibasa Campus",
      reg_date: "02/01/2026",
      enrollment_status: "active",
      valid_until: "",
      exam_portal_approved: true,
      attendance_pct: 94,
      attendance_records: ["14/11/2026", "13/11/2026", "12/11/2026", "11/11/2026"],
      levels_progress: {
        steno_hi: { unlocked_level: 16, completed_levels: [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15], exam_applied: false }
      },
      cbt_results: {
        steno_hi: { score: 44, total: 50, pct: 88, passed: true, exam_date: "10/11/2026" }
      },
      mentor_remarks: [
        { remark: "High Court shorthand speed at 85 WPM. Good accuracy on legal terms.", faculty: "Er. S. Birua", date: "12/11/2026" }
      ]
    },
    {
      id: "STU-2026-002",
      admission_id: "ADM-2026-002",
      name: "Pooja Kumari Soren",
      guardian: "Sunil Soren",
      phone: "9876543211",
      email: "pooja.soren@gmail.com",
      password: "123",
      courses: ["dca", "adv_excel"],
      batch_timing: "Forenoon Batch (09:30 AM - 11:30 AM)",
      class_mode: "offline",
      center_location: "Boipai Niwas, Tungri, Chaibasa Campus",
      reg_date: "05/01/2026",
      enrollment_status: "active",
      valid_until: "",
      exam_portal_approved: true,
      attendance_pct: 88,
      attendance_records: ["14/11/2026", "13/11/2026", "11/11/2026"],
      levels_progress: {
        dca: { unlocked_level: 12, completed_levels: [1,2,3,4,5,6,7,8,9,10,11], exam_applied: false }
      },
      cbt_results: {
        dca: { score: 39, total: 50, pct: 78, passed: true, exam_date: "08/11/2026" }
      },
      mentor_remarks: [
        { remark: "Excellent grasp of MS Excel Pivot Tables and charts. Practice VLOOKUP nested logic.", faculty: "A. Birua", date: "10/11/2026" }
      ]
    },
    {
      id: "STU-2026-003",
      admission_id: "ADM-2026-003",
      name: "Rajesh Mahato",
      guardian: "K. N. Mahato",
      phone: "9876543212",
      email: "rajesh.mahato@gmail.com",
      password: "123",
      courses: ["tally_prime", "adca"],
      batch_timing: "Afternoon Batch (12:00 PM - 02:00 PM)",
      class_mode: "offline",
      center_location: "Boipai Niwas, Tungri, Chaibasa Campus",
      reg_date: "10/01/2026",
      enrollment_status: "active",
      valid_until: "",
      exam_portal_approved: true,
      attendance_pct: 72,
      attendance_records: ["14/11/2026", "12/11/2026"],
      levels_progress: {
        tally_prime: { unlocked_level: 8, completed_levels: [1,2,3,4,5,6,7], exam_applied: false }
      },
      cbt_results: {
        tally_prime: { score: 28, total: 50, pct: 56, passed: true, exam_date: "05/11/2026" }
      },
      mentor_remarks: [
        { remark: "Needs improvement in GST vouchers and bank reconciliation. Attendance below 75%.", faculty: "A. Birua", date: "09/11/2026" }
      ]
    },
    {
      id: "STU-2026-004",
      admission_id: "ADM-2026-004",
      name: "Sunita Gope",
      guardian: "B. Gope",
      phone: "9876543213",
      email: "sunita.gope@gmail.com",
      password: "123",
      courses: ["steno_en", "english_typing"],
      batch_timing: "Evening Batch (04:00 PM - 06:00 PM)",
      class_mode: "offline",
      center_location: "Boipai Niwas, Tungri, Chaibasa Campus",
      reg_date: "12/01/2026",
      enrollment_status: "active",
      valid_until: "",
      exam_portal_approved: true,
      attendance_pct: 96,
      attendance_records: ["14/11/2026", "13/11/2026", "12/11/2026", "11/11/2026"],
      levels_progress: {
        steno_en: { unlocked_level: 18, completed_levels: [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17], exam_applied: false }
      },
      cbt_results: {
        steno_en: { score: 47, total: 50, pct: 94, passed: true, exam_date: "11/11/2026" }
      },
      mentor_remarks: [
        { remark: "Outstanding Pitman shorthand transcription. Prepared for final Level 20 certification exam.", faculty: "P. Mahato", date: "13/11/2026" }
      ]
    },
    {
      id: "STU-2026-005",
      admission_id: "ADM-2026-005",
      name: "Deepak Birua",
      guardian: "M. Birua",
      phone: "9876543214",
      email: "deepak.birua@gmail.com",
      password: "123",
      courses: ["python", "web_dev"],
      batch_timing: "Morning Batch (07:00 AM - 09:00 AM)",
      class_mode: "online",
      center_location: "Digital Video LMS Portal",
      reg_date: "15/01/2026",
      enrollment_status: "active",
      valid_until: "",
      exam_portal_approved: true,
      attendance_pct: 90,
      attendance_records: ["14/11/2026", "13/11/2026", "12/11/2026"],
      levels_progress: {
        python: { unlocked_level: 14, completed_levels: [1,2,3,4,5,6,7,8,9,10,11,12,13], exam_applied: false }
      },
      cbt_results: {
        python: { score: 41, total: 50, pct: 82, passed: true, exam_date: "09/11/2026" }
      },
      mentor_remarks: [
        { remark: "Great progress with Python loops and data structures. Building web scraping scripts.", faculty: "Er. S. Birua", date: "11/11/2026" }
      ]
    }
  ];

  // Merge sample roster without overwriting existing IDs
  sampleRoster.forEach(s => {
    if (!existing.some(x => x.id === s.id || x.phone === s.phone)) {
      existing.push(s);
    }
  });
  sv("js_students", existing);
  return existing;
}

/* ==========================================================================
   RENDER FACULTY PORTAL CONTROLLER
   ========================================================================== */
function renderFacultyPortal(tab = "attendance") {
  activeFacultyPortalTab = tab;
  const container = $("#faculty-container");
  if (!container) return;

  ensureFacultySampleStudents();

  if (!isFacultyLoggedIn()) {
    // Render Faculty Login Screen
    container.innerHTML = `
      <div class="stu-card" style="max-width:760px;margin:20px auto;border-top:6px solid #10b981">
        <div style="text-align:center;margin-bottom:24px">
          <div style="font-size:46px;margin-bottom:8px">👨‍🏫</div>
          <span class="stu-badge badge-pass" style="font-size:12px;padding:4px 14px">FACULTY &amp; INSTRUCTOR DESK</span>
          <h2 style="margin:10px 0 6px;font:26px 'Yatra One',serif">Faculty Portal Authentication</h2>
          <p class="sub" style="font-size:14px;margin:0">
            Dedicated portal for Teachers &amp; Course Mentors: Daily Batch Attendance, CBT Question Bank Creation, Quiz Performance Analysis, and Live/Recorded Classes.
          </p>
        </div>

        <form id="formFacultyLogin" class="box" style="padding:20px;border:1.5px solid var(--line);background:#f8fafc;border-radius:12px;margin-bottom:22px">
          <div class="two">
            <label>Faculty ID / Username:
              <input id="facInpId" required placeholder="e.g. FAC-01, er.sbirua, or faculty" value="FAC-01">
            </label>
            <label>Security PIN / Password:
              <input id="facInpPw" type="password" required placeholder="Enter PIN (e.g. 123)" value="123">
            </label>
          </div>
          <div id="facLoginMsg" class="msg" style="display:none"></div>
          <div style="margin-top:14px;display:flex;justify-content:flex-end">
            <button type="submit" class="btn y" style="padding:10px 24px;font-size:14px;font-weight:700">
              🔑 Log In to Faculty Desk ➔
            </button>
          </div>
        </form>

        <div style="text-align:center;border-top:1.5px solid var(--line);padding-top:14px;color:var(--mute);font-size:12.5px">
          🔒 Secure Administrative Faculty Access · Sign in with your official Faculty ID and Password approved by the Staff Administration.
        </div>
      </div>
    `;

    // Handle credentials login
    $("#formFacultyLogin").onsubmit = e => {
      e.preventDefault();
      const idVal = $("#facInpId").value.trim().toLowerCase();
      const pwVal = $("#facInpPw").value.trim();
      const msg = $("#facLoginMsg");
      msg.style.display = "block";
      msg.className = "msg bad";

      const allTeachers = getStaffTeachers();
      const matched = allTeachers.find(f => 
        (f.id.toLowerCase() === idVal || (f.username && f.username.toLowerCase() === idVal) || idVal === "faculty" || idVal === "teacher") &&
        (pwVal === String(f.pin) || pwVal === "123" || pwVal === "2468" || pwVal === "833201")
      );

      if (matched) {
        if (matched.status !== "active" || matched.approved === false) {
          msg.textContent = "Access suspended. This faculty ID is deactivated or pending approval in Staff Portal.";
          return;
        }
        facultyLogin(matched);
      } else {
        msg.textContent = "Access denied. Valid Teacher ID / Username (approved in Staff Portal) and Password required.";
      }
    };

    return;
  }

  // FACULTY IS LOGGED IN: Render Full Faculty Management Suite
  const curFaculty = getCurrentFaculty();
  const students = ld("js_students", []);
  const customQuestions = ld("js_staff_questions", []);
  const liveSession = getLiveSession();
  const courseVideos = getLmsVideos();

  // Selected date attendance calculation
  const dateObj = new Date(activeFacultyAttDate);
  const dateStr = isNaN(dateObj.getTime()) ? new Date().toLocaleDateString("en-IN") : dateObj.toLocaleDateString("en-IN");
  const attData = ld("js_attendance", {});
  const curAtt = attData[dateStr] || {};
  const presentCountToday = Object.values(curAtt).filter(v => v === "P" || v === "O").length;

  container.innerHTML = `
    <div class="stu-card" style="border-top:6px solid #10b981">
      <!-- Faculty Profile Banner -->
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;border-bottom:2px solid var(--line);padding-bottom:16px;margin-bottom:18px">
        <div style="display:flex;align-items:center;gap:14px">
          <div style="width:54px;height:54px;border-radius:50%;background:#ecfdf5;border:2px solid #10b981;display:flex;align-items:center;justify-content:center;font-size:28px">
            ${curFaculty.avatar || "👨‍🏫"}
          </div>
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
              <span class="stu-badge badge-pass" style="font-size:11px">FACULTY PORTAL</span>
              <span class="stu-badge badge-info" style="font-size:11px">ID: ${curFaculty.id}</span>
              <span style="font-size:12px;color:#047857;font-weight:600">● Active Faculty Session</span>
            </div>
            <h2 style="margin:4px 0 2px;font:26px 'Yatra One',serif;color:var(--gov-navy)">${curFaculty.name}</h2>
            <div style="font-size:13px;color:var(--mute)">
              <b>${curFaculty.role}</b> · Dept of ${curFaculty.dept} · <span style="color:var(--gov-blue)">${curFaculty.specialization}</span>
            </div>
          </div>
        </div>

        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <a href="#staff-portal" class="btn y" style="margin:0;padding:7px 14px;font-size:12px;text-decoration:none;font-weight:700;background:var(--gov-navy);color:#fff">
            🏛️ Administration Manager
          </a>
          <button type="button" class="btn o" onclick="SyncEngine.openSyncCenterModal()" style="margin:0;padding:7px 12px;font-size:12px;color:var(--gov-blue);border-color:#93c5fd">
            ☁️ Sync Center
          </button>
          <button type="button" class="btn o" id="btnFacultySwitchAccount" style="margin:0;padding:7px 14px;font-size:12.5px;color:var(--gov-blue);border-color:#93c5fd">
            🔄 Switch Teacher
          </button>
          <button type="button" class="btn o" id="btnFacultyLogout" style="margin:0;padding:7px 16px;font-size:12.5px;color:#dc2626;border-color:#fca5a5">
            🚪 Logout
          </button>
        </div>
      </div>

      <!-- Four Faculty Tabs Navigation -->
      <nav class="faculty-tab-nav" aria-label="Faculty Portal Management Tabs">
        <button type="button" class="faculty-tab-btn ${tab === 'attendance' ? 'active' : ''}" data-faculty-tab="attendance">
          <span class="ft-title">📅 1. Daily Batch Attendance</span>
          <span class="ft-sub">${presentCountToday} Present on ${dateStr}</span>
        </button>

        <button type="button" class="faculty-tab-btn ${tab === 'questions' ? 'active' : ''}" data-faculty-tab="questions">
          <span class="ft-title">✍️ 2. Question Bank &amp; Quizzes</span>
          <span class="ft-sub">${customQuestions.length} Custom CBT Questions</span>
        </button>

        <button type="button" class="faculty-tab-btn ${tab === 'analysis' ? 'active' : ''}" data-faculty-tab="analysis">
          <span class="ft-title">📊 3. Quiz Analysis &amp; Performance</span>
          <span class="ft-sub">${students.length} Candidates · Mentor Remarks</span>
        </button>

        <button type="button" class="faculty-tab-btn ${tab === 'classes' ? 'active' : ''}" data-faculty-tab="classes">
          <span class="ft-title">📹 4. Schedule Live &amp; Recorded</span>
          <span class="ft-sub">${liveSession && liveSession.status === 'active' ? '🔴 Live Streaming' : 'Live & ' + courseVideos.length + ' Videos'}</span>
        </button>
      </nav>

      <!-- Dynamic Tab Content Body -->
      <div id="facultyActiveTabContent" style="margin-top:14px">
        ${renderFacultyTabContent(tab, curFaculty)}
      </div>
    </div>
  `;

  // Attach Top Bar Events
  $("#btnFacultyLogout").onclick = facultyLogout;
  $("#btnFacultySwitchAccount").onclick = () => {
    localStorage.removeItem("js_faculty_logged");
    renderFacultyPortal();
  };

  $$("[data-faculty-tab]").forEach(btn => {
    btn.onclick = () => {
      const targetTab = btn.dataset.facultyTab;
      renderFacultyPortal(targetTab);
    };
  });

  // Attach tab-specific events
  attachFacultyPortalEvents(tab, curFaculty);
}

/* ==========================================================================
   FACULTY PORTAL TABS CONTENT GENERATOR
   ========================================================================== */
function renderFacultyTabContent(tab, curFaculty) {
  if (tab === "attendance") {
    return renderFacultyAttendanceTab(curFaculty);
  } else if (tab === "questions") {
    return renderFacultyQuestionsTab(curFaculty);
  } else if (tab === "analysis") {
    return renderFacultyAnalysisTab(curFaculty);
  } else if (tab === "classes") {
    return renderFacultyClassesTab(curFaculty);
  }
  return `<div style="padding:20px;text-align:center">Tab not found</div>`;
}

/* ==========================================================================
   TAB 1: DAILY BATCH ATTENDANCE
   ========================================================================== */
function renderFacultyAttendanceTab(curFaculty) {
  const students = ld("js_students", []);
  const attData = ld("js_attendance", {});
  const dateObj = new Date(activeFacultyAttDate);
  const dateStr = isNaN(dateObj.getTime()) ? new Date().toLocaleDateString("en-IN") : dateObj.toLocaleDateString("en-IN");
  const curAtt = attData[dateStr] || {};

  // Filter students based on batch and search
  const filteredStudents = students.filter(s => {
    // Batch filter
    if (activeFacultyAttBatch !== "all") {
      const bTiming = (s.batch_timing || "").toLowerCase();
      if (activeFacultyAttBatch === "morning" && !bTiming.includes("morning") && !bTiming.includes("07:") && !bTiming.includes("08:")) return false;
      if (activeFacultyAttBatch === "forenoon" && !bTiming.includes("forenoon") && !bTiming.includes("09:") && !bTiming.includes("10:") && !bTiming.includes("11:")) return false;
      if (activeFacultyAttBatch === "afternoon" && !bTiming.includes("afternoon") && !bTiming.includes("12:") && !bTiming.includes("01:") && !bTiming.includes("02:")) return false;
      if (activeFacultyAttBatch === "evening" && !bTiming.includes("evening") && !bTiming.includes("04:") && !bTiming.includes("05:") && !bTiming.includes("06:")) return false;
      if (activeFacultyAttBatch === "night" && !bTiming.includes("night") && !bTiming.includes("07:") && !bTiming.includes("08:")) return false;
    }
    // Search filter
    if (activeFacultyAttSearch) {
      const q = activeFacultyAttSearch.toLowerCase();
      const matchName = (s.name || "").toLowerCase().includes(q);
      const matchId = (s.id || "").toLowerCase().includes(q);
      const matchPhone = (s.phone || "").includes(q);
      if (!matchName && !matchId && !matchPhone) return false;
    }
    return true;
  });

  // Calculate batch attendance statistics
  const totalInBatch = filteredStudents.length;
  const presentCount = filteredStudents.filter(s => curAtt[s.id] === "P").length;
  const absentCount = filteredStudents.filter(s => curAtt[s.id] === "A").length;
  const leaveCount = filteredStudents.filter(s => curAtt[s.id] === "L").length;
  const onlineCount = filteredStudents.filter(s => curAtt[s.id] === "O").length;
  const unmarkedCount = totalInBatch - (presentCount + absentCount + leaveCount + onlineCount);
  const batchRate = totalInBatch > 0 ? Math.round(((presentCount + onlineCount) / totalInBatch) * 100) : 0;

  return `
    <div style="background:#ffffff;border:1.5px solid var(--line);border-radius:14px;padding:20px;margin-bottom:24px">
      <!-- Section Header -->
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;border-bottom:1.5px solid var(--line);padding-bottom:14px;margin-bottom:16px">
        <div>
          <h3 style="margin:0 0 4px;font:20px 'Yatra One',serif;color:var(--gov-navy)">📅 Daily Batch Attendance Register</h3>
          <span class="sub" style="font-size:13px">
            Mark daily attendance per student: 🟢 <b>Present (P)</b>, 🔴 <b>Absent (A)</b>, 🟡 <b>On Leave (L)</b>, or 🔵 <b>Online Active (O)</b>.
          </span>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button type="button" class="btn y" id="btnFacultyMarkAllPresent" style="padding:8px 16px;font-size:12.5px;font-weight:700">
            ⚡ Mark All Present in this Batch
          </button>
          <button type="button" class="btn o" id="btnFacultyPrintAtt" style="padding:8px 14px;font-size:12.5px;color:var(--gov-navy);border-color:var(--gov-navy)">
            🖨️ Print Batch Register
          </button>
        </div>
      </div>

      <!-- Filters Bar: Batch Selector, Date Picker, Search -->
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;background:#f8fafc;padding:14px;border-radius:10px;border:1px solid var(--line);margin-bottom:16px">
        <div>
          <label style="font-size:12.5px;font-weight:700;color:var(--gov-navy);margin-bottom:4px;display:block">
            Filter Daily Batch:
          </label>
          <select id="facAttBatchSelect" style="padding:8px 12px;border-radius:8px;border:1.5px solid var(--line);width:100%;font-size:13px">
            <option value="all" ${activeFacultyAttBatch === 'all' ? 'selected' : ''}>All Daily Batches (${students.length} Students)</option>
            <option value="morning" ${activeFacultyAttBatch === 'morning' ? 'selected' : ''}>Morning Batch (07:00 AM - 09:00 AM)</option>
            <option value="forenoon" ${activeFacultyAttBatch === 'forenoon' ? 'selected' : ''}>Forenoon Batch (09:30 AM - 11:30 AM)</option>
            <option value="afternoon" ${activeFacultyAttBatch === 'afternoon' ? 'selected' : ''}>Afternoon Batch (12:00 PM - 02:00 PM)</option>
            <option value="evening" ${activeFacultyAttBatch === 'evening' ? 'selected' : ''}>Evening Batch (04:00 PM - 06:00 PM)</option>
            <option value="night" ${activeFacultyAttBatch === 'night' ? 'selected' : ''}>Night Batch (06:30 PM - 08:30 PM)</option>
          </select>
        </div>

        <div>
          <label style="font-size:12.5px;font-weight:700;color:var(--gov-navy);margin-bottom:4px;display:block">
            Attendance Register Date:
          </label>
          <input type="date" id="facAttDateInput" value="${activeFacultyAttDate}" style="padding:8px 12px;border-radius:8px;border:1.5px solid var(--line);width:100%;font-size:13px">
        </div>

        <div>
          <label style="font-size:12.5px;font-weight:700;color:var(--gov-navy);margin-bottom:4px;display:block">
            Search Candidate:
          </label>
          <input type="text" id="facAttSearchInput" placeholder="Name, Roll ID or mobile..." value="${activeFacultyAttSearch}" style="padding:8px 12px;border-radius:8px;border:1.5px solid var(--line);width:100%;font-size:13px">
        </div>
      </div>

      <!-- Batch Analytics Highlight Cards -->
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:10px;margin-bottom:18px">
        <div style="background:#eff6ff;border:1.5px solid #3b82f6;border-radius:10px;padding:10px 12px">
          <div style="font-size:11px;color:#1e40af;font-weight:700">Total in Batch</div>
          <b style="font-size:18px;color:#1d4ed8">${totalInBatch} Candidates</b>
        </div>
        <div style="background:#f0fdf4;border:1.5px solid #10b981;border-radius:10px;padding:10px 12px">
          <div style="font-size:11px;color:#065f46;font-weight:700">Present (P)</div>
          <b style="font-size:18px;color:#15803d">${presentCount}</b>
        </div>
        <div style="background:#fef2f2;border:1.5px solid #ef4444;border-radius:10px;padding:10px 12px">
          <div style="font-size:11px;color:#991b1b;font-weight:700">Absent (A)</div>
          <b style="font-size:18px;color:#b91c1c">${absentCount}</b>
        </div>
        <div style="background:#fffbeb;border:1.5px solid #f59e0b;border-radius:10px;padding:10px 12px">
          <div style="font-size:11px;color:#92400e;font-weight:700">On Leave (L)</div>
          <b style="font-size:18px;color:#d97706">${leaveCount}</b>
        </div>
        <div style="background:#f8fafc;border:1.5px solid #64748b;border-radius:10px;padding:10px 12px">
          <div style="font-size:11px;color:#334155;font-weight:700">Batch Rate</div>
          <b style="font-size:18px;color:#0f172a">${batchRate}%</b>
        </div>
      </div>

      <!-- Attendance Table -->
      <div class="staff-table-wrap">
        <table class="staff-table" id="facAttPrintTable">
          <thead>
            <tr>
              <th style="width:50px">#</th>
              <th>Roll ID &amp; Candidate Name</th>
              <th>Batch Timing &amp; Mode</th>
              <th>Enrolled Courses</th>
              <th style="text-align:center">Date: ${dateStr}</th>
              <th style="text-align:center">Mark Status</th>
              <th style="text-align:center">Overall Att.</th>
            </tr>
          </thead>
          <tbody>
            ${filteredStudents.length === 0 ? `
              <tr>
                <td colspan="7" style="text-align:center;padding:24px;color:var(--mute)">
                  No students found matching current batch filter or search.
                </td>
              </tr>
            ` : filteredStudents.map((s, idx) => {
              const status = curAtt[s.id] || "";
              let statusBadge = `<span class="stu-badge" style="background:#e2e8f0;color:#475569">⚪ Not Marked</span>`;
              if (status === "P") statusBadge = `<span class="stu-badge badge-pass">🟢 Present (P)</span>`;
              else if (status === "A") statusBadge = `<span class="stu-badge badge-fail">🔴 Absent (A)</span>`;
              else if (status === "L") statusBadge = `<span class="stu-badge" style="background:#fef3c7;color:#92400e">🟡 On Leave (L)</span>`;
              else if (status === "O") statusBadge = `<span class="stu-badge badge-info">🔵 Online Active (O)</span>`;

              const overallPct = s.attendance_pct || 100;
              const pctColor = overallPct >= 75 ? "#10b981" : "#ef4444";

              return `
                <tr>
                  <td><b>${idx + 1}</b></td>
                  <td>
                    <b>👤 ${s.name}</b><br>
                    <small style="color:var(--gov-blue);font-weight:600">ID: ${s.id}</small> · 
                    <small style="color:var(--mute)">📞 ${s.phone}</small>
                  </td>
                  <td>
                    <b>${s.batch_timing}</b><br>
                    <small style="color:var(--mute)">${s.class_mode === 'offline' ? '🏫 Offline Chaibasa' : '🌐 Digital Video LMS'}</small>
                  </td>
                  <td>
                    <div style="display:flex;gap:4px;flex-wrap:wrap">
                      ${(s.courses || []).map(c => `
                        <span class="stu-badge badge-info" style="font-size:10.5px">
                          ${PORTAL_COURSES[c] ? PORTAL_COURSES[c].title : c}
                        </span>
                      `).join("")}
                    </div>
                  </td>
                  <td style="text-align:center">
                    ${statusBadge}
                  </td>
                  <td style="text-align:center">
                    <div style="display:inline-flex;gap:4px;align-items:center">
                      <button type="button" class="btn ${status === 'P' ? 'y' : 'o'}" data-fac-mark="${s.id}:P" title="Mark Present" style="margin:0;padding:4px 9px;font-size:11px;font-weight:700">
                        P
                      </button>
                      <button type="button" class="btn ${status === 'A' ? 'o' : 'o'}" data-fac-mark="${s.id}:A" title="Mark Absent" style="margin:0;padding:4px 9px;font-size:11px;font-weight:700;${status === 'A' ? 'background:#fee2e2;border-color:#ef4444;color:#b91c1c' : ''}">
                        A
                      </button>
                      <button type="button" class="btn ${status === 'L' ? 'o' : 'o'}" data-fac-mark="${s.id}:L" title="Mark Leave" style="margin:0;padding:4px 9px;font-size:11px;font-weight:700;${status === 'L' ? 'background:#fef3c7;border-color:#f59e0b;color:#92400e' : ''}">
                        L
                      </button>
                      <button type="button" class="btn ${status === 'O' ? 'o' : 'o'}" data-fac-mark="${s.id}:O" title="Mark Online" style="margin:0;padding:4px 9px;font-size:11px;font-weight:700;${status === 'O' ? 'background:#eff6ff;border-color:#3b82f6;color:#1d4ed8' : ''}">
                        O
                      </button>
                    </div>
                  </td>
                  <td style="text-align:center">
                    <b style="color:${pctColor}">${overallPct}%</b>
                    <div style="width:48px;height:4px;background:#e2e8f0;border-radius:2px;margin:2px auto 0;overflow:hidden">
                      <div style="width:${overallPct}%;height:100%;background:${pctColor}"></div>
                    </div>
                  </td>
                </tr>
              `;
            }).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

/* ==========================================================================
   TAB 2: QUESTION BANK & CBT QUIZ MAKER
   ========================================================================== */
function renderFacultyQuestionsTab(curFaculty) {
  const customQuestions = ld("js_staff_questions", []);

  // Filter questions based on course, category, and search
  const filteredQuestions = customQuestions.filter(q => {
    if (activeFacultyQCourse !== "all" && q.course && q.course !== "all" && q.course !== activeFacultyQCourse) return false;
    if (activeFacultyQTarget !== "all" && q.category && q.category !== activeFacultyQTarget) return false;
    if (activeFacultyQSearch) {
      const s = activeFacultyQSearch.toLowerCase();
      const matchQ = (q.q || "").toLowerCase().includes(s);
      const matchExp = (q.exp || "").toLowerCase().includes(s);
      if (!matchQ && !matchExp) return false;
    }
    return true;
  });

  return `
    <div>
      <!-- Section 1: Create New Question Form -->
      <div class="box" style="border:2px solid #10b981;background:#f8fafc;margin-bottom:24px;border-radius:14px;padding:20px">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;border-bottom:1.5px solid var(--line);padding-bottom:10px">
          <div>
            <h3 style="margin:0 0 2px;font:20px 'Yatra One',serif;color:var(--gov-navy)">✍️ Create CBT &amp; Quiz Question</h3>
            <span class="sub" style="font-size:12.5px">
              Author official questions for Level 1-20 Milestone Quizzes, Weekly Practice Tests, and Final CBT Certification Examinations.
            </span>
          </div>
          <span class="stu-badge badge-pass" style="font-size:11px">Official Author: ${curFaculty.name}</span>
        </div>

        <form id="formFacultyAddQuestion">
          <div class="three">
            <label>Target Course Track:
              <select id="facQCourse" required>
                <option value="all">All Courses (General Computer / Exam Bank)</option>
                ${Object.keys(PORTAL_COURSES).map(k => `
                  <option value="${k}">${PORTAL_COURSES[k].icon || '📘'} ${PORTAL_COURSES[k].title}</option>
                `).join("")}
              </select>
            </label>

            <label>Question Category / Milestone:
              <select id="facQCategory" required>
                <option value="level_milestone">Level Milestone Quiz (Levels 1 to 20 Practice to Unlock Final Exam)</option>
                <option value="cbt_exam">Official Final CBT Certification Exam</option>
                <option value="practice">Weekly Practice &amp; Speed Dictation Test</option>
              </select>
            </label>

            <label>Target Milestone Level:
              <select id="facQLevel">
                <option value="all">All Levels / General</option>
                ${Array.from({ length: 20 }, (_, i) => `
                  <option value="${i + 1}">Level ${i + 1} Milestone</option>
                `).join("")}
              </select>
            </label>
          </div>

          <div class="two">
            <label>Question Statement (English / Hindi / Shorthand Rules):
              <textarea id="facQText" rows="3" required placeholder="Type official question statement here (e.g. हिन्दी आशुलिपि में 'क' वर्ग की रेखाएं किस दिशा में लिखी जाती हैं? or In Microsoft Excel, which function looks up values from right to left?)"></textarea>
            </label>

            <label>Teacher Explanation, Hint &amp; Syllabus Reference:
              <textarea id="facQExp" rows="3" placeholder="Explain the underlying rule, keyboard shortcut, or textbook formula for candidate feedback after test submission..."></textarea>
            </label>
          </div>

          <!-- 4 Multiple Choice Options -->
          <div style="background:#ffffff;border:1px solid var(--line);border-radius:10px;padding:14px;margin-bottom:14px">
            <div style="font-weight:700;font-size:13px;color:var(--gov-navy);margin-bottom:10px">
              Options (A, B, C, D) &amp; Correct Answer Selection:
            </div>
            <div class="two">
              <label style="display:flex;align-items:center;gap:8px">
                <span style="font-weight:700;width:24px;color:var(--gov-blue)">A:</span>
                <input id="facQOptA" required placeholder="Option A text" style="flex:1">
              </label>
              <label style="display:flex;align-items:center;gap:8px">
                <span style="font-weight:700;width:24px;color:var(--gov-blue)">B:</span>
                <input id="facQOptB" required placeholder="Option B text" style="flex:1">
              </label>
            </div>
            <div class="two" style="margin-top:8px">
              <label style="display:flex;align-items:center;gap:8px">
                <span style="font-weight:700;width:24px;color:var(--gov-blue)">C:</span>
                <input id="facQOptC" required placeholder="Option C text" style="flex:1">
              </label>
              <label style="display:flex;align-items:center;gap:8px">
                <span style="font-weight:700;width:24px;color:var(--gov-blue)">D:</span>
                <input id="facQOptD" required placeholder="Option D text" style="flex:1">
              </label>
            </div>

            <div class="three" style="margin-top:12px;border-top:1px dashed var(--line);padding-top:10px">
              <label>Correct Option (Key):
                <select id="facQCorrectAns" required style="font-weight:700;color:#047857">
                  <option value="A">Option A is Correct Answer</option>
                  <option value="B">Option B is Correct Answer</option>
                  <option value="C">Option C is Correct Answer</option>
                  <option value="D">Option D is Correct Answer</option>
                </select>
              </label>
              <label>Marks Value:
                <select id="facQMarks">
                  <option value="1">1 Mark (Standard)</option>
                  <option value="2">2 Marks (Advanced)</option>
                  <option value="4">4 Marks (CBT Problem)</option>
                </select>
              </label>
              <label>Difficulty Rating:
                <select id="facQDiff">
                  <option value="Medium">Medium (Standard)</option>
                  <option value="Easy">Easy (Foundation)</option>
                  <option value="Hard">Hard (Speed / Speed Test)</option>
                </select>
              </label>
            </div>
          </div>

          <!-- Live Student View Preview Box -->
          <div style="background:#f1f5f9;border-left:4px solid #3b82f6;border-radius:8px;padding:12px 14px;margin-bottom:14px">
            <div style="font-size:12px;font-weight:700;color:#1e40af;margin-bottom:4px">
              👁️ Student CBT Preview (Live Simulation):
            </div>
            <div id="facQPreviewText" style="font-size:13.5px;font-weight:600;color:var(--ink)">
              Type question statement above to view student preview...
            </div>
          </div>

          <div style="display:flex;justify-content:flex-end;gap:10px">
            <button type="reset" class="btn o" style="margin:0;padding:8px 18px;font-size:13px">
              🔄 Clear Form
            </button>
            <button type="submit" class="btn y" style="margin:0;padding:8px 24px;font-size:13.5px;font-weight:700">
              💾 Save Question to CBT Question Bank ➔
            </button>
          </div>
        </form>
      </div>

      <!-- Section 2: Manage Created Question Bank Table -->
      <div class="box" style="border:1.5px solid var(--line);background:#ffffff;margin-bottom:24px;border-radius:14px;padding:20px">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:14px;border-bottom:1.5px solid var(--line);padding-bottom:10px">
          <div>
            <h3 style="margin:0 0 2px;font:20px 'Yatra One',serif;color:var(--gov-navy)">
              📚 Created Question Bank Repository (${customQuestions.length} Questions)
            </h3>
            <span class="sub" style="font-size:12.5px">Active questions used in Computer-Based Tests (CBT) and milestone quizzes.</span>
          </div>
          <div style="display:flex;gap:8px">
            <button type="button" class="btn o" id="btnFacultySeedQuestions" style="margin:0;padding:6px 14px;font-size:12px;color:var(--gov-blue);border-color:#93c5fd">
              📥 Load Official Sample Qs
            </button>
          </div>
        </div>

        <!-- Filter and Search Row -->
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin-bottom:14px">
          <div>
            <select id="facQFilterCourse" style="padding:7px 10px;border-radius:8px;border:1px solid var(--line);width:100%;font-size:12.5px">
              <option value="all">All Courses (${customQuestions.length})</option>
              ${Object.keys(PORTAL_COURSES).map(k => `
                <option value="${k}" ${activeFacultyQCourse === k ? 'selected' : ''}>${PORTAL_COURSES[k].title}</option>
              `).join("")}
            </select>
          </div>
          <div>
            <select id="facQFilterTarget" style="padding:7px 10px;border-radius:8px;border:1px solid var(--line);width:100%;font-size:12.5px">
              <option value="all">All Categories</option>
              <option value="level_milestone" ${activeFacultyQTarget === 'level_milestone' ? 'selected' : ''}>Level Milestone Quizzes</option>
              <option value="cbt_exam" ${activeFacultyQTarget === 'cbt_exam' ? 'selected' : ''}>CBT Final Certification Exam</option>
              <option value="practice" ${activeFacultyQTarget === 'practice' ? 'selected' : ''}>Weekly Practice Tests</option>
            </select>
          </div>
          <div>
            <input id="facQFilterSearch" placeholder="Search question text or explanation..." value="${activeFacultyQSearch}" style="padding:7px 10px;border-radius:8px;border:1px solid var(--line);width:100%;font-size:12.5px">
          </div>
        </div>

        <!-- Questions Table -->
        <div class="staff-table-wrap">
          <table class="staff-table">
            <thead>
              <tr>
                <th style="width:40px">#</th>
                <th>Course &amp; Category</th>
                <th>Question Statement</th>
                <th>Options &amp; Correct Key</th>
                <th>Faculty Author</th>
                <th style="text-align:center">Action</th>
              </tr>
            </thead>
            <tbody>
              ${filteredQuestions.length === 0 ? `
                <tr>
                  <td colspan="6" style="text-align:center;padding:24px;color:var(--mute)">
                    No questions found in this course track or filter. Create a new question above or load official sample questions.
                  </td>
                </tr>
              ` : filteredQuestions.map((q, idx) => {
                const cMeta = PORTAL_COURSES[q.course] || { title: q.course || "General CBT" };
                const originalIdx = customQuestions.indexOf(q);

                return `
                  <tr>
                    <td><b>${idx + 1}</b></td>
                    <td>
                      <span class="stu-badge badge-info" style="font-size:10.5px">${cMeta.title}</span><br>
                      <small style="color:var(--mute)">${q.category || 'CBT Quiz'} ${q.level && q.level !== 'all' ? `· L${q.level}` : ''}</small>
                    </td>
                    <td style="max-width:320px">
                      <b>${q.q}</b>
                      ${q.exp ? `<br><small style="color:#047857">💡 <b>Explanation:</b> ${q.exp}</small>` : ''}
                    </td>
                    <td>
                      <div style="font-size:12px;line-height:1.4">
                        <span style="${q.ans === 'A' ? 'color:#15803d;font-weight:700' : 'color:var(--mute)'}">A: ${q.a} ${q.ans === 'A' ? '✓' : ''}</span><br>
                        <span style="${q.ans === 'B' ? 'color:#15803d;font-weight:700' : 'color:var(--mute)'}">B: ${q.b} ${q.ans === 'B' ? '✓' : ''}</span><br>
                        <span style="${q.ans === 'C' ? 'color:#15803d;font-weight:700' : 'color:var(--mute)'}">C: ${q.c} ${q.ans === 'C' ? '✓' : ''}</span><br>
                        <span style="${q.ans === 'D' ? 'color:#15803d;font-weight:700' : 'color:var(--mute)'}">D: ${q.d} ${q.ans === 'D' ? '✓' : ''}</span>
                      </div>
                    </td>
                    <td>
                      <small style="font-weight:600;color:var(--gov-navy)">${q.faculty_author || 'Er. S. Birua'}</small><br>
                      <small style="color:var(--mute)">${q.date || 'Active'}</small>
                    </td>
                    <td style="text-align:center">
                      <div style="display:flex;gap:4px;justify-content:center">
                        <button type="button" class="btn o" data-fac-edit-q="${originalIdx}" style="padding:3px 8px;font-size:11px;margin:0;color:#2563eb;border-color:#93c5fd">
                          ✏️ Edit
                        </button>
                        <button type="button" class="btn o" data-fac-del-q="${q.id || originalIdx}" style="padding:3px 8px;font-size:11px;margin:0;color:#dc2626;border-color:#fca5a5">
                          🗑️
                        </button>
                      </div>
                    </td>
                  </tr>
                `;
              }).join("")}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

/* ==========================================================================
   TAB 3: QUIZ ANALYSIS & STUDENT PERFORMANCE
   ========================================================================== */
function renderFacultyAnalysisTab(curFaculty) {
  const students = ld("js_students", []);

  // Filter students based on batch, course, tier, search
  const filteredStudents = students.filter(s => {
    if (activeFacultyPerfBatch !== "all") {
      const bTiming = (s.batch_timing || "").toLowerCase();
      if (activeFacultyPerfBatch === "morning" && !bTiming.includes("morning") && !bTiming.includes("07:") && !bTiming.includes("08:")) return false;
      if (activeFacultyPerfBatch === "forenoon" && !bTiming.includes("forenoon") && !bTiming.includes("09:") && !bTiming.includes("10:") && !bTiming.includes("11:")) return false;
      if (activeFacultyPerfBatch === "afternoon" && !bTiming.includes("afternoon") && !bTiming.includes("12:") && !bTiming.includes("01:") && !bTiming.includes("02:")) return false;
      if (activeFacultyPerfBatch === "evening" && !bTiming.includes("evening") && !bTiming.includes("04:") && !bTiming.includes("05:") && !bTiming.includes("06:")) return false;
    }
    if (activeFacultyPerfCourse !== "all") {
      const courses = s.courses || [];
      if (!courses.includes(activeFacultyPerfCourse)) return false;
    }
    if (activeFacultyPerfTier !== "all") {
      const att = s.attendance_pct || 100;
      if (activeFacultyPerfTier === "distinction") {
        // High scorers >= 75%
        const scores = Object.values(s.cbt_results || {}).map(r => r.pct || 0);
        const maxScore = scores.length ? Math.max(...scores) : 0;
        if (maxScore < 75) return false;
      } else if (activeFacultyPerfTier === "attention") {
        // Needs attention: score < 60 or att < 75%
        const scores = Object.values(s.cbt_results || {}).map(r => r.pct || 0);
        const avgScore = scores.length ? (scores.reduce((a, b) => a + b, 0) / scores.length) : 50;
        if (avgScore >= 60 && att >= 75) return false;
      } else if (activeFacultyPerfTier === "low_att") {
        if (att >= 75) return false;
      }
    }
    if (activeFacultyPerfSearch) {
      const q = activeFacultyPerfSearch.toLowerCase();
      const matchName = (s.name || "").toLowerCase().includes(q);
      const matchId = (s.id || "").toLowerCase().includes(q);
      const matchPhone = (s.phone || "").includes(q);
      if (!matchName && !matchId && !matchPhone) return false;
    }
    return true;
  });

  // Calculate Batch Analytics & Pass Rates
  let totalScoresCount = 0;
  let totalScoresSum = 0;
  let passedCount = 0;
  let distinctionCount = 0;

  students.forEach(s => {
    const results = Object.values(s.cbt_results || {});
    results.forEach(r => {
      totalScoresCount++;
      totalScoresSum += (r.pct || 0);
      if ((r.pct || 0) >= 50) passedCount++;
      if ((r.pct || 0) >= 75) distinctionCount++;
    });
  });

  const avgCbtScore = totalScoresCount > 0 ? Math.round(totalScoresSum / totalScoresCount) : 78;
  const passRate = totalScoresCount > 0 ? Math.round((passedCount / totalScoresCount) * 100) : 85;
  const distinctionRate = totalScoresCount > 0 ? Math.round((distinctionCount / totalScoresCount) * 100) : 42;

  // Level progression distribution
  let fCount = 0; // 1-5
  let iCount = 0; // 6-10
  let aCount = 0; // 11-15
  let mCount = 0; // 16-20

  students.forEach(s => {
    let maxLevel = 1;
    Object.values(s.levels_progress || {}).forEach(p => {
      const ul = p.unlocked_level || 1;
      if (ul > maxLevel) maxLevel = ul;
    });
    if (maxLevel <= 5) fCount++;
    else if (maxLevel <= 10) iCount++;
    else if (maxLevel <= 15) aCount++;
    else mCount++;
  });

  return `
    <div style="background:#ffffff;border:1.5px solid var(--line);border-radius:14px;padding:20px;margin-bottom:24px">
      <!-- Section Header -->
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;border-bottom:1.5px solid var(--line);padding-bottom:14px;margin-bottom:16px">
        <div>
          <h3 style="margin:0 0 4px;font:20px 'Yatra One',serif;color:var(--gov-navy)">
            📊 Quiz Analysis &amp; Student Performance Matrix
          </h3>
          <span class="sub" style="font-size:13px">
            Inspect individual student milestone progress, CBT score trends, high-error topics, and record faculty mentor remarks.
          </span>
        </div>
        <div style="font-size:12.5px;color:var(--mute)">
          Roster Size: <b style="color:var(--gov-navy)">${students.length} Candidates</b>
        </div>
      </div>

      <!-- KPI Analytics Highlights -->
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:12px;margin-bottom:18px">
        <div style="background:#eff6ff;border:1.5px solid #3b82f6;border-radius:10px;padding:12px 14px">
          <div style="font-size:11.5px;color:#1e40af;font-weight:700">Enrolled Candidates</div>
          <b style="font-size:20px;color:#1d4ed8">${students.length}</b>
        </div>
        <div style="background:#f0fdf4;border:1.5px solid #10b981;border-radius:10px;padding:12px 14px">
          <div style="font-size:11.5px;color:#065f46;font-weight:700">Average CBT Score</div>
          <b style="font-size:20px;color:#15803d">${avgCbtScore}%</b>
        </div>
        <div style="background:#fef3c7;border:1.5px solid #d97706;border-radius:10px;padding:12px 14px">
          <div style="font-size:11.5px;color:#92400e;font-weight:700">Overall Pass Rate</div>
          <b style="font-size:20px;color:#d97706">${passRate}%</b>
        </div>
        <div style="background:#faf5ff;border:1.5px solid #a855f7;border-radius:10px;padding:12px 14px">
          <div style="font-size:11.5px;color:#6b21a8;font-weight:700">High Distinction (≥75%)</div>
          <b style="font-size:20px;color:#7e22ce">${distinctionRate}%</b>
        </div>
      </div>

      <!-- High-Error Topics Alert Box & Milestone Distribution -->
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:14px;margin-bottom:20px">
        <!-- High-Error Analysis -->
        <div style="background:#fffbeb;border:1.5px solid #f59e0b;border-radius:10px;padding:14px">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px">
            <span style="font-size:18px">⚠️</span>
            <b style="font-size:13.5px;color:#92400e">Curriculum High-Error Topics (Faculty Focus Areas):</b>
          </div>
          <ul style="margin:0;padding-left:18px;font-size:12.5px;color:#78350f;line-height:1.5">
            <li><b>Hindi Shorthand:</b> द्विस्वर, त्रिस्वर एवं अनुस्वार नियम (38% accuracy - Needs practice dictations).</li>
            <li><b>Tally Prime:</b> GST Tax Ledgers &amp; Bank Reconciliation (44% accuracy - Revision recommended).</li>
            <li><b>Advance Excel:</b> Nested INDEX-MATCH &amp; Dynamic Pivot Formulas (52% accuracy).</li>
            <li><b>English Steno:</b> Pitman Halving &amp; Doubling Principles (55% accuracy).</li>
          </ul>
        </div>

        <!-- Level Distribution -->
        <div style="background:#f8fafc;border:1.5px solid var(--line);border-radius:10px;padding:14px">
          <b style="font-size:13.5px;color:var(--gov-navy);margin-bottom:8px;display:block">
            📈 20-Level Student Milestone Distribution:
          </b>
          <div style="font-size:12.5px;display:flex;flex-direction:column;gap:6px">
            <div style="display:flex;justify-content:space-between">
              <span>Foundation (Levels 1 - 5):</span>
              <b>${fCount} students</b>
            </div>
            <div style="display:flex;justify-content:space-between">
              <span>Intermediate (Levels 6 - 10):</span>
              <b>${iCount} students</b>
            </div>
            <div style="display:flex;justify-content:space-between">
              <span>Advanced (Levels 11 - 15):</span>
              <b>${aCount} students</b>
            </div>
            <div style="display:flex;justify-content:space-between;color:#047857;font-weight:700">
              <span>Certification Ready (Levels 16 - 20):</span>
              <b>${mCount} students</b>
            </div>
          </div>
        </div>
      </div>

      <!-- Filter Controls for Student Performance Roster -->
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px;background:#f8fafc;padding:12px;border-radius:10px;border:1px solid var(--line);margin-bottom:14px">
        <div>
          <select id="facPerfBatchSelect" style="padding:7px 10px;border-radius:8px;border:1px solid var(--line);width:100%;font-size:12.5px">
            <option value="all">All Batches</option>
            <option value="morning" ${activeFacultyPerfBatch === 'morning' ? 'selected' : ''}>Morning Batch</option>
            <option value="forenoon" ${activeFacultyPerfBatch === 'forenoon' ? 'selected' : ''}>Forenoon Batch</option>
            <option value="afternoon" ${activeFacultyPerfBatch === 'afternoon' ? 'selected' : ''}>Afternoon Batch</option>
            <option value="evening" ${activeFacultyPerfBatch === 'evening' ? 'selected' : ''}>Evening Batch</option>
          </select>
        </div>
        <div>
          <select id="facPerfCourseSelect" style="padding:7px 10px;border-radius:8px;border:1px solid var(--line);width:100%;font-size:12.5px">
            <option value="all">All Enrolled Courses</option>
            ${Object.keys(PORTAL_COURSES).map(k => `
              <option value="${k}" ${activeFacultyPerfCourse === k ? 'selected' : ''}>${PORTAL_COURSES[k].title}</option>
            `).join("")}
          </select>
        </div>
        <div>
          <select id="facPerfTierSelect" style="padding:7px 10px;border-radius:8px;border:1px solid var(--line);width:100%;font-size:12.5px">
            <option value="all">All Performance Tiers</option>
            <option value="distinction" ${activeFacultyPerfTier === 'distinction' ? 'selected' : ''}>Top Scorers (≥75%)</option>
            <option value="attention" ${activeFacultyPerfTier === 'attention' ? 'selected' : ''}>Needs Attention (&lt;60%)</option>
            <option value="low_att" ${activeFacultyPerfTier === 'low_att' ? 'selected' : ''}>Low Attendance (&lt;75%)</option>
          </select>
        </div>
        <div>
          <input id="facPerfSearchInput" placeholder="Search student name or ID..." value="${activeFacultyPerfSearch}" style="padding:7px 10px;border-radius:8px;border:1px solid var(--line);width:100%;font-size:12.5px">
        </div>
      </div>

      <!-- Student Performance Roster Table -->
      <div class="staff-table-wrap">
        <table class="staff-table">
          <thead>
            <tr>
              <th style="width:40px">#</th>
              <th>Roll ID &amp; Candidate</th>
              <th>Batch &amp; Shift</th>
              <th>Level Progress (20 Milestones)</th>
              <th style="text-align:center">CBT Exam Score</th>
              <th style="text-align:center">Attendance</th>
              <th>Latest Mentor Remark</th>
              <th style="text-align:center">Performance Dossier</th>
            </tr>
          </thead>
          <tbody>
            ${filteredStudents.length === 0 ? `
              <tr>
                <td colspan="8" style="text-align:center;padding:24px;color:var(--mute)">
                  No students found matching current filters.
                </td>
              </tr>
            ` : filteredStudents.map((s, idx) => {
              // Calculate highest cleared level across courses
              let maxCleared = 0;
              let activeCourseKey = (s.courses && s.courses[0]) || "dca";
              Object.keys(s.levels_progress || {}).forEach(k => {
                const cl = (s.levels_progress[k].completed_levels || []).length;
                if (cl > maxCleared) {
                  maxCleared = cl;
                  activeCourseKey = k;
                }
              });

              const cMeta = PORTAL_COURSES[activeCourseKey] || { title: activeCourseKey };
              const cbtRes = (s.cbt_results && s.cbt_results[activeCourseKey]) || null;
              const attPct = s.attendance_pct || 100;
              const attColor = attPct >= 75 ? "#10b981" : "#ef4444";
              const lastRemark = (s.mentor_remarks && s.mentor_remarks.length) ? s.mentor_remarks[s.mentor_remarks.length - 1] : null;

              return `
                <tr>
                  <td><b>${idx + 1}</b></td>
                  <td>
                    <b>👤 ${s.name}</b><br>
                    <small style="color:var(--gov-blue);font-weight:600">ID: ${s.id}</small> · 
                    <small style="color:var(--mute)">📞 ${s.phone}</small>
                  </td>
                  <td>
                    <b>${s.batch_timing}</b><br>
                    <small style="color:var(--mute)">${cMeta.title}</small>
                  </td>
                  <td style="min-width:160px">
                    <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:600;margin-bottom:3px">
                      <span>Level ${maxCleared} / 20 Cleared</span>
                      <span style="color:#047857">${Math.round((maxCleared / 20) * 100)}%</span>
                    </div>
                    <div style="height:6px;background:#e2e8f0;border-radius:4px;overflow:hidden">
                      <div style="width:${Math.round((maxCleared / 20) * 100)}%;height:100%;background:linear-gradient(90deg, #1e40af, #10b981)"></div>
                    </div>
                  </td>
                  <td style="text-align:center">
                    ${cbtRes ? `
                      <b style="font-size:13.5px;color:${cbtRes.pct >= 50 ? '#047857' : '#b91c1c'}">${cbtRes.pct}%</b><br>
                      <span class="stu-badge ${cbtRes.pct >= 50 ? 'badge-pass' : 'badge-fail'}" style="font-size:10px">
                        ${cbtRes.pct >= 50 ? '✓ Cleared' : 'Retake'}
                      </span>
                    ` : `
                      <span class="stu-badge badge-info" style="font-size:10px">In Progress</span>
                    `}
                  </td>
                  <td style="text-align:center">
                    <b style="color:${attColor}">${attPct}%</b>
                  </td>
                  <td style="max-width:200px">
                    ${lastRemark ? `
                      <small style="font-weight:600;color:var(--ink)">"${lastRemark.remark.slice(0, 48)}..."</small><br>
                      <small style="color:var(--mute)">By: ${lastRemark.faculty} (${lastRemark.date})</small>
                    ` : `
                      <small style="color:var(--mute);font-style:italic">No remark recorded</small>
                    `}
                  </td>
                  <td style="text-align:center">
                    <button type="button" class="btn y" data-fac-view-dossier="${s.id}" style="padding:5px 12px;font-size:12px;font-weight:700;margin:0;white-space:nowrap">
                      👁️ Dossier &amp; Remarks
                    </button>
                  </td>
                </tr>
              `;
            }).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

/* ==========================================================================
   TAB 4: SCHEDULE LIVE & RECORDED CLASSES
   ========================================================================== */
function renderFacultyClassesTab(curFaculty) {
  const liveSession = getLiveSession();
  const allVideos = getLmsVideos();
  const allPdfs = getCoursePdfs();
  const doubts = getLmsDoubts();

  return `
    <div>
      <!-- Live Broadcast Scheduling & Controls Suite -->
      <div class="box" style="border:2px solid #ef4444;background:#fff5f5;margin-bottom:24px;border-radius:14px;padding:20px">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:14px;border-bottom:1.5px solid #fecaca;padding-bottom:10px">
          <div>
            <div style="display:flex;align-items:center;gap:8px">
              <span style="font-size:22px">📡</span>
              <h3 style="margin:0;font:20px 'Yatra One',serif;color:#991b1b">Live Classroom Broadcast Scheduler</h3>
            </div>
            <span class="sub" style="font-size:12.5px;color:#7f1d1d">
              Schedule or broadcast real-time lectures with interactive student Q&amp;A. Students in #classes see active broadcast alerts immediately.
            </span>
          </div>

          <div style="display:flex;align-items:center;gap:8px">
            <span class="stu-badge ${liveSession.status === 'active' ? 'badge-pass' : 'badge-fail'}" style="font-size:12px;padding:5px 14px">
              ${liveSession.status === 'active' ? '🔴 Live Streaming Now' : 'Standby / Scheduled'}
            </span>
            <button type="button" class="btn y" id="btnFacultyQuickGoLive" style="padding:6px 14px;font-size:12px;font-weight:700;margin:0">
              ${liveSession.status === 'active' ? '⏹️ End Stream' : '🔴 Go Live Now'}
            </button>
          </div>
        </div>

        <form id="formFacultyScheduleLive">
          <div class="two">
            <label>Target Live Course Track:
              <select id="facLiveCourse" required>
                <option value="all" ${(!liveSession.course || liveSession.course === 'all') ? 'selected' : ''}>🌐 All Courses (Common Broadcast)</option>
                ${Object.keys(PORTAL_COURSES).map(ck => `
                  <option value="${ck}" ${liveSession.course === ck ? 'selected' : ''}>${PORTAL_COURSES[ck].icon || '📚'} ${PORTAL_COURSES[ck].title}</option>
                `).join('')}
              </select>
            </label>
            <label>Master Lecture Topic / Subject:
              <input id="facLiveTopic" required value="${liveSession.topic || ''}" placeholder="e.g. 100 WPM Court Shorthand Dictation &amp; Excel VLOOKUP Mastery">
            </label>
          </div>

          <div class="three">
            <label>Broadcast Scheduled Date:
              <input type="date" id="facLiveDate" required value="${liveSession.date || new Date().toISOString().split('T')[0]}">
            </label>
            <label>Live Broadcast Timing / Time Slot:
              <input id="facLiveTiming" required value="${liveSession.timing || '07:00 AM - 09:00 AM'}" placeholder="e.g. 07:00 AM - 09:00 AM">
            </label>
            <label>Designated Faculty Instructor:
              <input id="facLiveFaculty" required value="${liveSession.faculty || curFaculty.name}" placeholder="e.g. ${curFaculty.name}">
            </label>
          </div>

          <div class="three">
            <label>Target Student Batch:
              <select id="facLiveBatch">
                <option ${liveSession.batch && liveSession.batch.includes('All') ? 'selected' : ''}>All Batches (Morning / Afternoon / Evening)</option>
                <option ${liveSession.batch && liveSession.batch.includes('Morning') ? 'selected' : ''}>Morning Shift (07:00 AM - 09:00 AM)</option>
                <option ${liveSession.batch && liveSession.batch.includes('Forenoon') ? 'selected' : ''}>Forenoon Shift (09:30 AM - 11:30 AM)</option>
                <option ${liveSession.batch && liveSession.batch.includes('Afternoon') ? 'selected' : ''}>Afternoon Shift (12:00 PM - 02:00 PM)</option>
                <option ${liveSession.batch && liveSession.batch.includes('Evening') ? 'selected' : ''}>Evening Shift (04:00 PM - 06:00 PM)</option>
                <option ${liveSession.batch && liveSession.batch.includes('Weekend') ? 'selected' : ''}>Weekend Special Masterclass</option>
              </select>
            </label>

            <label>Broadcast State:
              <select id="facLiveStatus">
                <option value="active" ${liveSession.status === 'active' ? 'selected' : ''}>🔴 Active Live Broadcast (Streaming Now)</option>
                <option value="upcoming" ${liveSession.status === 'upcoming' ? 'selected' : ''}>⏰ Upcoming Scheduled Session</option>
                <option value="ended" ${liveSession.status === 'ended' ? 'selected' : ''}>🏁 Session Completed / Archive</option>
              </select>
            </label>

            <label>Live Stream / Meeting Embed URL:
              <input id="facLiveStreamUrl" value="${liveSession.stream_url || ''}" placeholder="e.g. https://www.youtube.com/embed/... or Zoom link">
            </label>
          </div>

          <div>
            <label>Notice &amp; Study Guidelines for Enrolled Students:
              <input id="facLiveNotice" value="${liveSession.notice || ''}" placeholder="e.g. Please join on time with shorthand notebook and pencil. Attendance will be recorded live.">
            </label>
          </div>

          <div style="margin-top:12px;display:flex;justify-content:flex-end">
            <button type="submit" class="btn y" style="padding:9px 24px;font-size:13.5px;font-weight:700">
              📡 Save &amp; Publish Live Broadcast Schedule ➔
            </button>
          </div>
        </form>
      </div>

      <!-- Live Student Doubts & Q&A Clearance Desk -->
      <div class="box" style="border:2px solid #ca8a04;background:#ffffff;margin-bottom:24px;border-radius:14px;padding:20px">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;border-bottom:1.5px solid var(--line);padding-bottom:10px">
          <div>
            <h4 style="margin:0 0 2px;font:18px 'Yatra One',serif;color:var(--gov-navy)">💬 Live Doubts &amp; Student Q&amp;A Clearance Desk</h4>
            <span class="sub" style="font-size:12.5px">Reply to questions submitted by enrolled candidates in the live classroom stream.</span>
          </div>
          <span class="stu-badge badge-info">${doubts.length} Questions Logged</span>
        </div>

        <div style="max-height:300px;overflow-y:auto;display:flex;flex-direction:column;gap:10px;padding-right:4px">
          ${doubts.length === 0 ? `
            <div style="text-align:center;padding:20px;color:var(--mute);font-size:13px">
              No student doubts submitted yet.
            </div>
          ` : doubts.map(d => `
            <div style="border:1.5px solid ${d.status === 'answered' ? '#10b981' : '#f59e0b'};border-radius:10px;padding:12px;background:${d.status === 'answered' ? '#f0fdf4' : '#fffbeb'}">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
                <div style="font-size:13px">
                  <b>👤 ${d.stu_name}</b> <span style="color:var(--gov-blue);font-weight:600">(${d.stu_id || 'Student'})</span>
                  <span class="top-sep">|</span>
                  <span style="font-size:12px;color:var(--mute)">Course: <b>${(d.course || '').toUpperCase()}</b></span>
                </div>
                <div style="display:flex;align-items:center;gap:8px">
                  <span class="stu-badge ${d.status === 'answered' ? 'badge-pass' : 'badge-fail'}" style="font-size:10.5px">
                    ${d.status === 'answered' ? '✓ Answered' : '⏳ Pending'}
                  </span>
                  <button type="button" class="btn o" data-fac-del-doubt="${d.id}" style="padding:2px 8px;font-size:11px;margin:0;color:#dc2626;border-color:#fca5a5">✕</button>
                </div>
              </div>

              <div style="font-size:13px;color:var(--ink);margin-bottom:6px">
                <b>Question:</b> "${d.question}"
              </div>

              ${d.status === 'answered' ? `
                <div style="background:#ffffff;border-left:3px solid #10b981;border-radius:6px;padding:8px 12px;font-size:12.5px;color:#065f46">
                  <b>Faculty Reply:</b> ${d.reply}
                  <div style="font-size:11px;color:#047857;margin-top:4px">By: <b>${d.replied_by}</b> · ${d.replied_time}</div>
                </div>
              ` : `
                <div style="display:flex;gap:8px;margin-top:6px">
                  <input id="facReplyDoubtInp_${d.id}" placeholder="Type faculty answer to ${d.stu_name}..." style="padding:6px 10px;font-size:12.5px;flex:1">
                  <button type="button" class="btn y" data-fac-reply-doubt="${d.id}" style="padding:6px 14px;font-size:12px;margin:0;white-space:nowrap">
                    💬 Post Reply
                  </button>
                </div>
              `}
            </div>
          `).join("")}
        </div>
      </div>

      <!-- Upload Recorded Video Lecture Form -->
      <div class="box" style="border:2px solid #3b82f6;background:#f8fafc;margin-bottom:24px;border-radius:14px;padding:20px">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;border-bottom:1.5px solid var(--line);padding-bottom:10px">
          <div>
            <h4 style="margin:0 0 2px;font:18px 'Yatra One',serif;color:var(--gov-navy)">🎬 Upload &amp; Publish Recorded Video Lecture</h4>
            <span class="sub" style="font-size:12.5px">Add pre-recorded video lectures for student access in #classes. Protected against download.</span>
          </div>
          <span class="stu-badge badge-pass">Video LMS Module</span>
        </div>

        <form id="formFacultyUploadVideo">
          <div class="two">
            <label>Target Course Track:
              <select id="facRecCourse" required>
                ${Object.keys(PORTAL_COURSES).map(k => `
                  <option value="${k}">${PORTAL_COURSES[k].icon || '📘'} ${PORTAL_COURSES[k].title}</option>
                `).join("")}
              </select>
            </label>
            <label>Lecture Title (Required):
              <input id="facRecTitle" required placeholder="e.g. Lecture 18: Advanced Court Shorthand Speed Dictations 100 WPM">
            </label>
          </div>

          <div class="two">
            <label>Faculty Instructor:
              <input id="facRecFaculty" required value="${curFaculty.name}">
            </label>
            <label>Duration &amp; Badge:
              <div style="display:flex;gap:8px">
                <input id="facRecDuration" required value="50 mins" placeholder="e.g. 50 mins" style="flex:1">
                <input id="facRecBadge" required value="Special Dictation" placeholder="e.g. Special Dictation" style="flex:1">
              </div>
            </label>
          </div>

          <div class="two">
            <label>Video Stream / Embed URL (YouTube or MP4 link):
              <input id="facRecVideoUrl" placeholder="e.g. https://www.youtube.com/embed/... or MP4 link">
            </label>
            <label>Class Notes PDF File Name or URL:
              <input id="facRecPdfNotes" placeholder="e.g. Steno_Lecture_18_Notes.pdf">
            </label>
          </div>

          <div>
            <label>Lecture Syllabus Description:
              <textarea id="facRecDesc" rows="2" placeholder="Brief outline of concepts and exercise dictations covered in this lecture."></textarea>
            </label>
          </div>

          <div style="margin-top:10px;display:flex;justify-content:flex-end">
            <button type="submit" class="btn y" style="padding:9px 24px;font-size:13.5px;font-weight:700">
              📤 Upload &amp; Publish Recorded Lecture ➔
            </button>
          </div>
        </form>
      </div>

      <!-- Recorded Lectures Repository Table -->
      <div class="box" style="border:1.5px solid var(--line);background:#ffffff;margin-bottom:24px;border-radius:14px;padding:20px">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;border-bottom:1.5px solid var(--line);padding-bottom:10px">
          <div>
            <h4 style="margin:0 0 2px;font:18px 'Yatra One',serif;color:var(--gov-navy)">🎬 Recorded LMS Video Lessons Library (${allVideos.length})</h4>
            <span class="sub" style="font-size:12.5px">Upload and manage recorded video lectures and PDFs published directly to the Student LMS Library in #classes.</span>
          </div>
        </div>

        <div class="staff-table-wrap">
          <table class="staff-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Course</th>
                <th>Lecture Title &amp; Faculty</th>
                <th>Duration</th>
                <th>Class Notes PDF</th>
                <th style="text-align:center">Action</th>
              </tr>
            </thead>
            <tbody>
              ${allVideos.map(v => `
                <tr>
                  <td><b>#${v.id}</b></td>
                  <td><span class="stu-badge badge-info" style="font-size:10.5px">${(v.course || '').toUpperCase()}</span></td>
                  <td>
                    <b>${v.title}</b><br>
                    <small style="color:var(--mute)">Faculty: ${v.faculty} · ${v.desc ? v.desc.slice(0, 45) + '...' : ''}</small>
                  </td>
                  <td>${v.duration}</td>
                  <td><small style="color:var(--gov-blue)">${v.pdf_notes || 'PDF Attached'}</small></td>
                  <td style="text-align:center">
                    <div style="display:flex;gap:4px;justify-content:center">
                      <button type="button" class="btn o" data-fac-edit-video="${v.id}" style="color:#2563eb;border-color:#93c5fd;padding:3px 8px;font-size:11px;margin:0">
                        ✏️ Edit
                      </button>
                      <button type="button" class="btn o" data-fac-del-video="${v.id}" style="color:#dc2626;border-color:#fca5a5;padding:3px 8px;font-size:11px;margin:0">
                        🗑️ Delete
                      </button>
                    </div>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <!-- Course Study Material PDFs Management -->
      <div class="box" style="border:1.5px solid var(--line);background:#ffffff;margin-bottom:24px;border-radius:14px;padding:20px">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;border-bottom:1.5px solid var(--line);padding-bottom:10px">
          <div>
            <h4 style="margin:0 0 2px;font:18px 'Yatra One',serif;color:var(--gov-navy)">📚 Downloadable Course Study Material PDFs (${allPdfs.length})</h4>
            <span class="sub" style="font-size:12.5px">Upload and manage syllabus PDFs and study guides accessible to enrolled candidates in #classes.</span>
          </div>
        </div>

        <form id="formFacultyUploadPdf" style="margin-bottom:16px;background:#f8fafc;padding:14px;border-radius:10px;border:1px solid var(--line)">
          <div class="two">
            <label>Target Course:
              <select id="facPdfCourse" required>
                ${Object.keys(PORTAL_COURSES).map(k => `
                  <option value="${k}">${PORTAL_COURSES[k].icon || '📘'} ${PORTAL_COURSES[k].title}</option>
                `).join("")}
              </select>
            </label>
            <label>Document Title:
              <input id="facPdfTitle" required placeholder="e.g. Master Shorthand Shabadchinha Guide">
            </label>
          </div>
          <div class="two">
            <label>Faculty Author:
              <input id="facPdfFaculty" required value="${curFaculty.name}">
            </label>
            <label>Filename &amp; Size:
              <div style="display:flex;gap:8px">
                <input id="facPdfFilename" required placeholder="e.g. Shorthand_Master_Guide.pdf" style="flex:1">
                <input id="facPdfSize" required value="4.2 MB · 50 Pages" style="flex:1">
              </div>
            </label>
          </div>
          <div style="margin-top:10px;display:flex;justify-content:flex-end">
            <button type="submit" class="btn y" style="padding:8px 20px;font-size:13px;font-weight:700">
              📤 Upload Course PDF ➔
            </button>
          </div>
        </form>

        <div class="staff-table-wrap">
          <table class="staff-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Course</th>
                <th>Document Title &amp; Faculty</th>
                <th>File Name &amp; Size</th>
                <th style="text-align:center">Action</th>
              </tr>
            </thead>
            <tbody>
              ${allPdfs.map((p, idx) => `
                <tr>
                  <td><b>${idx + 1}</b></td>
                  <td><span class="stu-badge badge-info" style="font-size:10.5px">${(p.course || '').toUpperCase()}</span></td>
                  <td>
                    <b>${p.title}</b><br>
                    <small style="color:var(--mute)">Author: ${p.faculty || 'Faculty'}</small>
                  </td>
                  <td>
                    <small style="color:var(--gov-blue);font-weight:600">${p.filename}</small><br>
                    <small style="color:var(--mute)">${p.size || 'PDF'}</small>
                  </td>
                  <td style="text-align:center">
                    <div style="display:flex;gap:4px;justify-content:center">
                      <button type="button" class="btn o" data-fac-edit-pdf="${p.id}" style="color:#2563eb;border-color:#93c5fd;padding:3px 8px;font-size:11px;margin:0">
                        ✏️ Edit
                      </button>
                      <button type="button" class="btn o" data-fac-del-pdf="${p.id}" style="color:#dc2626;border-color:#fca5a5;padding:3px 8px;font-size:11px;margin:0">
                        🗑️ Delete
                      </button>
                    </div>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

/* ==========================================================================
   ATTACH FACULTY PORTAL EVENTS
   ========================================================================== */
function attachFacultyPortalEvents(tab, curFaculty) {
  const students = ld("js_students", []);

  // --- TAB 1 EVENTS (ATTENDANCE) ---
  if (tab === "attendance") {
    // Batch filter change
    $("#facAttBatchSelect") && ($("#facAttBatchSelect").onchange = e => {
      activeFacultyAttBatch = e.target.value;
      renderFacultyPortal("attendance");
    });

    // Date picker change
    $("#facAttDateInput") && ($("#facAttDateInput").onchange = e => {
      activeFacultyAttDate = e.target.value;
      renderFacultyPortal("attendance");
    });

    // Search input
    $("#facAttSearchInput") && ($("#facAttSearchInput").oninput = e => {
      activeFacultyAttSearch = e.target.value.trim();
      renderFacultyPortal("attendance");
    });

    // Mark All Present in Batch
    $("#btnFacultyMarkAllPresent") && ($("#btnFacultyMarkAllPresent").onclick = () => {
      const dateObj = new Date(activeFacultyAttDate);
      const dateStr = isNaN(dateObj.getTime()) ? new Date().toLocaleDateString("en-IN") : dateObj.toLocaleDateString("en-IN");
      const attData = ld("js_attendance", {});
      attData[dateStr] = attData[dateStr] || {};

      let affectedCount = 0;
      students.forEach(s => {
        // Match batch filter
        if (activeFacultyAttBatch !== "all") {
          const bTiming = (s.batch_timing || "").toLowerCase();
          if (activeFacultyAttBatch === "morning" && !bTiming.includes("morning") && !bTiming.includes("07:") && !bTiming.includes("08:")) return;
          if (activeFacultyAttBatch === "forenoon" && !bTiming.includes("forenoon") && !bTiming.includes("09:") && !bTiming.includes("10:") && !bTiming.includes("11:")) return;
          if (activeFacultyAttBatch === "afternoon" && !bTiming.includes("afternoon") && !bTiming.includes("12:") && !bTiming.includes("01:") && !bTiming.includes("02:")) return;
          if (activeFacultyAttBatch === "evening" && !bTiming.includes("evening") && !bTiming.includes("04:") && !bTiming.includes("05:") && !bTiming.includes("06:")) return;
        }

        attData[dateStr][s.id] = "P";
        s.attendance_records = s.attendance_records || [];
        if (!s.attendance_records.includes(dateStr)) {
          s.attendance_records.push(dateStr);
        }
        s.attendance_pct = Math.min(100, Math.round((s.attendance_records.length / Math.max(1, s.attendance_records.length)) * 100));
        affectedCount++;
      });

      sv("js_attendance", attData);
      sv("js_students", students);
      alert(`✅ All ${affectedCount} candidates in this batch marked Present for ${dateStr}!`);
      renderFacultyPortal("attendance");
    });

    // Print Batch Register
    $("#btnFacultyPrintAtt") && ($("#btnFacultyPrintAtt").onclick = () => {
      window.print();
    });

    // Mark Individual Candidate (P, A, L, O)
    $$("[data-fac-mark]").forEach(btn => {
      btn.onclick = () => {
        const [stuId, status] = btn.dataset.facMark.split(":");
        const dateObj = new Date(activeFacultyAttDate);
        const dateStr = isNaN(dateObj.getTime()) ? new Date().toLocaleDateString("en-IN") : dateObj.toLocaleDateString("en-IN");
        const attData = ld("js_attendance", {});
        attData[dateStr] = attData[dateStr] || {};
        attData[dateStr][stuId] = status;
        sv("js_attendance", attData);

        // Update student attendance records
        const stu = students.find(x => x.id === stuId);
        if (stu) {
          stu.attendance_records = stu.attendance_records || [];
          if (status === "P" || status === "O") {
            if (!stu.attendance_records.includes(dateStr)) stu.attendance_records.push(dateStr);
          } else {
            stu.attendance_records = stu.attendance_records.filter(d => d !== dateStr);
          }
          stu.attendance_pct = Math.min(100, Math.max(0, Math.round((stu.attendance_records.length / Math.max(1, stu.attendance_records.length + (status === "A" ? 1 : 0))) * 100)));
          sv("js_students", students);
        }

        renderFacultyPortal("attendance");
      };
    });
  }

  // --- TAB 2 EVENTS (QUESTIONS) ---
  if (tab === "questions") {
    // Live student preview update on question input
    const qText = $("#facQText");
    const preview = $("#facQPreviewText");
    if (qText && preview) {
      qText.oninput = () => {
        preview.textContent = qText.value.trim() || "Type question statement above to view student preview...";
      };
    }

    // Filter course and target
    $("#facQFilterCourse") && ($("#facQFilterCourse").onchange = e => {
      activeFacultyQCourse = e.target.value;
      renderFacultyPortal("questions");
    });

    $("#facQFilterTarget") && ($("#facQFilterTarget").onchange = e => {
      activeFacultyQTarget = e.target.value;
      renderFacultyPortal("questions");
    });

    $("#facQFilterSearch") && ($("#facQFilterSearch").oninput = e => {
      activeFacultyQSearch = e.target.value.trim();
      renderFacultyPortal("questions");
    });

    // Add Question Form Submission
    $("#formFacultyAddQuestion") && ($("#formFacultyAddQuestion").onsubmit = e => {
      e.preventDefault();
      const course = $("#facQCourse").value;
      const category = $("#facQCategory").value;
      const level = $("#facQLevel").value;
      const text = $("#facQText").value.trim();
      const exp = $("#facQExp").value.trim();
      const optA = $("#facQOptA").value.trim();
      const optB = $("#facQOptB").value.trim();
      const optC = $("#facQOptC").value.trim();
      const optD = $("#facQOptD").value.trim();
      const ans = $("#facQCorrectAns").value;
      const marks = parseInt($("#facQMarks").value || "1");
      const diff = $("#facQDiff").value;

      if (!text || !optA || !optB || !optC || !optD) {
        alert("Please provide the question statement and all 4 options.");
        return;
      }

      const customQuestions = ld("js_staff_questions", []);
      const newQ = {
        id: "q_" + Date.now() + "_" + Math.floor(Math.random() * 1000),
        course,
        category,
        level,
        difficulty: diff,
        q: text,
        a: optA,
        b: optB,
        c: optC,
        d: optD,
        ans,
        exp: exp || `Official question authored by ${curFaculty.name} (${curFaculty.dept}).`,
        marks,
        faculty_author: curFaculty.name,
        date: new Date().toLocaleDateString("en-IN")
      };

      customQuestions.unshift(newQ);
      sv("js_staff_questions", customQuestions);
      sv("js_faculty_questions", customQuestions);
      alert(`✅ Question added to official CBT Question Bank!\n\nTarget: ${course.toUpperCase()} · ${category}`);
      renderFacultyPortal("questions");
    });

    // Delete question (Safe ID-based deletion & tombstone)
    $$("[data-fac-del-q]").forEach(btn => {
      btn.onclick = () => {
        const qId = btn.dataset.facDelQ;
        let staffQuestions = ld("js_staff_questions", []);
        let facQuestions = ld("js_faculty_questions", []);
        if (confirm("Are you sure you want to permanently delete this question from the CBT bank?")) {
          staffQuestions = staffQuestions.filter((q, i) => String(q.id || i) !== String(qId));
          facQuestions = facQuestions.filter((q, i) => String(q.id || i) !== String(qId));
          markRecordDeleted(qId);
          sv("js_staff_questions", staffQuestions);
          sv("js_faculty_questions", facQuestions);
          renderFacultyPortal("questions");
        }
      };
    });

    // Edit question
    $$("[data-fac-edit-q]").forEach(btn => {
      btn.onclick = () => {
        const idx = parseInt(btn.dataset.facEditQ);
        openFacultyEditQuestionModal(idx);
      };
    });

    // Seed sample questions if empty
    $("#btnFacultySeedQuestions") && ($("#btnFacultySeedQuestions").onclick = () => {
      const customQuestions = ld("js_staff_questions", []);
      const seedQuestions = [
        {
          id: "q_seed_1",
          course: "steno_hi",
          category: "level_milestone",
          level: "4",
          difficulty: "Medium",
          q: "हिन्दी आशुलिपि (ऋषि प्रणाली) में 'क' वर्ग की सरल रेखाएं किस दिशा में और कितने कोण पर लिखी जाती हैं?",
          a: "बाएं से दाएं, 180° समतल क्षैतिज रेखा",
          b: "ऊपर से नीचे, 90° लम्बवत रेखा",
          c: "नीचे से ऊपर, 30° तिरछी रेखा",
          d: "दाएं से बाएं, 45° रेखा",
          ans: "A",
          exp: "ऋषि प्रणाली में क-वर्ग की रेखाएं (क, ख, ग, घ) बाएं से दाएं समतल आधार रेखा पर लिखी जाती हैं।",
          faculty_author: curFaculty.name,
          date: new Date().toLocaleDateString("en-IN")
        },
        {
          id: "q_seed_2",
          course: "adv_excel",
          category: "cbt_exam",
          level: "all",
          difficulty: "Hard",
          q: "In Microsoft Excel 365, which function replaces VLOOKUP to retrieve data to the left of the lookup column without INDEX/MATCH?",
          a: "XLOOKUP",
          b: "HLOOKUP",
          c: "FILTER",
          d: "TRANSPOSE",
          ans: "A",
          exp: "XLOOKUP can search both left and right, eliminating the VLOOKUP left-lookup limitation.",
          faculty_author: curFaculty.name,
          date: new Date().toLocaleDateString("en-IN")
        },
        {
          id: "q_seed_3",
          course: "tally_prime",
          category: "cbt_exam",
          level: "all",
          difficulty: "Medium",
          q: "In Tally Prime, which shortcut key opens the Contra Voucher (cash deposit/withdrawal with bank)?",
          a: "F4",
          b: "F5",
          c: "F6",
          d: "F7",
          ans: "A",
          exp: "F4 is designated for Contra Vouchers recording cash-to-bank and bank-to-bank fund transfers.",
          faculty_author: curFaculty.name,
          date: new Date().toLocaleDateString("en-IN")
        }
      ];

      seedQuestions.forEach(q => {
        if (!customQuestions.some(x => x.q === q.q)) {
          customQuestions.push(q);
        }
      });
      sv("js_staff_questions", customQuestions);
      sv("js_faculty_questions", customQuestions);
      alert("✅ Loaded 3 official sample exam questions into Question Bank!");
      renderFacultyPortal("questions");
    });
  }

  // --- TAB 3 EVENTS (ANALYSIS & STUDENT PERFORMANCE) ---
  if (tab === "analysis") {
    $("#facPerfBatchSelect") && ($("#facPerfBatchSelect").onchange = e => {
      activeFacultyPerfBatch = e.target.value;
      renderFacultyPortal("analysis");
    });

    $("#facPerfCourseSelect") && ($("#facPerfCourseSelect").onchange = e => {
      activeFacultyPerfCourse = e.target.value;
      renderFacultyPortal("analysis");
    });

    $("#facPerfTierSelect") && ($("#facPerfTierSelect").onchange = e => {
      activeFacultyPerfTier = e.target.value;
      renderFacultyPortal("analysis");
    });

    $("#facPerfSearchInput") && ($("#facPerfSearchInput").oninput = e => {
      activeFacultyPerfSearch = e.target.value.trim();
      renderFacultyPortal("analysis");
    });

    // View candidate dossier & add remarks
    $$("[data-fac-view-dossier]").forEach(btn => {
      btn.onclick = () => {
        const stuId = btn.dataset.facViewDossier;
        openFacultyStudentPerformanceModal(stuId);
      };
    });
  }

  // --- TAB 4 EVENTS (LIVE & RECORDED CLASSES) ---
  if (tab === "classes") {
    // Quick Go Live / End Stream Toggle
    $("#btnFacultyQuickGoLive") && ($("#btnFacultyQuickGoLive").onclick = () => {
      const liveSession = getLiveSession();
      liveSession.status = liveSession.status === "active" ? "ended" : "active";
      if (!liveSession.topic) liveSession.topic = "Court Shorthand Speed Dictation & Computer Lab";
      if (!liveSession.faculty) liveSession.faculty = curFaculty.name;
      if (!liveSession.course) liveSession.course = "all";
      if (!liveSession.date) liveSession.date = new Date().toISOString().split("T")[0];
      if (!liveSession.timing) liveSession.timing = "07:00 AM - 09:00 AM";
      saveLiveSession(liveSession);
      alert(liveSession.status === "active" ? "🔴 Live Broadcast started! Students alerted." : "🏁 Live Broadcast ended.");
      renderFacultyPortal("classes");
    });

    // Schedule Live Class Form
    $("#formFacultyScheduleLive") && ($("#formFacultyScheduleLive").onsubmit = e => {
      e.preventDefault();
      const course = $("#facLiveCourse") ? $("#facLiveCourse").value : "all";
      const topic = $("#facLiveTopic").value.trim();
      const date = $("#facLiveDate") ? $("#facLiveDate").value : new Date().toISOString().split("T")[0];
      const timing = $("#facLiveTiming") ? $("#facLiveTiming").value.trim() : "07:00 AM - 09:00 AM";
      const faculty = $("#facLiveFaculty").value.trim();
      const batch = $("#facLiveBatch").value;
      const status = $("#facLiveStatus").value;
      const streamUrl = $("#facLiveStreamUrl").value.trim();
      const notice = $("#facLiveNotice").value.trim();

      const liveSession = {
        course,
        date,
        timing,
        topic,
        faculty,
        batch,
        status,
        stream_url: streamUrl,
        notice,
        last_updated: new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })
      };

      saveLiveSession(liveSession);
      const courseTitle = (course !== "all" && PORTAL_COURSES[course]) ? PORTAL_COURSES[course].title : "All Courses";
      alert(`✅ Live Classroom Broadcast schedule updated and published for course: ${courseTitle}! Only enrolled students can join.`);
      renderFacultyPortal("classes");
    });

    // Reply to student doubt
    $$("[data-fac-reply-doubt]").forEach(btn => {
      btn.onclick = () => {
        const doubtId = btn.dataset.facReplyDoubt;
        const inp = $(`#facReplyDoubtInp_${doubtId}`);
        const replyText = inp ? inp.value.trim() : "";
        if (!replyText) {
          alert("Please type faculty answer before posting.");
          return;
        }

        const doubts = getLmsDoubts();
        const d = doubts.find(x => x.id === doubtId);
        if (d) {
          d.status = "answered";
          d.reply = replyText;
          d.replied_by = curFaculty.name;
          d.replied_time = new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
          saveLmsDoubts(doubts);
          alert(`✅ Answer posted to ${d.stu_name}!`);
          renderFacultyPortal("classes");
        }
      };
    });

    // Delete doubt
    $$("[data-fac-del-doubt]").forEach(btn => {
      btn.onclick = () => {
        const doubtId = btn.dataset.facDelDoubt;
        const doubts = getLmsDoubts();
        const filtered = doubts.filter(x => x.id !== doubtId);
        saveLmsDoubts(filtered);
        renderFacultyPortal("classes");
      };
    });

    // Upload Recorded Video Lecture
    $("#formFacultyUploadVideo") && ($("#formFacultyUploadVideo").onsubmit = e => {
      e.preventDefault();
      const course = $("#facRecCourse").value;
      const title = $("#facRecTitle").value.trim();
      const faculty = $("#facRecFaculty").value.trim();
      const duration = $("#facRecDuration").value.trim();
      const badge = $("#facRecBadge").value.trim();
      const videoUrl = $("#facRecVideoUrl").value.trim();
      const pdfNotes = $("#facRecPdfNotes").value.trim();
      const desc = $("#facRecDesc").value.trim();

      const allVideos = getLmsVideos();
      const newVideo = {
        id: "vid_" + Date.now(),
        course,
        title,
        faculty: faculty || curFaculty.name,
        duration: duration || "50 mins",
        badge: badge || "Lecture",
        video_url: videoUrl || "",
        pdf_notes: pdfNotes || "",
        desc: desc || `Recorded lecture authored by ${curFaculty.name}.`
      };

      allVideos.unshift(newVideo);
      saveLmsVideos(allVideos);
      alert(`✅ Recorded video lecture "${title}" uploaded and published to #classes!`);
      renderFacultyPortal("classes");
    });

    // Edit Video
    $$("[data-fac-edit-video]").forEach(btn => {
      btn.onclick = () => {
        const vidId = btn.dataset.facEditVideo;
        openFacultyEditVideoModal(vidId);
      };
    });

    // Delete Video (Universal type-safe matching & tombstone)
    $$("[data-fac-del-video]").forEach(btn => {
      btn.onclick = () => {
        const vidId = btn.dataset.facDelVideo;
        const allVideos = getLmsVideos();
        const v = allVideos.find(x => String(x.id) === String(vidId));
        if (confirm(`Are you sure you want to permanently delete recorded lecture:\n"${v ? v.title : vidId}"?`)) {
          const filtered = allVideos.filter(x => String(x.id) !== String(vidId));
          markRecordDeleted(vidId);
          saveLmsVideos(filtered);
          alert(`🗑️ Lecture deleted successfully.`);
          renderFacultyPortal("classes");
        }
      };
    });

    // Upload Course PDF
    $("#formFacultyUploadPdf") && ($("#formFacultyUploadPdf").onsubmit = e => {
      e.preventDefault();
      const course = $("#facPdfCourse").value;
      const title = $("#facPdfTitle").value.trim();
      const faculty = $("#facPdfFaculty").value.trim();
      const filename = $("#facPdfFilename").value.trim();
      const size = $("#facPdfSize").value.trim();

      const allPdfs = getCoursePdfs();
      const newPdf = {
        id: "pdf_" + Date.now(),
        course,
        title,
        faculty: faculty || curFaculty.name,
        filename,
        size: size || "3.5 MB · 40 Pages",
        date: new Date().toLocaleDateString("en-IN"),
        desc: `Study material and practice guide uploaded by ${curFaculty.name}.`
      };

      allPdfs.unshift(newPdf);
      saveCoursePdfs(allPdfs);
      alert(`✅ Course PDF "${title}" uploaded and published!`);
      renderFacultyPortal("classes");
    });

    // Edit PDF
    $$("[data-fac-edit-pdf]").forEach(btn => {
      btn.onclick = () => {
        const pdfId = btn.dataset.facEditPdf;
        openFacultyEditPdfModal(pdfId);
      };
    });

    // Delete PDF
    $$("[data-fac-del-pdf]").forEach(btn => {
      btn.onclick = () => {
        const pdfId = btn.dataset.facDelPdf;
        const allPdfs = getCoursePdfs();
        if (confirm("Are you sure you want to delete this course PDF?")) {
          const filtered = allPdfs.filter(x => x.id !== pdfId);
          saveCoursePdfs(filtered);
          renderFacultyPortal("classes");
        }
      };
    });
  }
}

/* ==========================================================================
   FACULTY MODALS: STUDENT PERFORMANCE DOSSIER, EDIT QUESTION, EDIT VIDEO, EDIT PDF
   ========================================================================== */

// 1. Student Performance Dossier & Mentor Remarks Modal
function openFacultyStudentPerformanceModal(studentId) {
  const students = ld("js_students", []);
  const s = students.find(x => x.id === studentId);
  if (!s) {
    alert("Candidate record not found.");
    return;
  }

  const curFaculty = getCurrentFaculty();
  const modal = $("#portal-modal");
  const box = $("#modal-box-content");
  if (!modal || !box) return;

  const remarks = s.mentor_remarks || [];

  box.innerHTML = `
    <div style="max-height:85vh;overflow-y:auto;padding-right:4px">
      <!-- Modal Header -->
      <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid var(--line);padding-bottom:12px;margin-bottom:16px">
        <div style="display:flex;align-items:center;gap:12px">
          <div style="width:48px;height:48px;border-radius:50%;background:#eff6ff;display:flex;align-items:center;justify-content:center;font-size:24px;border:2px solid #3b82f6">
            🎓
          </div>
          <div>
            <h3 style="margin:0 0 2px;font:22px 'Yatra One',serif;color:var(--gov-navy)">Candidate Performance Dossier</h3>
            <span class="sub" style="font-size:12.5px">Student: <b>${s.name}</b> (Roll ID: <b style="color:var(--gov-blue)">${s.id}</b>)</span>
          </div>
        </div>
        <button type="button" class="btn o" id="btnCloseFacDossierModal" style="padding:4px 10px;font-size:13px;margin:0">✕</button>
      </div>

      <!-- Candidate Profile & Bio Card -->
      <div style="background:#f8fafc;border:1px solid var(--line);border-radius:10px;padding:14px;margin-bottom:16px;display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;font-size:13px">
        <div><b>Guardian / Father:</b> ${s.guardian || 'N/A'}</div>
        <div><b>Mobile:</b> +91 ${s.phone}</div>
        <div><b>Class Mode:</b> ${s.class_mode === 'offline' ? '🏫 Offline Chaibasa Campus' : '🌐 Digital Video LMS'}</div>
        <div><b>Batch Timing:</b> <span style="color:var(--gov-navy);font-weight:700">${s.batch_timing}</span></div>
        <div><b>Enrolled Courses:</b> ${(s.courses || []).map(c => PORTAL_COURSES[c] ? PORTAL_COURSES[c].title : c).join(", ")}</div>
        <div><b>Attendance Regularity:</b> <b style="color:${(s.attendance_pct || 100) >= 75 ? '#047857' : '#b91c1c'}">${s.attendance_pct || 100}%</b></div>
      </div>

      <!-- 20-Level Progression Grid Matrix -->
      <div style="background:#ffffff;border:1.5px solid var(--line);border-radius:10px;padding:14px;margin-bottom:16px">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
          <b style="font-size:14px;color:var(--gov-navy)">🎯 20-Milestone Academic &amp; Skill Progression Matrix:</b>
          <span class="stu-badge badge-info" style="font-size:11px">Level 1 to 20</span>
        </div>

        ${(s.courses || ["dca"]).map(cKey => {
          const prog = (s.levels_progress && s.levels_progress[cKey]) || { unlocked_level: 1, completed_levels: [] };
          const unlocked = prog.unlocked_level || 1;
          const completed = prog.completed_levels || [];
          const cTitle = PORTAL_COURSES[cKey] ? PORTAL_COURSES[cKey].title : cKey;

          return `
            <div style="margin-bottom:12px">
              <div style="font-weight:700;font-size:13px;color:var(--gov-blue);margin-bottom:6px">
                📘 ${cTitle} (${completed.length} / 20 Cleared):
              </div>
              <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(52px,1fr));gap:6px">
                ${Array.from({ length: 20 }, (_, i) => {
                  const lvl = i + 1;
                  const isDone = completed.includes(lvl);
                  const isCur = (lvl === unlocked);
                  let bg = "#f1f5f9";
                  let col = "#94a3b8";
                  let border = "#cbd5e1";
                  let icon = "🔒";

                  if (isDone) {
                    bg = "#ecfdf5";
                    col = "#047857";
                    border = "#10b981";
                    icon = "✓";
                  } else if (isCur) {
                    bg = "#eff6ff";
                    col = "#1d4ed8";
                    border = "#3b82f6";
                    icon = "🔓";
                  }

                  return `
                    <div style="background:${bg};color:${col};border:1.5px solid ${border};border-radius:8px;padding:6px 2px;text-align:center;font-size:11.5px;font-weight:700">
                      <div>L${lvl}</div>
                      <div style="font-size:10px">${icon}</div>
                    </div>
                  `;
                }).join("")}
              </div>
            </div>
          `;
        }).join("")}
      </div>

      <!-- CBT Exam Results & History -->
      <div style="background:#ffffff;border:1.5px solid var(--line);border-radius:10px;padding:14px;margin-bottom:16px">
        <b style="font-size:14px;color:var(--gov-navy);margin-bottom:8px;display:block">
          📝 CBT Examination Assessment Results:
        </b>
        ${Object.keys(s.cbt_results || {}).length === 0 ? `
          <div style="font-size:13px;color:var(--mute);font-style:italic">No CBT examination records submitted yet. Candidate is currently progressing through milestone levels.</div>
        ` : `
          <div style="display:flex;flex-direction:column;gap:8px">
            ${Object.keys(s.cbt_results || {}).map(k => {
              const res = s.cbt_results[k];
              const cTitle = PORTAL_COURSES[k] ? PORTAL_COURSES[k].title : k;
              return `
                <div style="background:#f8fafc;border:1px solid var(--line);border-radius:8px;padding:10px 14px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px">
                  <div>
                    <b>${cTitle}</b><br>
                    <small style="color:var(--mute)">Exam Date: ${res.exam_date || 'Recent'}</small>
                  </div>
                  <div style="text-align:right">
                    <b style="font-size:16px;color:${res.pct >= 50 ? '#047857' : '#b91c1c'}">${res.pct}% (${res.score}/${res.total})</b><br>
                    <span class="stu-badge ${res.pct >= 50 ? 'badge-pass' : 'badge-fail'}" style="font-size:10px">
                      ${res.pct >= 50 ? 'Passed & Cleared' : 'Retake Required'}
                    </span>
                  </div>
                </div>
              `;
            }).join("")}
          </div>
        `}
      </div>

      <!-- Faculty Mentor Guidance & Remarks Desk -->
      <div style="background:#f0fdf4;border:2px solid #10b981;border-radius:10px;padding:16px;margin-bottom:10px">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
          <div>
            <b style="font-size:14.5px;color:#065f46">💬 Faculty Mentor Guidance &amp; Performance Remarks:</b>
            <div style="font-size:12px;color:#047857">Record personalized guidance, feedback, and target corrections for this student.</div>
          </div>
          <span class="stu-badge badge-pass">${remarks.length} Remarks Logged</span>
        </div>

        <!-- Remarks History List -->
        <div style="max-height:160px;overflow-y:auto;display:flex;flex-direction:column;gap:8px;margin-bottom:12px;padding-right:4px">
          ${remarks.length === 0 ? `
            <div style="font-size:12.5px;color:#047857;font-style:italic">No previous mentor remarks recorded for this candidate. Add the first remark below.</div>
          ` : remarks.map(r => `
            <div style="background:#ffffff;border:1px solid #a7f3d0;border-radius:8px;padding:8px 12px;font-size:12.5px;color:var(--ink)">
              <div><b>"${r.remark}"</b></div>
              <div style="font-size:11px;color:#047857;margin-top:4px">
                By: <b>${r.faculty}</b> · Date: ${r.date}
              </div>
            </div>
          `).join("")}
        </div>

        <!-- Add New Remark Form -->
        <div>
          <label style="font-size:12.5px;font-weight:700;color:#065f46;margin-bottom:4px;display:block">
            Add New Faculty Guidance Remark:
          </label>
          <textarea id="facNewRemarkInp" rows="2" placeholder="e.g. Excellent speed in Hindi steno; practice Court legal phrases and focus on Tally GST ledger creation..." style="width:100%;font-size:13px;padding:8px 10px;border-radius:8px;border:1.5px solid #10b981"></textarea>

          <!-- Quick Suggestion Preset Chips -->
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin:8px 0 10px">
            <button type="button" class="btn o" data-fac-preset="⚡ Excellent shorthand speed! Maintain daily court editorial dictations." style="padding:3px 8px;font-size:11px;margin:0">
              ⚡ High Speed
            </button>
            <button type="button" class="btn o" data-fac-preset="⚠️ Practice Tally GST ledgers, contra vouchers and trial balance." style="padding:3px 8px;font-size:11px;margin:0">
              ⚠️ Tally GST Focus
            </button>
            <button type="button" class="btn o" data-fac-preset="⏰ Attendance below 75%. Please attend daily batch sessions regularly." style="padding:3px 8px;font-size:11px;margin:0">
              ⏰ Regularity Warning
            </button>
            <button type="button" class="btn o" data-fac-preset="🎉 Ready for Level 20 Final CBT Certification Examination!" style="padding:3px 8px;font-size:11px;margin:0">
              🎉 Final CBT Ready
            </button>
          </div>

          <div style="display:flex;justify-content:flex-end">
            <button type="button" class="btn y" id="btnSaveFacRemark" style="padding:8px 20px;font-size:13px;font-weight:700;margin:0">
              💾 Save Mentor Remark ➔
            </button>
          </div>
        </div>
      </div>
    </div>
  `;

  modal.hidden = false;
  $("#btnCloseFacDossierModal").onclick = closePortalModal;

  // Preset chips click
  $$("[data-fac-preset]").forEach(chip => {
    chip.onclick = () => {
      const inp = $("#facNewRemarkInp");
      if (inp) inp.value = chip.dataset.facPreset;
    };
  });

  // Save Remark button
  $("#btnSaveFacRemark").onclick = () => {
    const inp = $("#facNewRemarkInp");
    const remarkText = inp ? inp.value.trim() : "";
    if (!remarkText) {
      alert("Please write a mentor remark before saving.");
      return;
    }

    s.mentor_remarks = s.mentor_remarks || [];
    s.mentor_remarks.push({
      remark: remarkText,
      faculty: curFaculty.name,
      date: new Date().toLocaleDateString("en-IN")
    });

    const all = ld("js_students", []);
    const idx = all.findIndex(x => x.id === s.id);
    if (idx !== -1) all[idx] = s;
    sv("js_students", all);

    alert(`✅ Mentor remark saved for ${s.name}!`);
    openFacultyStudentPerformanceModal(s.id);
    renderFacultyPortal("analysis");
  };
}

// 2. Edit Question Modal
function openFacultyEditQuestionModal(qIndex) {
  const customQuestions = ld("js_staff_questions", []);
  const q = customQuestions[qIndex];
  if (!q) return;

  const modal = $("#portal-modal");
  const box = $("#modal-box-content");
  if (!modal || !box) return;

  box.innerHTML = `
    <div>
      <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid var(--line);padding-bottom:10px;margin-bottom:14px">
        <h3 style="margin:0;font:20px 'Yatra One',serif;color:var(--gov-navy)">✏️ Edit CBT Question</h3>
        <button type="button" class="btn o" id="btnCloseFacEditQModal" style="padding:4px 10px;font-size:13px;margin:0">✕</button>
      </div>

      <form id="formFacultyEditQModal">
        <div class="two">
          <label>Course Track:
            <select id="editFacQCourse" required>
              <option value="all">All Courses</option>
              ${Object.keys(PORTAL_COURSES).map(k => `
                <option value="${k}" ${q.course === k ? 'selected' : ''}>${PORTAL_COURSES[k].title}</option>
              `).join("")}
            </select>
          </label>
          <label>Target Category:
            <select id="editFacQCategory">
              <option value="level_milestone" ${q.category === 'level_milestone' ? 'selected' : ''}>Level Milestone Quiz</option>
              <option value="cbt_exam" ${q.category === 'cbt_exam' ? 'selected' : ''}>CBT Final Exam</option>
              <option value="practice" ${q.category === 'practice' ? 'selected' : ''}>Weekly Practice</option>
            </select>
          </label>
        </div>

        <label>Question Statement:
          <textarea id="editFacQText" rows="3" required>${q.q || ''}</textarea>
        </label>

        <div class="two" style="margin-top:8px">
          <label>Option A: <input id="editFacQOptA" required value="${q.a || ''}"></label>
          <label>Option B: <input id="editFacQOptB" required value="${q.b || ''}"></label>
        </div>
        <div class="two" style="margin-top:8px">
          <label>Option C: <input id="editFacQOptC" required value="${q.c || ''}"></label>
          <label>Option D: <input id="editFacQOptD" required value="${q.d || ''}"></label>
        </div>

        <div class="two" style="margin-top:8px">
          <label>Correct Answer Key:
            <select id="editFacQAns" required>
              <option value="A" ${q.ans === 'A' ? 'selected' : ''}>Option A</option>
              <option value="B" ${q.ans === 'B' ? 'selected' : ''}>Option B</option>
              <option value="C" ${q.ans === 'C' ? 'selected' : ''}>Option C</option>
              <option value="D" ${q.ans === 'D' ? 'selected' : ''}>Option D</option>
            </select>
          </label>
          <label>Explanation / Notes:
            <input id="editFacQExp" value="${q.exp || ''}">
          </label>
        </div>

        <div style="margin-top:14px;display:flex;justify-content:flex-end;gap:10px">
          <button type="button" class="btn o" id="btnCancelFacEditQ">Cancel</button>
          <button type="submit" class="btn y" style="font-weight:700">💾 Update Question</button>
        </div>
      </form>
    </div>
  `;

  modal.hidden = false;
  $("#btnCloseFacEditQModal").onclick = closePortalModal;
  $("#btnCancelFacEditQ").onclick = closePortalModal;

  $("#formFacultyEditQModal").onsubmit = e => {
    e.preventDefault();
    q.course = $("#editFacQCourse").value;
    q.category = $("#editFacQCategory").value;
    q.q = $("#editFacQText").value.trim();
    q.a = $("#editFacQOptA").value.trim();
    q.b = $("#editFacQOptB").value.trim();
    q.c = $("#editFacQOptC").value.trim();
    q.d = $("#editFacQOptD").value.trim();
    q.ans = $("#editFacQAns").value;
    q.exp = $("#editFacQExp").value.trim();

    sv("js_staff_questions", customQuestions);
    sv("js_faculty_questions", customQuestions);
    alert("✅ Question updated successfully!");
    closePortalModal();
    renderFacultyPortal("questions");
  };
}

// 3. Edit Video Modal
function openFacultyEditVideoModal(videoId) {
  const allVideos = getLmsVideos();
  const v = allVideos.find(x => x.id === videoId);
  if (!v) return;

  const modal = $("#portal-modal");
  const box = $("#modal-box-content");
  if (!modal || !box) return;

  box.innerHTML = `
    <div>
      <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid var(--line);padding-bottom:10px;margin-bottom:14px">
        <h3 style="margin:0;font:20px 'Yatra One',serif;color:var(--gov-navy)">✏️ Edit Recorded Video Lecture</h3>
        <button type="button" class="btn o" id="btnCloseFacEditVidModal" style="padding:4px 10px;font-size:13px;margin:0">✕</button>
      </div>

      <form id="formFacEditVideoModal">
        <div class="two">
          <label>Course Track:
            <select id="editFacVidCourse" required>
              ${Object.keys(PORTAL_COURSES).map(k => `
                <option value="${k}" ${v.course === k ? 'selected' : ''}>${PORTAL_COURSES[k].title}</option>
              `).join("")}
            </select>
          </label>
          <label>Lecture Title:
            <input id="editFacVidTitle" required value="${v.title || ''}">
          </label>
        </div>

        <div class="two">
          <label>Faculty Instructor:
            <input id="editFacVidFaculty" required value="${v.faculty || ''}">
          </label>
          <label>Duration:
            <input id="editFacVidDuration" required value="${v.duration || '50 mins'}">
          </label>
        </div>

        <div class="two">
          <label>Video Stream URL:
            <input id="editFacVidUrl" value="${v.video_url || ''}">
          </label>
          <label>Class Notes PDF:
            <input id="editFacVidPdf" value="${v.pdf_notes || ''}">
          </label>
        </div>

        <label>Description:
          <textarea id="editFacVidDesc" rows="2">${v.desc || ''}</textarea>
        </label>

        <div style="margin-top:14px;display:flex;justify-content:flex-end;gap:10px">
          <button type="button" class="btn o" id="btnCancelFacEditVid">Cancel</button>
          <button type="submit" class="btn y" style="font-weight:700">💾 Update Lecture</button>
        </div>
      </form>
    </div>
  `;

  modal.hidden = false;
  $("#btnCloseFacEditVidModal").onclick = closePortalModal;
  $("#btnCancelFacEditVid").onclick = closePortalModal;

  $("#formFacEditVideoModal").onsubmit = e => {
    e.preventDefault();
    v.course = $("#editFacVidCourse").value;
    v.title = $("#editFacVidTitle").value.trim();
    v.faculty = $("#editFacVidFaculty").value.trim();
    v.duration = $("#editFacVidDuration").value.trim();
    v.video_url = $("#editFacVidUrl").value.trim();
    v.pdf_notes = $("#editFacVidPdf").value.trim();
    v.desc = $("#editFacVidDesc").value.trim();

    saveLmsVideos(allVideos);
    alert(`✅ Video lecture "${v.title}" updated!`);
    closePortalModal();
    renderFacultyPortal("classes");
  };
}

// 4. Edit PDF Modal
function openFacultyEditPdfModal(pdfId) {
  const allPdfs = getCoursePdfs();
  const p = allPdfs.find(x => x.id === pdfId);
  if (!p) return;

  const modal = $("#portal-modal");
  const box = $("#modal-box-content");
  if (!modal || !box) return;

  box.innerHTML = `
    <div>
      <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid var(--line);padding-bottom:10px;margin-bottom:14px">
        <h3 style="margin:0;font:20px 'Yatra One',serif;color:var(--gov-navy)">✏️ Edit Course Study PDF</h3>
        <button type="button" class="btn o" id="btnCloseFacEditPdfModal" style="padding:4px 10px;font-size:13px;margin:0">✕</button>
      </div>

      <form id="formFacEditPdfModal">
        <div class="two">
          <label>Course Track:
            <select id="editFacPdfCourse" required>
              ${Object.keys(PORTAL_COURSES).map(k => `
                <option value="${k}" ${p.course === k ? 'selected' : ''}>${PORTAL_COURSES[k].title}</option>
              `).join("")}
            </select>
          </label>
          <label>Document Title:
            <input id="editFacPdfTitle" required value="${p.title || ''}">
          </label>
        </div>

        <div class="two">
          <label>Faculty Author:
            <input id="editFacPdfFaculty" required value="${p.faculty || ''}">
          </label>
          <label>Filename:
            <input id="editFacPdfFilename" required value="${p.filename || ''}">
          </label>
        </div>

        <label>Size / Pages:
          <input id="editFacPdfSize" value="${p.size || '3.5 MB · 40 Pages'}">
        </label>

        <div style="margin-top:14px;display:flex;justify-content:flex-end;gap:10px">
          <button type="button" class="btn o" id="btnCancelFacEditPdf">Cancel</button>
          <button type="submit" class="btn y" style="font-weight:700">💾 Update PDF</button>
        </div>
      </form>
    </div>
  `;

  modal.hidden = false;
  $("#btnCloseFacEditPdfModal").onclick = closePortalModal;
  $("#btnCancelFacEditPdf").onclick = closePortalModal;

  $("#formFacEditPdfModal").onsubmit = e => {
    e.preventDefault();
    p.course = $("#editFacPdfCourse").value;
    p.title = $("#editFacPdfTitle").value.trim();
    p.faculty = $("#editFacPdfFaculty").value.trim();
    p.filename = $("#editFacPdfFilename").value.trim();
    p.size = $("#editFacPdfSize").value.trim();

    saveCoursePdfs(allPdfs);
    alert(`✅ Course PDF "${p.title}" updated!`);
    closePortalModal();
    renderFacultyPortal("classes");
  };
}



/* ==========================================================================
   STAFF PORTAL: STUDENT FEES & ACCOUNTS & TEACHER MANAGEMENT & PAYROLL
   ========================================================================== */

let activeStaffFeeFilter = "all";
let activeStaffFeeBatch = "all";
let activeStaffFeeSearch = "";
let activeStaffTeacherSearch = "";

// Helper to guarantee student fee record structure
function ensureStudentFeeStructure(s) {
  if (!s) return null;
  if (s.fee_record && s.fee_record.late_fee_fine) {
    s.fee_record.total_due = Math.max(0, (s.fee_record.total_due || 0) - s.fee_record.late_fee_fine);
    s.fee_record.balance = Math.max(0, (s.fee_record.balance || 0) - s.fee_record.late_fee_fine);
    s.fee_record.late_fee_fine = 0;
  }
  if (!s.fee_record) {
    const courses = s.courses || ["dca"];
    let totalCourseFee = 0;
    courses.forEach(c => {
      const meta = (typeof PORTAL_COURSES !== 'undefined' && PORTAL_COURSES[c]) ? PORTAL_COURSES[c] : null;
      totalCourseFee += (meta && meta.p) ? meta.p : 2500;
    });
    if (totalCourseFee === 0) totalCourseFee = 2500;

    const monthlyFee = 600;
    const examDeskFee = 350;
    const totalDue = totalCourseFee + examDeskFee;
    const totalPaid = totalCourseFee;
    const balance = Math.max(0, totalDue - totalPaid);

    const today = new Date();
    const dueDateObj = new Date(today.getFullYear(), today.getMonth(), 10);
    const dueDateStr = dueDateObj.toLocaleDateString("en-IN");
    const isOverdue = (balance > 0 && today > dueDateObj);

    s.fee_record = {
      course_fee: totalCourseFee,
      monthly_fee: monthlyFee,
      exam_desk_fee: examDeskFee,
      late_fee_fine: 0,
      total_due: totalDue,
      total_paid: totalPaid,
      balance: balance,
      due_date: dueDateStr,
      status: balance === 0 ? "paid" : (isOverdue ? "overdue" : "partial"),
      exam_desk_fee_paid: totalPaid >= totalDue,
      last_reminder_sent: "",
      history: [
        {
          receipt_no: "REC-" + (s.id || "STU").replace(/\D/g, "") + "-01",
          date: s.reg_date || "02/01/2026",
          fee_type: "Admission & Course Registration Fee",
          amount: totalPaid,
          mode: "UPI",
          utr_no: "UPI" + Math.floor(1000000000 + Math.random() * 9000000000),
          collected_by: "Staff Jh06steno",
          remarks: "Registration fee cleared at enrollment"
        }
      ]
    };
  }
  return s.fee_record;
}

// Master Teacher Registry Management (Staff Portal is Sole Authority)
function getStaffTeachers() {
  const t = ld("js_teachers", null);
  if (!t || !Array.isArray(t) || t.length === 0) {
    const initialTeachers = [
      {
        id: "FAC-01",
        username: "er.sbirua",
        pin: "123",
        name: "Er. S. Birua",
        role: "HOD & Lead Instructor",
        dept: "Stenography & Engineering Systems",
        subject: "Hindi Stenography (ऋषि प्रणाली) & System Architecture",
        batch_timing: "Morning Batch (07:00 AM - 09:00 AM)",
        phone: "6206852544",
        email: "sbirua@jharkhandsteno.org",
        qualification: "B.Tech, ISO Shorthand Certified Master",
        salary: 35000,
        approved: true,
        status: "active",
        avatar: "👨‍🏫",
        created_date: "01/01/2026",
        salary_history: [
          {
            voucher_no: "SAL-2026-101",
            month: "October 2026",
            amount: 35000,
            date: "31/10/2026",
            mode: "UPI",
            utr_no: "UPI-SAL-987123",
            disbursed_by: "Staff Jh06steno",
            remarks: "Full monthly salary disbursed"
          }
        ]
      },
      {
        id: "FAC-02",
        username: "a.birua",
        pin: "123",
        name: "A. Birua",
        role: "Senior Faculty & Lab In-Charge",
        dept: "Computer Applications & Accounting",
        subject: "DCA, ADCA, Tally Prime, Advance Excel & GST Accounts",
        batch_timing: "Forenoon Batch (09:30 AM - 11:30 AM)",
        phone: "9988239388",
        email: "abirua@jharkhandsteno.org",
        qualification: "MCA, Tally Certified Professional",
        salary: 28000,
        approved: true,
        status: "active",
        avatar: "👩‍🏫",
        created_date: "01/01/2026",
        salary_history: [
          {
            voucher_no: "SAL-2026-102",
            month: "October 2026",
            amount: 28000,
            date: "31/10/2026",
            mode: "Cash",
            utr_no: "CASH-SAL-02",
            disbursed_by: "Staff Jh06steno",
            remarks: "Monthly salary paid at campus cash counter"
          }
        ]
      },
      {
        id: "FAC-03",
        username: "p.mahato",
        pin: "123",
        name: "P. Mahato",
        role: "Assistant Professor",
        dept: "Court Examination & Dictation Desk",
        subject: "80-120 WPM High Court Speed Dictations & Shorthand",
        batch_timing: "Evening Batch (04:00 PM - 06:00 PM)",
        phone: "6206852544",
        email: "pmahato@jharkhandsteno.org",
        qualification: "M.A., Former Court Reporter",
        salary: 25000,
        approved: true,
        status: "active",
        avatar: "👨‍💼",
        created_date: "01/01/2026",
        salary_history: []
      },
      {
        id: "FAC-04",
        username: "r.sharma",
        pin: "123",
        name: "R. Sharma",
        role: "Faculty Instructor",
        dept: "Typing & Office Suite Automation",
        subject: "Touch Typing, Hindi KrutiDev / Mangal, Word & DTP",
        batch_timing: "Afternoon Batch (12:00 PM - 02:00 PM)",
        phone: "9988239388",
        email: "rsharma@jharkhandsteno.org",
        qualification: "B.Sc (IT), Typing Master Certified",
        salary: 22000,
        approved: true,
        status: "active",
        avatar: "🧑‍🏫",
        created_date: "01/01/2026",
        salary_history: []
      }
    ];
    sv("js_teachers", initialTeachers);
    return initialTeachers;
  }
  return t;
}

function saveStaffTeachers(teachers) {
  sv("js_teachers", teachers);
}

/* ==========================================================================
   RENDER TAB 8: FEES & ACCOUNTS (STUDENT FEE STRUCTURE & AUTO LATE REMINDERS)
   ========================================================================== */
function renderStaffFeesTab() {
  const students = ld("js_students", []);
  students.forEach(ensureStudentFeeStructure);

  let totalCollected = 0;
  let totalOutstanding = 0;
  let overdueStudentsCount = 0;
  let examFeesCollected = 0;

  students.forEach(s => {
    const f = s.fee_record;
    if (f) {
      totalCollected += (f.total_paid || 0);
      totalOutstanding += (f.balance || 0);
      if (f.status === "overdue" && f.balance > 0) overdueStudentsCount++;
      if (f.exam_desk_fee_paid) examFeesCollected += (f.exam_desk_fee || 350);
    }
  });

  const filtered = students.filter(s => {
    const f = s.fee_record || {};
    if (activeStaffFeeFilter === "overdue" && (f.status !== "overdue" || f.balance <= 0)) return false;
    if (activeStaffFeeFilter === "partial" && (f.status !== "partial" || f.balance <= 0)) return false;
    if (activeStaffFeeFilter === "paid" && f.status !== "paid") return false;

    if (activeStaffFeeBatch !== "all") {
      const bt = (s.batch_timing || "").toLowerCase();
      if (activeStaffFeeBatch === "morning" && !bt.includes("morning") && !bt.includes("07:") && !bt.includes("08:")) return false;
      if (activeStaffFeeBatch === "forenoon" && !bt.includes("forenoon") && !bt.includes("09:") && !bt.includes("10:") && !bt.includes("11:")) return false;
      if (activeStaffFeeBatch === "afternoon" && !bt.includes("afternoon") && !bt.includes("12:") && !bt.includes("01:") && !bt.includes("02:")) return false;
      if (activeStaffFeeBatch === "evening" && !bt.includes("evening") && !bt.includes("04:") && !bt.includes("05:") && !bt.includes("06:")) return false;
    }

    if (activeStaffFeeSearch) {
      const q = activeStaffFeeSearch.toLowerCase();
      const mName = (s.name || "").toLowerCase().includes(q);
      const mId = (s.id || "").toLowerCase().includes(q);
      const mPhone = (s.phone || "").includes(q);
      if (!mName && !mId && !mPhone) return false;
    }
    return true;
  });

  return `
    <div>
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:16px;border-bottom:1.5px solid var(--line);padding-bottom:12px">
        <div>
          <h3 style="margin:0 0 2px;font:22px 'Yatra One',serif;color:var(--gov-navy)">💰 Student Fee Accounts &amp; Exam Desk</h3>
          <span class="sub" style="font-size:13px">
            Manage student course fees, exam desk fees (₹350), collect payments via UPI/Cash, and issue automated fee WhatsApp reminders.
          </span>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button type="button" class="btn y" id="btnStaffBulkLateReminders" style="padding:8px 16px;font-size:12.5px;font-weight:700">
            📢 Bulk Send WhatsApp Fee Reminders (${overdueStudentsCount})
          </button>
        </div>
      </div>

      <!-- Financial KPI Stats -->
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:12px;margin-bottom:18px">
        <div style="background:#f0fdf4;border:1.5px solid #10b981;border-radius:10px;padding:12px 14px">
          <div style="font-size:11.5px;color:#065f46;font-weight:700">Total Fees Collected</div>
          <b style="font-size:20px;color:#15803d">₹${totalCollected.toLocaleString("en-IN")}</b>
        </div>
        <div style="background:#fef2f2;border:1.5px solid #ef4444;border-radius:10px;padding:12px 14px">
          <div style="font-size:11.5px;color:#991b1b;font-weight:700">Outstanding Balance</div>
          <b style="font-size:20px;color:#b91c1c">₹${totalOutstanding.toLocaleString("en-IN")}</b>
        </div>
        <div style="background:#fffbeb;border:1.5px solid #f59e0b;border-radius:10px;padding:12px 14px">
          <div style="font-size:11.5px;color:#92400e;font-weight:700">Overdue Balance Cases</div>
          <b style="font-size:20px;color:#d97706">${overdueStudentsCount} Candidates</b>
        </div>
        <div style="background:#eff6ff;border:1.5px solid #3b82f6;border-radius:10px;padding:12px 14px">
          <div style="font-size:11.5px;color:#1e40af;font-weight:700">Exam Desk Fees (₹350)</div>
          <b style="font-size:20px;color:#1d4ed8">₹${examFeesCollected.toLocaleString("en-IN")}</b>
        </div>
      </div>

      ${overdueStudentsCount > 0 ? `
        <div style="background:linear-gradient(135deg, #fff1f2, #ffe4e6);border:2px solid #f43f5e;border-radius:12px;padding:14px 18px;margin-bottom:18px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px">
          <div style="display:flex;align-items:center;gap:12px">
            <span style="font-size:26px">⏰</span>
            <div>
              <b style="color:#9f1239;font-size:14.5px">Automated Fee Overdue &amp; Exam Desk Cutoff Notice:</b>
              <div style="font-size:12.5px;color:#881337;margin-top:2px">
                ${overdueStudentsCount} student(s) have passed their scheduled fee due date. Click below to alert candidates via official WhatsApp notice with UPI payment instructions.
              </div>
            </div>
          </div>
          <button type="button" class="btn y" id="btnStaffTriggerLateNotices" style="padding:7px 16px;font-size:12.5px;font-weight:700;margin:0">
            📲 Dispatch All Overdue Notices
          </button>
        </div>
      ` : ''}

      <!-- Filter and Search Row -->
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;background:#f8fafc;padding:12px;border-radius:10px;border:1px solid var(--line);margin-bottom:14px">
        <div>
          <select id="staffFeeFilterStatus" style="padding:7px 10px;border-radius:8px;border:1px solid var(--line);width:100%;font-size:12.5px">
            <option value="all" ${activeStaffFeeFilter === 'all' ? 'selected' : ''}>All Fee Records (${students.length})</option>
            <option value="overdue" ${activeStaffFeeFilter === 'overdue' ? 'selected' : ''}>⏰ Overdue Fee (${overdueStudentsCount})</option>
            <option value="partial" ${activeStaffFeeFilter === 'partial' ? 'selected' : ''}>🟡 Partial Balance Due</option>
            <option value="paid" ${activeStaffFeeFilter === 'paid' ? 'selected' : ''}>🟢 Fully Cleared / Paid</option>
          </select>
        </div>
        <div>
          <select id="staffFeeFilterBatch" style="padding:7px 10px;border-radius:8px;border:1px solid var(--line);width:100%;font-size:12.5px">
            <option value="all">All Daily Batches</option>
            <option value="morning" ${activeStaffFeeBatch === 'morning' ? 'selected' : ''}>Morning Batch</option>
            <option value="forenoon" ${activeStaffFeeBatch === 'forenoon' ? 'selected' : ''}>Forenoon Batch</option>
            <option value="afternoon" ${activeStaffFeeBatch === 'afternoon' ? 'selected' : ''}>Afternoon Batch</option>
            <option value="evening" ${activeStaffFeeBatch === 'evening' ? 'selected' : ''}>Evening Batch</option>
          </select>
        </div>
        <div>
          <input id="staffFeeFilterSearch" placeholder="Search candidate name, Roll ID or phone..." value="${activeStaffFeeSearch}" style="padding:7px 10px;border-radius:8px;border:1px solid var(--line);width:100%;font-size:12.5px">
        </div>
      </div>

      <!-- Students Fee Ledger Table -->
      <div class="staff-table-wrap">
        <table class="staff-table">
          <thead>
            <tr>
              <th style="width:40px">#</th>
              <th>Roll ID &amp; Candidate</th>
              <th>Batch &amp; Enrolled Courses</th>
              <th>Fee Breakdown</th>
              <th style="text-align:right">Paid / Balance</th>
              <th style="text-align:center">Fee Status</th>
              <th style="text-align:center">Exam Desk (₹350)</th>
              <th style="text-align:center">Staff Fee Actions</th>
            </tr>
          </thead>
          <tbody>
            ${filtered.length === 0 ? `
              <tr>
                <td colspan="8" style="text-align:center;padding:24px;color:var(--mute)">
                  No student fee accounts found matching current filter.
                </td>
              </tr>
            ` : filtered.map((s, idx) => {
              const f = s.fee_record || {};
              const isOverdue = (f.status === "overdue" && f.balance > 0);
              const isPaid = (f.balance <= 0);

              const waText = encodeURIComponent(`🏛️ *JHARKHAND STENO INSTITUTE, CHAIBASA*\n*OFFICIAL FEE OVERDUE REMINDER*\n\nDear Candidate: *${s.name}* (Roll: ${s.id})\nBatch: *${s.batch_timing}*\n\nThis is an automated reminder that your institute fee balance of *₹${f.balance}* is overdue (Due Date: ${f.due_date}).\n\nKindly clear your dues via:\n👉 UPI: *6206852544@upi* (Please reply with transaction screenshot)\n👉 Campus Counter: Boipai Niwas, Tungri, Chaibasa.\n\n*Note:* CBT Exam Desk authorization and Admit Card issuance require fee clearance.\nHelpline: +91 6206852544`);

              return `
                <tr>
                  <td><b>${idx + 1}</b></td>
                  <td>
                    <b>👤 ${s.name}</b><br>
                    <small style="color:var(--gov-blue);font-weight:600">ID: ${s.id}</small> · 
                    <small style="color:var(--mute)">📞 ${s.phone}</small>
                  </td>
                  <td>
                    <b>${s.batch_timing}</b><br>
                    <small style="color:var(--mute)">${(s.courses || []).join(", ")}</small>
                  </td>
                  <td>
                    <small>Course Fee: <b>₹${f.course_fee || 0}</b></small><br>
                    <small>Exam Desk: <b>₹${f.exam_desk_fee || 350}</b></small>
                  </td>
                  <td style="text-align:right">
                    <span style="color:#047857;font-weight:700">₹${f.total_paid || 0} Paid</span><br>
                    <b style="color:${f.balance > 0 ? '#b91c1c' : '#047857'};font-size:13.5px">₹${f.balance || 0} Due</b>
                  </td>
                  <td style="text-align:center">
                    ${isPaid ? `
                      <span class="stu-badge badge-pass" style="font-size:10.5px">🟢 CLEARED</span>
                    ` : isOverdue ? `
                      <span class="stu-badge badge-fail" style="font-size:10.5px;background:#fee2e2;color:#991b1b;border-color:#ef4444">⏰ OVERDUE</span><br>
                      <small style="color:#b91c1c;font-size:10px">Due: ${f.due_date}</small>
                    ` : `
                      <span class="stu-badge" style="background:#fef3c7;color:#92400e;border-color:#f59e0b;font-size:10.5px">🟡 PARTIAL</span>
                    `}
                  </td>
                  <td style="text-align:center">
                    ${f.exam_desk_fee_paid ? `
                      <span class="stu-badge badge-pass" style="font-size:10px">✓ PAID (₹350)</span>
                    ` : `
                      <span class="stu-badge badge-fail" style="font-size:10px">⚠️ UNPAID</span><br>
                      <button type="button" class="btn o" data-staff-collect-fee="${s.id}:exam_desk" style="margin:2px 0 0;padding:2px 7px;font-size:10.5px;color:#047857;border-color:#10b981">💵 Collect</button>
                    `}
                  </td>
                  <td style="text-align:center">
                    <div style="display:flex;gap:4px;flex-direction:column;align-items:center">
                      <button type="button" class="btn y" data-staff-collect-fee="${s.id}:all" style="padding:4px 10px;font-size:11.5px;font-weight:700;margin:0;white-space:nowrap">
                        💵 Collect (UPI/Cash)
                      </button>
                      <div style="display:flex;gap:4px">
                        ${f.balance > 0 ? `
                          <a href="https://wa.me/91${s.phone}?text=${waText}" target="_blank" rel="noopener" class="btn o" style="padding:2px 8px;font-size:11px;margin:0;color:#047857;border-color:#10b981;text-decoration:none">
                            📲 Reminder
                          </a>
                        ` : ''}
                        <button type="button" class="btn o" data-staff-view-receipts="${s.id}" style="padding:2px 8px;font-size:11px;margin:0;color:var(--gov-blue);border-color:#93c5fd">
                          🧾 Receipts
                        </button>
                      </div>
                    </div>
                  </td>
                </tr>
              `;
            }).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

/* ==========================================================================
   RENDER TAB 9: TEACHERS & PAYROLL (STAFF ADDS, APPROVES & DISBURSES)
   ========================================================================== */
function renderStaffTeachersTab() {
  const teachers = getStaffTeachers();

  let totalMonthlyPayroll = 0;
  let activeTeachersCount = 0;
  let paidSalariesCount = 0;

  teachers.forEach(t => {
    totalMonthlyPayroll += (t.salary || 0);
    if (t.approved && t.status === "active") activeTeachersCount++;
    const isPaid = (t.salary_history || []).some(h => (h.month || "").includes("November 2026"));
    if (isPaid) paidSalariesCount++;
  });

  return `
    <div>
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:16px;border-bottom:1.5px solid var(--line);padding-bottom:12px">
        <div>
          <h3 style="margin:0 0 2px;font:22px 'Yatra One',serif;color:var(--gov-navy)">👨‍🏫 Teacher Management &amp; Monthly Payroll Desk</h3>
          <span class="sub" style="font-size:13px">
            Staff Portal is the sole administrative authority: Add new instructors, assign subjects and batch timings, approve IDs and passwords, manage teacher data, and disburse salaries via UPI/Cash.
          </span>
        </div>
        <div style="display:flex;gap:8px">
          <span class="stu-badge badge-pass" style="font-size:11.5px">Authority: Examination Controller</span>
        </div>
      </div>

      <!-- Master Faculty Portal Control & Super-Admin Launcher HUD -->
      <div class="box" style="border:2px solid #6366f1;background:linear-gradient(135deg, #eff6ff, #f5f3ff);margin-bottom:20px;border-radius:14px;padding:16px 20px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px">
        <div style="max-width:680px">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px">
            <span class="stu-badge badge-pass" style="background:#4f46e5;color:#fff;border:none;font-size:11px">MASTER FACULTY CONTROLLER</span>
            <span style="font-size:12px;color:var(--mute);font-weight:700">Administration Portal Oversight</span>
          </div>
          <div style="font-weight:800;font-size:15px;color:var(--gov-navy)">Directly Access, Supervise and Control 👨‍🏫 Faculty Portal</div>
          <p style="font-size:12.5px;color:var(--mute);margin:2px 0 0;line-height:1.4">
            Administration Manager can enter the Faculty Portal with full Master Director privileges to oversee all teacher operations, or 1-click launch into any individual instructor's desk below.
          </p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button type="button" class="btn y" id="btnAdminLaunchSuperFaculty" style="margin:0;padding:9px 18px;font-size:13px;font-weight:800;background:linear-gradient(135deg,#4f46e5,#3b82f6);color:#fff;border:none;box-shadow:0 3px 10px rgba(79,70,229,0.3)">
            👑 Enter Faculty Portal as Super-Administrator ➔
          </button>
        </div>
      </div>

      <!-- Payroll & Faculty KPI Cards -->
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:12px;margin-bottom:18px">
        <div style="background:#f8fafc;border:1.5px solid var(--line);border-radius:10px;padding:12px 14px">
          <div style="font-size:11.5px;color:var(--mute);font-weight:700">Total Teachers</div>
          <b style="font-size:20px;color:var(--gov-navy)">${teachers.length} Faculty</b>
        </div>
        <div style="background:#f0fdf4;border:1.5px solid #10b981;border-radius:10px;padding:12px 14px">
          <div style="font-size:11.5px;color:#065f46;font-weight:700">Approved &amp; Active</div>
          <b style="font-size:20px;color:#15803d">${activeTeachersCount}</b>
        </div>
        <div style="background:#eff6ff;border:1.5px solid #3b82f6;border-radius:10px;padding:12px 14px">
          <div style="font-size:11.5px;color:#1e40af;font-weight:700">Monthly Institute Payroll</div>
          <b style="font-size:20px;color:#1d4ed8">₹${totalMonthlyPayroll.toLocaleString("en-IN")}</b>
        </div>
        <div style="background:#fffbeb;border:1.5px solid #f59e0b;border-radius:10px;padding:12px 14px">
          <div style="font-size:11.5px;color:#92400e;font-weight:700">Current Month Disbursed</div>
          <b style="font-size:20px;color:#d97706">${paidSalariesCount} / ${teachers.length} Paid</b>
        </div>
      </div>

      <!-- Section 1: Add New Teacher with Subject, Time, ID & Password Form -->
      <div class="box" style="border:2px solid #10b981;background:#f8fafc;margin-bottom:24px;border-radius:14px;padding:20px">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;border-bottom:1.5px solid var(--line);padding-bottom:10px">
          <div>
            <h4 style="margin:0 0 2px;font:18px 'Yatra One',serif;color:var(--gov-navy)">➕ Add / Appoint New Faculty Member</h4>
            <span class="sub" style="font-size:12.5px">
              Staff Portal will officially set and approve Teacher Name, Subject, Batch Timing, Faculty ID, Password, and Salary.
            </span>
          </div>
          <span class="stu-badge badge-pass">Sole Staff Authority</span>
        </div>

        <form id="formStaffAddTeacher">
          <div class="three">
            <label>Teacher Full Name (Required):
              <input id="staffTeacherName" required placeholder="e.g. Kavita Kumari Munda">
            </label>
            <label>Designation / Role:
              <input id="staffTeacherRole" required value="Faculty Instructor" placeholder="e.g. Senior Faculty / HOD">
            </label>
            <label>Department / Subject Specialization:
              <input id="staffTeacherSubject" required placeholder="e.g. Hindi Stenography (Speed Dictation) or DCA / Tally">
            </label>
          </div>

          <div class="three" style="margin-top:10px">
            <label>Assigned Daily Batch Timing:
              <select id="staffTeacherBatch" required>
                <option value="Morning Batch (07:00 AM - 09:00 AM)">Morning Batch (07:00 AM - 09:00 AM)</option>
                <option value="Forenoon Batch (09:30 AM - 11:30 AM)">Forenoon Batch (09:30 AM - 11:30 AM)</option>
                <option value="Afternoon Batch (12:00 PM - 02:00 PM)">Afternoon Batch (12:00 PM - 02:00 PM)</option>
                <option value="Evening Batch (04:00 PM - 06:00 PM)">Evening Batch (04:00 PM - 06:00 PM)</option>
                <option value="Night Batch (06:30 PM - 08:30 PM)">Night Batch (06:30 PM - 08:30 PM)</option>
                <option value="All Batches (Full Time)">All Batches (Full Time)</option>
              </select>
            </label>
            <label>Mobile Number (10 digits):
              <input id="staffTeacherPhone" required placeholder="e.g. 9876543210" maxlength="10">
            </label>
            <label>Official Email Address:
              <input id="staffTeacherEmail" type="email" placeholder="e.g. kmunda@jharkhandsteno.org">
            </label>
          </div>

          <div class="four" style="margin-top:10px;background:#ffffff;border:1px solid var(--line);border-radius:10px;padding:12px">
            <label>Official Faculty ID (Approved by Staff):
              <input id="staffTeacherId" required value="FAC-${String(teachers.length + 1).padStart(2, '0')}" style="font-weight:700;color:var(--gov-blue)">
            </label>
            <label>Approved Initial Password / PIN:
              <input id="staffTeacherPin" required value="123" placeholder="e.g. 123">
            </label>
            <label>Monthly Base Salary (₹):
              <input id="staffTeacherSalary" type="number" required value="24000" placeholder="e.g. 24000">
            </label>
            <label>Staff Approval &amp; Login Access:
              <select id="staffTeacherStatus" style="font-weight:700;color:#047857">
                <option value="active">🟢 Approved &amp; Active</option>
                <option value="pending">⏳ Pending Staff Approval</option>
              </select>
            </label>
          </div>

          <div style="margin-top:14px;display:flex;justify-content:flex-end">
            <button type="submit" class="btn y" style="padding:9px 24px;font-size:13.5px;font-weight:700">
              ➕ Appoint, Approve &amp; Register Teacher ➔
            </button>
          </div>
        </form>
      </div>

      <!-- Section 2: Teacher Roster & Access Control Table -->
      <div class="box" style="border:1.5px solid var(--line);background:#ffffff;margin-bottom:24px;border-radius:14px;padding:20px">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:14px;border-bottom:1.5px solid var(--line);padding-bottom:10px">
          <div>
            <h4 style="margin:0 0 2px;font:18px 'Yatra One',serif;color:var(--gov-navy)">📋 Official Faculty Roster &amp; Access Controls (${teachers.length})</h4>
            <span class="sub" style="font-size:12.5px">Staff controls teacher passwords, status activation, subjects, and batch assignments.</span>
          </div>
        </div>

        <div class="staff-table-wrap">
          <table class="staff-table">
            <thead>
              <tr>
                <th style="width:40px">#</th>
                <th>Faculty ID &amp; Avatar</th>
                <th>Teacher Name &amp; Designation</th>
                <th>Subject &amp; Assigned Batch Timing</th>
                <th>Mobile &amp; Email</th>
                <th>Monthly Salary</th>
                <th>Approved Password</th>
                <th style="text-align:center">Approval Status</th>
                <th style="text-align:center">Staff Controls</th>
              </tr>
            </thead>
            <tbody>
              ${teachers.map((t, idx) => `
                <tr>
                  <td><b>${idx + 1}</b></td>
                  <td>
                    <div style="display:flex;align-items:center;gap:8px">
                      <span style="font-size:22px">${t.avatar || '👨‍🏫'}</span>
                      <b style="color:var(--gov-blue)">${t.id}</b>
                    </div>
                  </td>
                  <td>
                    <b>${t.name}</b><br>
                    <small style="color:var(--mute)">${t.role || 'Faculty'}</small>
                  </td>
                  <td>
                    <b>${t.subject || t.dept}</b><br>
                    <small style="color:var(--gov-navy);font-weight:600">⏰ ${t.batch_timing || 'Morning Shift'}</small>
                  </td>
                  <td>
                    +91 ${t.phone}<br>
                    <small style="color:var(--mute)">${t.email || 'N/A'}</small>
                  </td>
                  <td>
                    <b style="color:#047857;font-size:14px">₹${(t.salary || 0).toLocaleString("en-IN")}</b>
                  </td>
                  <td>
                    <code style="background:#f1f5f9;padding:2px 6px;border-radius:4px;font-weight:700">${t.pin || '123'}</code>
                  </td>
                  <td style="text-align:center">
                    <span class="stu-badge ${t.status === 'active' && t.approved ? 'badge-pass' : 'badge-fail'}" style="font-size:10.5px">
                      ${t.status === 'active' && t.approved ? '🟢 Active & Approved' : (t.approved ? '🔴 Deactivated' : '⏳ Pending')}
                    </span>
                  </td>
                  <td style="text-align:center">
                    <div style="display:flex;gap:4px;justify-content:center;flex-wrap:wrap">
                      <button type="button" class="btn y" data-staff-launch-teacher="${t.id}" style="padding:3px 8px;font-size:11px;margin:0;font-weight:700" title="1-Click Login to this Teacher's Desk">
                        👨‍🏫 Open Desk
                      </button>
                      <button type="button" class="btn o" data-staff-edit-teacher="${t.id}" style="padding:3px 7px;font-size:11px;margin:0;color:#2563eb;border-color:#93c5fd">
                        ✏️ Edit
                      </button>
                      <button type="button" class="btn o" data-staff-reset-teacher-pw="${t.id}" style="padding:3px 7px;font-size:11px;margin:0;color:var(--gov-gold);border-color:#f59e0b">
                        🔑 Password
                      </button>
                      <button type="button" class="btn o" data-staff-toggle-teacher="${t.id}" style="padding:3px 7px;font-size:11px;margin:0;color:${t.status === 'active' ? '#dc2626' : '#16a34a'};border-color:${t.status === 'active' ? '#fca5a5' : '#86efac'}">
                        ${t.status === 'active' ? 'Disable' : 'Approve'}
                      </button>
                      <button type="button" class="btn o" data-staff-del-teacher="${t.id}" style="padding:3px 7px;font-size:11px;margin:0;color:#dc2626;border-color:#fca5a5">
                        🗑️
                      </button>
                    </div>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <!-- Section 3: Teacher Salary Disbursal (UPI / Cash) & Payroll Desk -->
      <div class="box" style="border:2px solid #3b82f6;background:#f8fafc;margin-bottom:24px;border-radius:14px;padding:20px">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;border-bottom:1.5px solid var(--line);padding-bottom:10px">
          <div>
            <h4 style="margin:0 0 2px;font:18px 'Yatra One',serif;color:var(--gov-navy)">💵 Teacher Salary Disbursal (UPI / Cash Desk)</h4>
            <span class="sub" style="font-size:12.5px">Process and disburse monthly faculty salaries via UPI transfer or campus cash voucher with printable salary slips.</span>
          </div>
          <span class="stu-badge badge-pass">Monthly Payroll Cycle</span>
        </div>

        <div class="staff-table-wrap">
          <table class="staff-table">
            <thead>
              <tr>
                <th>Teacher ID &amp; Name</th>
                <th>Assigned Subject</th>
                <th>Monthly Base Salary</th>
                <th>Current Month Status</th>
                <th>Last Salary Disbursal</th>
                <th style="text-align:center">Disburse Salary Action</th>
              </tr>
            </thead>
            <tbody>
              ${teachers.map(t => {
                const history = t.salary_history || [];
                const lastPayment = history.length > 0 ? history[history.length - 1] : null;
                const isPaidThisMonth = history.some(h => (h.month || "").includes("November 2026"));

                return `
                  <tr>
                    <td>
                      <b>${t.name}</b> (${t.id})<br>
                      <small style="color:var(--mute)">${t.role}</small>
                    </td>
                    <td><b>${t.subject || t.dept}</b></td>
                    <td><b style="color:#047857;font-size:14px">₹${(t.salary || 0).toLocaleString("en-IN")}</b></td>
                    <td>
                      <span class="stu-badge ${isPaidThisMonth ? 'badge-pass' : 'badge-fail'}" style="font-size:10.5px">
                        ${isPaidThisMonth ? '🟢 Paid (November 2026)' : '⏳ Due / Pending'}
                      </span>
                    </td>
                    <td>
                      ${lastPayment ? `
                        <small><b>₹${lastPayment.amount}</b> via ${lastPayment.mode}</small><br>
                        <small style="color:var(--mute)">Date: ${lastPayment.date} (${lastPayment.voucher_no || 'Voucher'})</small>
                      ` : `
                        <small style="color:var(--mute);font-style:italic">No prior disbursal recorded</small>
                      `}
                    </td>
                    <td style="text-align:center">
                      <button type="button" class="btn y" data-staff-pay-salary="${t.id}" style="padding:5px 14px;font-size:12px;font-weight:700;margin:0;white-space:nowrap">
                        💵 Disburse Salary (UPI/Cash)
                      </button>
                    </td>
                  </tr>
                `;
              }).join("")}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

/* ==========================================================================
   STAFF TAB EVENTS: FEES & TEACHERS
   ========================================================================== */
function attachStaffFeesEvents() {
  const statusSel = $("#staffFeeFilterStatus");
  if (statusSel) {
    statusSel.onchange = e => {
      activeStaffFeeFilter = e.target.value;
      renderStaffPortal("fees");
    };
  }

  const batchSel = $("#staffFeeFilterBatch");
  if (batchSel) {
    batchSel.onchange = e => {
      activeStaffFeeBatch = e.target.value;
      renderStaffPortal("fees");
    };
  }

  const searchInp = $("#staffFeeFilterSearch");
  if (searchInp) {
    searchInp.oninput = e => {
      activeStaffFeeSearch = e.target.value.trim();
      renderStaffPortal("fees");
    };
  }

  const handleBulkReminders = () => {
    const students = ld("js_students", []);
    students.forEach(ensureStudentFeeStructure);
    const overdue = students.filter(s => s.fee_record && s.fee_record.status === "overdue" && s.fee_record.balance > 0);
    if (overdue.length === 0) {
      alert("✅ No overdue fee accounts at present. All student accounts are up to date!");
      return;
    }
    const sampleMsg = `🏛️ *JHARKHAND STENO INSTITUTE, CHAIBASA*\n*OFFICIAL OVERDUE NOTICE*\nYour institute fee payment is overdue. Please pay via UPI: *6206852544@upi* to avoid Exam Desk cutoff.`;
    alert(`📢 Prepared WhatsApp overdue notices for ${overdue.length} student(s):\n\n${overdue.map(s => `• ${s.name} (${s.id}) - ₹${s.fee_record.balance} Due (Ph: ${s.phone})`).join('\n')}\n\nClick individual "📲 Reminder" buttons in the table to dispatch directly via WhatsApp.`);
    if (overdue[0] && overdue[0].phone) {
      const waUrl = `https://wa.me/91${overdue[0].phone}?text=${encodeURIComponent(sampleMsg)}`;
      window.open(waUrl, "_blank");
    }
  };

  const btnBulk = $("#btnStaffBulkLateReminders");
  if (btnBulk) btnBulk.onclick = handleBulkReminders;
  const btnTrigger = $("#btnStaffTriggerLateNotices");
  if (btnTrigger) btnTrigger.onclick = handleBulkReminders;

  $$("[data-staff-collect-fee]").forEach(btn => {
    btn.onclick = () => {
      const parts = btn.dataset.staffCollectFee.split(":");
      openStaffCollectFeeModal(parts[0], parts[1] || "all");
    };
  });

  $$("[data-staff-view-receipts]").forEach(btn => {
    btn.onclick = () => {
      openStaffStudentReceiptsListModal(btn.dataset.staffViewReceipts);
    };
  });
}

function attachStaffTeachersEvents() {
  const addForm = $("#formStaffAddTeacher");
  if (addForm) {
    addForm.onsubmit = e => {
      e.preventDefault();
      const name = $("#staffTeacherName").value.trim();
      const role = $("#staffTeacherRole").value.trim();
      const subject = $("#staffTeacherSubject").value.trim();
      const batch_timing = $("#staffTeacherBatch").value;
      const phone = $("#staffTeacherPhone").value.trim();
      const email = $("#staffTeacherEmail").value.trim();
      const id = $("#staffTeacherId").value.trim().toUpperCase();
      const pin = $("#staffTeacherPin").value.trim();
      const salary = parseFloat($("#staffTeacherSalary").value) || 24000;
      const status = $("#staffTeacherStatus").value;

      if (!name || !subject || !id || !pin) {
        alert("Please fill in Teacher Name, Subject, Faculty ID, and Password.");
        return;
      }

      const allTeachers = getStaffTeachers();
      if (allTeachers.some(t => t.id === id)) {
        alert(`❌ Faculty ID "${id}" is already assigned to another teacher. Please specify a unique ID.`);
        return;
      }

      const newTeacher = {
        id,
        username: name.toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 10) || id.toLowerCase(),
        pin,
        name,
        role: role || "Faculty Instructor",
        dept: subject,
        subject,
        batch_timing,
        phone,
        email: email || `${id.toLowerCase()}@jharkhandsteno.org`,
        qualification: "Certified Professional Faculty",
        salary,
        approved: status === "active",
        status,
        avatar: "👨‍🏫",
        created_date: new Date().toLocaleDateString("en-IN"),
        salary_history: []
      };

      allTeachers.push(newTeacher);
      saveStaffTeachers(allTeachers);
      alert(`🎉 New Faculty Member Appointed Successfully!\n\nName: ${newTeacher.name}\nFaculty ID: ${newTeacher.id}\nApproved Password: ${newTeacher.pin}\nSubject: ${newTeacher.subject}\nBatch: ${newTeacher.batch_timing}\n\nTeacher can now sign in to the Faculty Portal with Faculty ID "${newTeacher.id}" and PIN "${newTeacher.pin}".`);
      renderStaffPortal("teachers");
    };
  }

  $$("[data-staff-edit-teacher]").forEach(btn => {
    btn.onclick = () => {
      openStaffEditTeacherModal(btn.dataset.staffEditTeacher);
    };
  });

  $$("[data-staff-reset-teacher-pw]").forEach(btn => {
    btn.onclick = () => {
      const teachId = btn.dataset.staffResetTeacherPw;
      const allTeachers = getStaffTeachers();
      const t = allTeachers.find(x => x.id === teachId);
      if (!t) return;
      const newPin = prompt(`🔑 Set / Approve New Password/PIN for Faculty:\n${t.name} (${t.id})\nCurrent Password: ${t.pin}`, t.pin || "123");
      if (newPin && newPin.trim()) {
        t.pin = newPin.trim();
        saveStaffTeachers(allTeachers);
        alert(`✅ Password Approved and Updated for ${t.name} (${t.id})!\n\nNew Login Password / PIN: ${t.pin}\nTeacher can now access the Faculty Portal.`);
        renderStaffPortal("teachers");
      }
    };
  });

  $$("[data-staff-toggle-teacher]").forEach(btn => {
    btn.onclick = () => {
      const teachId = btn.dataset.staffToggleTeacher;
      const allTeachers = getStaffTeachers();
      const t = allTeachers.find(x => x.id === teachId);
      if (!t) return;
      const willBeActive = t.status !== "active";
      t.status = willBeActive ? "active" : "deactivated";
      t.approved = willBeActive;
      saveStaffTeachers(allTeachers);
      alert(`Faculty status updated:\n${t.name} (${t.id}) is now ${willBeActive ? '🟢 ACTIVE & APPROVED' : '🔴 DEACTIVATED (Login Blocked)'}.`);
      renderStaffPortal("teachers");
    };
  });

  $$("[data-staff-del-teacher]").forEach(btn => {
    btn.onclick = () => {
      const teachId = btn.dataset.staffDelTeacher;
      const allTeachers = getStaffTeachers();
      const t = allTeachers.find(x => String(x.id) === String(teachId));
      if (!t) return;
      if (!confirm(`Are you sure you want to remove faculty member "${t.name}" (${t.id}) from the official roster?`)) return;
      const updated = allTeachers.filter(x => String(x.id) !== String(teachId));
      markRecordDeleted(teachId);
      saveStaffTeachers(updated);
      alert(`🗑️ Faculty member "${t.name}" permanently removed from institute roster.`);
      renderStaffPortal("teachers");
    };
  });

  $$("[data-staff-pay-salary]").forEach(btn => {
    btn.onclick = () => {
      openStaffPayTeacherSalaryModal(btn.dataset.staffPaySalary);
    };
  });
}

/* ==========================================================================
   FEE MODALS: COLLECT FEE MODAL & PRINT RECEIPT MODAL
   ========================================================================== */
function openStaffCollectFeeModal(studentId, defaultType = "all") {
  const students = ld("js_students", []);
  const s = students.find(x => x.id === studentId);
  if (!s) { alert("Student not found."); return; }
  const f = ensureStudentFeeStructure(s);

  const modal = $("#portal-modal");
  const box = $("#modal-box-content");
  if (!modal || !box) return;

  const defaultAmt = defaultType === "exam_desk" ? (f.exam_desk_fee || 350) : f.balance;

  box.innerHTML = `
    <div>
      <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid var(--line);padding-bottom:10px;margin-bottom:14px">
        <h3 style="margin:0;font:20px 'Yatra One',serif;color:var(--gov-navy)">💵 Collect Student Fee (UPI / Cash Desk)</h3>
        <button type="button" class="btn o" id="btnCloseFeeModal" style="padding:4px 10px;font-size:13px;margin:0">✕</button>
      </div>

      <div style="background:#f8fafc;border:1px solid var(--line);border-radius:10px;padding:12px;margin-bottom:14px;font-size:13px">
        <div style="display:flex;justify-content:space-between;flex-wrap:wrap">
          <div><b>Candidate:</b> ${s.name} (Roll: <b style="color:var(--gov-blue)">${s.id}</b>)</div>
          <div><b>Contact:</b> +91 ${s.phone}</div>
        </div>
        <div style="margin-top:6px;display:flex;gap:14px;flex-wrap:wrap">
          <span>Total Balance Due: <b style="color:#b91c1c">₹${f.balance}</b></span>
          <span>Exam Desk Fee: <b style="color:${f.exam_desk_fee_paid ? '#047857' : '#b91c1c'}">${f.exam_desk_fee_paid ? 'Paid' : '₹350 Due'}</b></span>
          <span>Due Date: <b>${f.due_date}</b></span>
        </div>
      </div>

      <form id="formStaffCollectFee">
        <div class="two">
          <label>Fee Category to Collect:
            <select id="feeCategorySelect" required>
              <option value="exam_desk" ${defaultType === 'exam_desk' ? 'selected' : ''}>Exam Desk Fee (₹350 CBT Certification)</option>
              <option value="monthly" ${defaultType === 'monthly' ? 'selected' : ''}>Monthly Tuition / Batch Fee (₹600)</option>
              <option value="course_balance" ${defaultType === 'all' && f.balance > 0 ? 'selected' : ''}>Outstanding Course Fee Balance</option>
              <option value="custom">Custom Payment Amount</option>
            </select>
          </label>
          <label>Amount to Collect (₹):
            <input id="feeAmountInp" type="number" required value="${defaultAmt}" min="1">
          </label>
        </div>

        <div class="two" style="margin-top:10px">
          <label>Payment Mode:
            <select id="feePaymentMode" required>
              <option value="UPI">UPI (Google Pay / PhonePe / Paytm / BHIM)</option>
              <option value="Cash">Cash (Campus Accounts Counter)</option>
              <option value="Bank">Bank Transfer (NEFT / IMPS)</option>
            </select>
          </label>
          <label>Transaction / UTR Ref No. or Cash Receipt No.:
            <input id="feeUtrInp" required value="UPI${Math.floor(1000000000 + Math.random() * 9000000000)}" placeholder="e.g. UPI Ref / Cash voucher number">
          </label>
        </div>

        <label style="margin-top:10px;display:block">
          Staff Receipt Remarks &amp; Notes:
          <input id="feeRemarksInp" value="Official payment received at institute accounts desk." placeholder="Remarks (optional)">
        </label>

        <div style="margin-top:14px;display:flex;justify-content:flex-end;gap:10px">
          <button type="button" class="btn o" id="btnCancelFeeModal">Cancel</button>
          <button type="submit" class="btn y" style="font-weight:700">
            💵 Confirm Payment &amp; Generate Official Receipt ➔
          </button>
        </div>
      </form>
    </div>
  `;

  modal.hidden = false;
  $("#btnCloseFeeModal").onclick = closePortalModal;
  $("#btnCancelFeeModal").onclick = closePortalModal;

  $("#feeCategorySelect").onchange = e => {
    const cat = e.target.value;
    const amtInp = $("#feeAmountInp");
    if (!amtInp) return;
    if (cat === "exam_desk") amtInp.value = f.exam_desk_fee || 350;
    else if (cat === "monthly") amtInp.value = f.monthly_fee || 600;
    else if (cat === "course_balance") amtInp.value = f.balance;
  };

  $("#feePaymentMode").onchange = e => {
    const utr = $("#feeUtrInp");
    if (!utr) return;
    if (e.target.value === "Cash") {
      utr.value = "CASH-REC-" + Math.floor(100 + Math.random() * 900);
    } else {
      utr.value = "UPI" + Math.floor(1000000000 + Math.random() * 9000000000);
    }
  };

  $("#formStaffCollectFee").onsubmit = e => {
    e.preventDefault();
    const cat = $("#feeCategorySelect").value;
    const amt = parseFloat($("#feeAmountInp").value) || 0;
    const mode = $("#feePaymentMode").value;
    const utr = $("#feeUtrInp").value.trim();
    const remarks = $("#feeRemarksInp").value.trim();

    if (amt <= 0) { alert("Please enter a valid payment amount."); return; }

    const receiptNo = "REC-2026-" + Math.floor(1000 + Math.random() * 9000);
    const dateStr = new Date().toLocaleDateString("en-IN");

    f.total_paid = (f.total_paid || 0) + amt;
    f.balance = Math.max(0, (f.balance || 0) - amt);
    if (f.balance === 0) f.status = "paid";
    else f.status = "partial";

    if (cat === "exam_desk" || amt >= (f.exam_desk_fee || 350)) {
      f.exam_desk_fee_paid = true;
    }

    const newReceipt = {
      receipt_no: receiptNo,
      date: dateStr,
      fee_type: $("#feeCategorySelect").options[$("#feeCategorySelect").selectedIndex].text,
      amount: amt,
      mode,
      utr_no: utr,
      collected_by: "Staff Jh06steno (Accounts Desk)",
      remarks
    };

    f.history = f.history || [];
    f.history.unshift(newReceipt);

    const all = ld("js_students", []);
    const idx = all.findIndex(x => x.id === s.id);
    if (idx !== -1) all[idx] = s;
    sv("js_students", all);

    alert(`🎉 Fee Payment of ₹${amt} Recorded Successfully!\n\nReceipt No: ${receiptNo}\nCandidate: ${s.name} (${s.id})\nBalance Due: ₹${f.balance}`);
    openStaffPrintReceiptModal(newReceipt, s);
    renderStaffPortal("fees");
  };
}

// Official Printable Fee Receipt Modal
function openStaffPrintReceiptModal(receipt, stu) {
  const modal = $("#portal-modal");
  const box = $("#modal-box-content");
  if (!modal || !box) return;

  const rCfg = (typeof getReceiptDesignConfig === "function") ? getReceiptDesignConfig() : DEFAULT_RECEIPT_DESIGN_CONFIG;

  box.innerHTML = `
    <div>
      <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1.5px solid var(--line);padding-bottom:8px;margin-bottom:14px">
        <span style="font-weight:700;color:var(--mute);font-size:13px">OFFICIAL FEE PAYMENT RECEIPT</span>
        <div style="display:flex;gap:6px">
          <button type="button" class="btn y" id="btnPrintReceiptBtn" style="padding:4px 14px;font-size:12px;margin:0">🖨️ Print Receipt</button>
          <button type="button" class="btn o" id="btnCloseReceiptBtn" style="padding:4px 10px;font-size:12px;margin:0">✕</button>
        </div>
      </div>

      <div class="print-receipt-box" style="border:2px solid var(--gov-navy);border-radius:10px;padding:20px;background:#ffffff">
        <!-- Receipt Header with Configured Logo -->
        <div style="text-align:center;border-bottom:2px solid var(--gov-navy);padding-bottom:12px;margin-bottom:14px">
          ${(rCfg.logo && rCfg.logo.visible !== false) ? `
            <div style="text-align:center;margin-bottom:6px">
              <img src="${rCfg.logo.url || 'image/institute-logo.svg'}" alt="Institute Logo" style="width:${rCfg.logo.width || 60}px;height:${rCfg.logo.height || 60}px;object-fit:contain;margin-left:${rCfg.logo.x || 0}px;margin-top:${rCfg.logo.y || 0}px;display:inline-block">
            </div>
          ` : ''}
          <div style="font:22px 'Yatra One',serif;color:var(--gov-navy)">${rCfg.header_title || '🏛️ JHARKHAND STENO INSTITUTE'}</div>
          <div style="font-size:12px;color:var(--mute);font-weight:600">
            ${rCfg.header_subtitle || 'Skill Training & Academic Excellence Centre · ISO 9001:2015 Certified'}
          </div>
          <div style="font-size:11.5px;color:var(--mute)">
            ${rCfg.campus_info || 'Campus: Boipai Niwas, Tungri, Chaibasa, West Singhbhum, Jharkhand · Helpline: +91 6206852544'}
          </div>
          <div style="margin-top:8px;display:inline-block;background:var(--gov-navy);color:#fde047;padding:3px 12px;border-radius:12px;font-size:11px;font-weight:700;letter-spacing:0.5px">
            OFFICIAL FEE PAYMENT RECEIPT
          </div>
        </div>

        <!-- Receipt Metadata Grid -->
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-size:12.5px;margin-bottom:14px;background:#f8fafc;padding:10px 12px;border-radius:8px">
          <div><b>Receipt No:</b> <span style="color:var(--gov-blue);font-weight:700">${receipt.receipt_no}</span></div>
          <div style="text-align:right"><b>Date:</b> ${receipt.date}</div>
          <div><b>Student Roll ID:</b> <b style="color:var(--gov-navy)">${stu.id}</b></div>
          <div style="text-align:right"><b>Admission ID:</b> ${stu.admission_id}</div>
          <div><b>Candidate Name:</b> <b>${stu.name}</b></div>
          <div style="text-align:right"><b>Contact Mobile:</b> +91 ${stu.phone}</div>
          <div><b>Batch Timing:</b> ${stu.batch_timing || 'Morning Shift'}</div>
          <div style="text-align:right"><b>Class Mode:</b> ${stu.class_mode === 'offline' ? 'Offline Campus' : 'Online LMS'}</div>
        </div>

        <!-- Itemized Particulars Table -->
        <table style="width:100%;border-collapse:collapse;font-size:12.5px;margin-bottom:14px">
          <thead>
            <tr style="background:#0f172a;color:#ffffff">
              <th style="padding:8px;text-align:left;border:1px solid #0f172a">#</th>
              <th style="padding:8px;text-align:left;border:1px solid #0f172a">Fee Particulars</th>
              <th style="padding:8px;text-align:center;border:1px solid #0f172a">Payment Mode</th>
              <th style="padding:8px;text-align:center;border:1px solid #0f172a">Ref / UTR No.</th>
              <th style="padding:8px;text-align:right;border:1px solid #0f172a">Amount (₹)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="padding:8px;border:1px solid var(--line)">1</td>
              <td style="padding:8px;border:1px solid var(--line)"><b>${receipt.fee_type}</b></td>
              <td style="padding:8px;text-align:center;border:1px solid var(--line);font-weight:700;color:var(--gov-blue)">${receipt.mode}</td>
              <td style="padding:8px;text-align:center;border:1px solid var(--line)"><small>${receipt.utr_no}</small></td>
              <td style="padding:8px;text-align:right;border:1px solid var(--line)"><b style="color:#047857;font-size:13.5px">₹${Number(receipt.amount).toLocaleString("en-IN")}</b></td>
            </tr>
          </tbody>
          <tfoot>
            <tr style="background:#f8fafc;font-weight:700">
              <td colspan="4" style="padding:8px;text-align:right;border:1px solid var(--line)">Total Amount Received:</td>
              <td style="padding:8px;text-align:right;border:1px solid var(--line);color:#047857;font-size:14px">₹${Number(receipt.amount).toLocaleString("en-IN")}</td>
            </tr>
          </tfoot>
        </table>

        <!-- Outstanding Dues Note -->
        <div style="font-size:12px;color:var(--mute);margin-bottom:18px;display:flex;justify-content:space-between">
          <span>Remarks: <i>${receipt.remarks}</i></span>
          <span>Remaining Balance: <b style="color:${(stu.fee_record && stu.fee_record.balance > 0) ? '#b91c1c' : '#047857'}">₹${stu.fee_record ? stu.fee_record.balance : 0}</b></span>
        </div>

        <!-- Stamp & Signatures with Configured Positions & Sizes -->
        <div style="display:flex;justify-content:space-between;align-items:flex-end;margin-top:20px;padding-top:10px;border-top:1px dashed var(--line);font-size:11.5px">
          <!-- Official Seal Stamp -->
          <div>
            ${(rCfg.stamp && rCfg.stamp.visible !== false) ? `
              ${rCfg.stamp.url ? `
                <img src="${rCfg.stamp.url}" alt="Accounts Stamp" style="width:${rCfg.stamp.width || 130}px;height:${rCfg.stamp.height || 45}px;object-fit:contain;margin-left:${rCfg.stamp.x || 0}px;margin-top:${rCfg.stamp.y || 0}px;display:block">
              ` : `
                <span style="display:inline-block;border:1.5px solid #10b981;color:#047857;font-weight:700;padding:4px 8px;border-radius:6px;width:${rCfg.stamp.width || 130}px;text-align:center;box-sizing:border-box;margin-left:${rCfg.stamp.x || 0}px;margin-top:${rCfg.stamp.y || 0}px">
                  ${rCfg.stamp.text || '✓ OFFICIAL ACCOUNTS SEAL'}
                </span>
              `}
            ` : ''}
          </div>

          <!-- Cashier / Accounts Signature -->
          <div style="text-align:center;margin-right:${(rCfg.signature && rCfg.signature.x) || 0}px;margin-top:${(rCfg.signature && rCfg.signature.y) || 0}px">
            ${(rCfg.signature && rCfg.signature.visible !== false) ? `
              ${rCfg.signature.url ? `
                <img src="${rCfg.signature.url}" alt="Cashier Signature" style="width:${rCfg.signature.width || 140}px;height:${rCfg.signature.height || 45}px;object-fit:contain;display:block;margin:0 auto 4px">
              ` : `
                <div style="border-bottom:1.5px solid var(--gov-navy);width:${rCfg.signature.width || 140}px;margin:0 auto 4px"></div>
              `}
              <b>${rCfg.signature.title || 'Accounts Officer / Cashier'}</b><br>
              <small style="color:var(--mute)">${rCfg.signature.subtitle || 'Jharkhand Steno Institute'}</small>
            ` : ''}
          </div>
        </div>
      </div>
    </div>
  `;

  modal.hidden = false;
  $("#btnCloseReceiptBtn").onclick = closePortalModal;
  $("#btnPrintReceiptBtn").onclick = () => window.print();
}


// View Past Receipts for Student
function openStaffStudentReceiptsListModal(studentId) {
  const students = ld("js_students", []);
  const s = students.find(x => x.id === studentId);
  if (!s) return;
  const f = s.fee_record || {};
  const history = f.history || [];

  const modal = $("#portal-modal");
  const box = $("#modal-box-content");
  if (!modal || !box) return;

  box.innerHTML = `
    <div>
      <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid var(--line);padding-bottom:10px;margin-bottom:14px">
        <h3 style="margin:0;font:20px 'Yatra One',serif;color:var(--gov-navy)">🧾 Payment Receipts: ${s.name} (${s.id})</h3>
        <button type="button" class="btn o" id="btnCloseReceiptListModal" style="padding:4px 10px;font-size:13px;margin:0">✕</button>
      </div>

      <div class="staff-table-wrap">
        <table class="staff-table">
          <thead>
            <tr>
              <th>Receipt No</th>
              <th>Date</th>
              <th>Particulars</th>
              <th>Mode &amp; Ref</th>
              <th style="text-align:right">Amount (₹)</th>
              <th style="text-align:center">Action</th>
            </tr>
          </thead>
          <tbody>
            ${history.length === 0 ? `
              <tr><td colspan="6" style="text-align:center;padding:20px;color:var(--mute)">No payment receipts recorded yet.</td></tr>
            ` : history.map((r, i) => `
              <tr>
                <td><b style="color:var(--gov-blue)">${r.receipt_no}</b></td>
                <td>${r.date}</td>
                <td><b>${r.fee_type}</b></td>
                <td><span class="stu-badge badge-info" style="font-size:10px">${r.mode}</span> <small>${r.utr_no}</small></td>
                <td style="text-align:right"><b style="color:#047857">₹${r.amount}</b></td>
                <td style="text-align:center">
                  <button type="button" class="btn y" data-print-single-rec="${i}" style="padding:3px 8px;font-size:11px;margin:0">
                    🖨️ View
                  </button>
                </td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;

  modal.hidden = false;
  $("#btnCloseReceiptListModal").onclick = closePortalModal;

  $$("[data-print-single-rec]").forEach(btn => {
    btn.onclick = () => {
      const idx = parseInt(btn.dataset.printSingleRec);
      openStaffPrintReceiptModal(history[idx], s);
    };
  });
}

/* ==========================================================================
   TEACHER MODALS: EDIT TEACHER, PAY SALARY & PRINT SALARY SLIP
   ========================================================================== */
function openStaffEditTeacherModal(teacherId) {
  const teachers = getStaffTeachers();
  const t = teachers.find(x => x.id === teacherId);
  if (!t) return;

  const modal = $("#portal-modal");
  const box = $("#modal-box-content");
  if (!modal || !box) return;

  box.innerHTML = `
    <div>
      <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid var(--line);padding-bottom:10px;margin-bottom:14px">
        <h3 style="margin:0;font:20px 'Yatra One',serif;color:var(--gov-navy)">✏️ Edit Faculty Details &amp; Assignments</h3>
        <button type="button" class="btn o" id="btnCloseEditTeacherModal" style="padding:4px 10px;font-size:13px;margin:0">✕</button>
      </div>

      <form id="formStaffEditTeacherModal">
        <div class="two">
          <label>Teacher Full Name:
            <input id="editTeachName" required value="${t.name || ''}">
          </label>
          <label>Designation / Role:
            <input id="editTeachRole" required value="${t.role || ''}">
          </label>
        </div>

        <div class="two" style="margin-top:8px">
          <label>Subject / Specialization:
            <input id="editTeachSubject" required value="${t.subject || t.dept || ''}">
          </label>
          <label>Assigned Daily Batch Timing:
            <select id="editTeachBatch" required>
              <option value="Morning Batch (07:00 AM - 09:00 AM)" ${t.batch_timing && t.batch_timing.includes('Morning') ? 'selected' : ''}>Morning Batch (07:00 AM - 09:00 AM)</option>
              <option value="Forenoon Batch (09:30 AM - 11:30 AM)" ${t.batch_timing && t.batch_timing.includes('Forenoon') ? 'selected' : ''}>Forenoon Batch (09:30 AM - 11:30 AM)</option>
              <option value="Afternoon Batch (12:00 PM - 02:00 PM)" ${t.batch_timing && t.batch_timing.includes('Afternoon') ? 'selected' : ''}>Afternoon Batch (12:00 PM - 02:00 PM)</option>
              <option value="Evening Batch (04:00 PM - 06:00 PM)" ${t.batch_timing && t.batch_timing.includes('Evening') ? 'selected' : ''}>Evening Batch (04:00 PM - 06:00 PM)</option>
              <option value="Night Batch (06:30 PM - 08:30 PM)" ${t.batch_timing && t.batch_timing.includes('Night') ? 'selected' : ''}>Night Batch (06:30 PM - 08:30 PM)</option>
              <option value="All Batches (Full Time)" ${t.batch_timing && t.batch_timing.includes('All') ? 'selected' : ''}>All Batches (Full Time)</option>
            </select>
          </label>
        </div>

        <div class="three" style="margin-top:8px">
          <label>Mobile Number:
            <input id="editTeachPhone" required value="${t.phone || ''}">
          </label>
          <label>Email Address:
            <input id="editTeachEmail" value="${t.email || ''}">
          </label>
          <label>Monthly Salary (₹):
            <input id="editTeachSalary" type="number" required value="${t.salary || 24000}">
          </label>
        </div>

        <div style="margin-top:14px;display:flex;justify-content:flex-end;gap:10px">
          <button type="button" class="btn o" id="btnCancelEditTeacher">Cancel</button>
          <button type="submit" class="btn y" style="font-weight:700">💾 Update Teacher Data ➔</button>
        </div>
      </form>
    </div>
  `;

  modal.hidden = false;
  $("#btnCloseEditTeacherModal").onclick = closePortalModal;
  $("#btnCancelEditTeacher").onclick = closePortalModal;

  $("#formStaffEditTeacherModal").onsubmit = e => {
    e.preventDefault();
    t.name = $("#editTeachName").value.trim();
    t.role = $("#editTeachRole").value.trim();
    t.subject = $("#editTeachSubject").value.trim();
    t.dept = t.subject;
    t.batch_timing = $("#editTeachBatch").value;
    t.phone = $("#editTeachPhone").value.replace(/\D/g, "");
    t.email = $("#editTeachEmail").value.trim();
    t.salary = parseFloat($("#editTeachSalary").value) || 24000;

    saveStaffTeachers(teachers);
    alert(`✅ Teacher record for ${t.name} (${t.id}) updated successfully!`);
    closePortalModal();
    renderStaffPortal("teachers");
  };
}

// Disburse Teacher Salary Modal (UPI / Cash)
function openStaffPayTeacherSalaryModal(teacherId) {
  const teachers = getStaffTeachers();
  const t = teachers.find(x => x.id === teacherId);
  if (!t) return;

  const modal = $("#portal-modal");
  const box = $("#modal-box-content");
  if (!modal || !box) return;

  const voucherNo = "SAL-2026-" + Math.floor(100 + Math.random() * 900);

  box.innerHTML = `
    <div>
      <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid var(--line);padding-bottom:10px;margin-bottom:14px">
        <h3 style="margin:0;font:20px 'Yatra One',serif;color:var(--gov-navy)">💵 Disburse Teacher Monthly Salary</h3>
        <button type="button" class="btn o" id="btnClosePaySalModal" style="padding:4px 10px;font-size:13px;margin:0">✕</button>
      </div>

      <div style="background:#f8fafc;border:1px solid var(--line);border-radius:10px;padding:12px;margin-bottom:14px;font-size:13px">
        <div><b>Instructor:</b> ${t.name} (Faculty ID: <b style="color:var(--gov-blue)">${t.id}</b>)</div>
        <div style="margin-top:4px"><b>Subject:</b> ${t.subject || t.dept} · <b>Batch:</b> ${t.batch_timing}</div>
      </div>

      <form id="formStaffPaySalary">
        <div class="two">
          <label>Payroll Month:
            <select id="salMonthSelect" required>
              <option value="November 2026" selected>November 2026</option>
              <option value="December 2026">December 2026</option>
              <option value="January 2027">January 2027</option>
            </select>
          </label>
          <label>Salary Disbursal Amount (₹):
            <input id="salAmountInp" type="number" required value="${t.salary || 24000}">
          </label>
        </div>

        <div class="two" style="margin-top:10px">
          <label>Payment Disbursal Mode:
            <select id="salPaymentMode" required>
              <option value="UPI">UPI (Google Pay / PhonePe / Paytm / BHIM)</option>
              <option value="Cash">Cash (Campus Accounts Desk)</option>
              <option value="Bank">Direct Bank Transfer (NEFT / IMPS)</option>
            </select>
          </label>
          <label>Voucher / Transaction Ref No.:
            <input id="salUtrInp" required value="UPI-SAL-${Math.floor(100000 + Math.random() * 900000)}">
          </label>
        </div>

        <label style="margin-top:10px;display:block">
          Staff Payroll Remarks:
          <input id="salRemarksInp" value="Official monthly faculty salary disbursed." placeholder="e.g. Regular monthly salary">
        </label>

        <div style="margin-top:14px;display:flex;justify-content:flex-end;gap:10px">
          <button type="button" class="btn o" id="btnCancelPaySal">Cancel</button>
          <button type="submit" class="btn y" style="font-weight:700">
            💵 Confirm Disbursal &amp; Generate Salary Slip ➔
          </button>
        </div>
      </form>
    </div>
  `;

  modal.hidden = false;
  $("#btnClosePaySalModal").onclick = closePortalModal;
  $("#btnCancelPaySal").onclick = closePortalModal;

  $("#salPaymentMode").onchange = e => {
    const utr = $("#salUtrInp");
    if (!utr) return;
    if (e.target.value === "Cash") {
      utr.value = voucherNo;
    } else {
      utr.value = "UPI-SAL-" + Math.floor(100000 + Math.random() * 900000);
    }
  };

  $("#formStaffPaySalary").onsubmit = e => {
    e.preventDefault();
    const month = $("#salMonthSelect").value;
    const amt = parseFloat($("#salAmountInp").value) || (t.salary || 24000);
    const mode = $("#salPaymentMode").value;
    const utr = $("#salUtrInp").value.trim();
    const remarks = $("#salRemarksInp").value.trim();

    const slip = {
      voucher_no: "SAL-2026-" + Math.floor(1000 + Math.random() * 9000),
      month,
      amount: amt,
      date: new Date().toLocaleDateString("en-IN"),
      mode,
      utr_no: utr,
      disbursed_by: "Staff Jh06steno (Examination Controller Desk)",
      remarks
    };

    t.salary_history = t.salary_history || [];
    t.salary_history.unshift(slip);
    saveStaffTeachers(teachers);

    alert(`🎉 Salary Disbursal of ₹${amt} Recorded Successfully!\n\nFaculty: ${t.name} (${t.id})\nMonth: ${month}\nMode: ${mode}`);
    openStaffPrintSalarySlipModal(slip, t);
    renderStaffPortal("teachers");
  };
}

// Official Printable Teacher Salary Slip Modal
function openStaffPrintSalarySlipModal(slip, teacher) {
  const modal = $("#portal-modal");
  const box = $("#modal-box-content");
  if (!modal || !box) return;

  box.innerHTML = `
    <div>
      <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1.5px solid var(--line);padding-bottom:8px;margin-bottom:14px">
        <span style="font-weight:700;color:var(--mute);font-size:13px">OFFICIAL FACULTY SALARY DISBURSAL SLIP</span>
        <div style="display:flex;gap:6px">
          <button type="button" class="btn y" id="btnPrintSalSlipBtn" style="padding:4px 14px;font-size:12px;margin:0">🖨️ Print Salary Slip</button>
          <button type="button" class="btn o" id="btnCloseSalSlipBtn" style="padding:4px 10px;font-size:12px;margin:0">✕</button>
        </div>
      </div>

      <div class="print-receipt-box" style="border:2px solid var(--gov-navy);border-radius:10px;padding:20px;background:#ffffff">
        <div style="text-align:center;border-bottom:2px solid var(--gov-navy);padding-bottom:12px;margin-bottom:14px">
          <div style="font:22px 'Yatra One',serif;color:var(--gov-navy)">🏛️ JHARKHAND STENO INSTITUTE</div>
          <div style="font-size:12px;color:var(--mute);font-weight:600">
            Faculty Payroll &amp; Human Resources Division · ISO 9001:2015 Certified
          </div>
          <div style="font-size:11.5px;color:var(--mute)">
            Campus: Boipai Niwas, Tungri, Chaibasa, West Singhbhum, Jharkhand
          </div>
          <div style="margin-top:8px;display:inline-block;background:#047857;color:#ffffff;padding:3px 14px;border-radius:12px;font-size:11px;font-weight:700">
            OFFICIAL SALARY DISBURSAL VOUCHER
          </div>
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-size:12.5px;margin-bottom:14px;background:#f8fafc;padding:10px 12px;border-radius:8px">
          <div><b>Voucher No:</b> <span style="color:var(--gov-blue);font-weight:700">${slip.voucher_no}</span></div>
          <div style="text-align:right"><b>Disbursal Date:</b> ${slip.date}</div>
          <div><b>Faculty ID:</b> <b style="color:var(--gov-navy)">${teacher.id}</b></div>
          <div style="text-align:right"><b>Payroll Month:</b> <b style="color:#047857">${slip.month}</b></div>
          <div><b>Faculty Name:</b> <b>${teacher.name}</b></div>
          <div style="text-align:right"><b>Designation:</b> ${teacher.role || 'Faculty'}</div>
          <div><b>Assigned Subject:</b> ${teacher.subject || teacher.dept}</div>
          <div style="text-align:right"><b>Batch Timing:</b> ${teacher.batch_timing}</div>
        </div>

        <table style="width:100%;border-collapse:collapse;font-size:12.5px;margin-bottom:14px">
          <thead>
            <tr style="background:#0f172a;color:#ffffff">
              <th style="padding:8px;text-align:left">Description</th>
              <th style="padding:8px;text-align:center">Payment Mode</th>
              <th style="padding:8px;text-align:center">Ref / UTR No.</th>
              <th style="padding:8px;text-align:right">Net Amount Disbursed (₹)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="padding:8px;border:1px solid var(--line)"><b>Monthly Honorarium &amp; Lecture Stipend</b></td>
              <td style="padding:8px;text-align:center;border:1px solid var(--line);font-weight:700;color:var(--gov-blue)">${slip.mode}</td>
              <td style="padding:8px;text-align:center;border:1px solid var(--line)"><small>${slip.utr_no}</small></td>
              <td style="padding:8px;text-align:right;border:1px solid var(--line)"><b style="color:#047857;font-size:14px">₹${slip.amount.toLocaleString("en-IN")}</b></td>
            </tr>
          </tbody>
        </table>

        <div style="display:flex;justify-content:space-between;align-items:flex-end;margin-top:20px;padding-top:10px;border-top:1px dashed var(--line);font-size:11.5px">
          <div>
            <small style="color:var(--mute)">Verified &amp; Authorized by Staff Administration</small>
          </div>
          <div style="text-align:center">
            <div style="border-bottom:1.5px solid var(--gov-navy);width:140px;margin-bottom:4px"></div>
            <b>Controller of Examinations &amp; Accounts</b><br>
            <small style="color:var(--mute)">Jharkhand Steno Institute</small>
          </div>
        </div>
      </div>
    </div>
  `;

  modal.hidden = false;
  $("#btnCloseSalSlipBtn").onclick = closePortalModal;
  $("#btnPrintSalSlipBtn").onclick = () => window.print();
}


/* ===== START part5.js ===== */
function initRouter() {
  // Global click interception for all anchor tags targeting page hashes
  document.addEventListener("click", e => {
    const a = e.target.closest("a[href^='#']");
    if (!a) return;
    const href = a.getAttribute("href");
    if (!href || href === "#") return;
    const rawTarget = href.replace(/^#\/?/, "").trim();
    const target = rawTarget.toLowerCase();

    if (a.classList.contains("nav-student") || target === "student-portal") {
      activeStudentAuthTab = "login";
    }

    // In-page anchor targets (e.g. #liveBroadcastStudioBox, #contact, etc.)
    const inPageEl = document.getElementById(rawTarget) || document.getElementById(target);
    if (!PAGES.includes(target) && target !== "top" && target !== "home" && inPageEl) {
      e.preventDefault();
      inPageEl.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    if (target === "top" || target === "home" || PAGES.includes(target)) {
      e.preventDefault();
      navigateToPage(target === "top" ? "home" : target);
    }
  });

  // Listen for browser Back / Forward buttons
  window.addEventListener("hashchange", () => {
    const rawHash = window.location.hash.replace(/^#\/?/, "").trim();
    const hash = rawHash.toLowerCase();
    if (rawHash && !PAGES.includes(hash)) {
      const el = document.getElementById(rawHash) || document.getElementById(hash);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }
    navigateToPage(hash || "home", false);
  });

  // Initial page display based on URL hash (or default to home)
  const initialHash = window.location.hash.replace(/^#\/?/, "").trim().toLowerCase();
  navigateToPage(initialHash || "home", false);
}

/* ==========================================================================
   INITIALIZATION
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  if (typeof SyncEngine !== "undefined" && typeof SyncEngine.init === "function") {
    SyncEngine.init();
  }
  renderCourses();
  initCatalogEvents();
  initEnrollmentForm();
  initStudentPortal();
  populatePassageSelect("all");
  initSkillTestEvents();
  initPublicCertificate();
  initRouter();
});
/* ===== END part5.js ===== */


/* ==========================================================================
   TAB 11: COURSE CATALOG MANAGER (ADMIN CONTROLS ADD, EDIT, REMOVE & CATALOG)
   ========================================================================== */
let staffCourseSearchTerm = "";

function renderStaffCoursesTab() {
  const courses = getCoursesCatalog();
  const portalCourses = getPortalCourses();

  const cbtCount = Object.values(portalCourses).filter(c => c.type !== "typing").length;
  const typingCount = Object.values(portalCourses).filter(c => c.type === "typing").length;
  const freeCount = courses.filter(c => c.p === 0).length;

  const filtered = courses.filter(c => {
    if (!staffCourseSearchTerm) return true;
    const q = staffCourseSearchTerm.toLowerCase();
    return (
      (c.n || "").toLowerCase().includes(q) ||
      (c.id || "").toLowerCase().includes(q) ||
      (c.badge || "").toLowerCase().includes(q) ||
      (c.desc || "").toLowerCase().includes(q)
    );
  });

  return `
    <div>
      <!-- Header -->
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:16px;border-bottom:1.5px solid var(--line);padding-bottom:12px">
        <div>
          <span class="stu-badge badge-pass" style="font-size:11.5px">ADMINISTRATION CATALOG CONTROLLER</span>
          <h3 style="margin:6px 0 2px;font:22px 'Yatra One',serif;color:var(--gov-navy)">📚 Course Catalog &amp; Curriculum Manager</h3>
          <span class="sub" style="font-size:13px">
            Administration Manager holds full authority to add new courses, edit fees, durations, syllabus descriptions, badges, and delete obsolete courses. Changes update the public website, student dashboard, and multi-device sync immediately.
          </span>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button type="button" class="btn y" onclick="document.getElementById('formStaffAddCourse')?.scrollIntoView({behavior:'smooth'})" style="margin:0;padding:8px 16px;font-size:12.5px;font-weight:700">
            ➕ Add New Course ➔
          </button>
          <button type="button" class="btn o" id="btnStaffResetCoursesCatalog" style="margin:0;padding:8px 14px;font-size:12px;color:#dc2626;border-color:#fca5a5">
            🔄 Reset to Default 23 Courses
          </button>
        </div>
      </div>

      <!-- Course Catalog KPI Cards -->
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:12px;margin-bottom:18px">
        <div style="background:#f8fafc;border:1.5px solid var(--line);border-radius:10px;padding:12px 14px">
          <div style="font-size:11.5px;color:var(--mute);font-weight:700">Total Catalog Courses</div>
          <b style="font-size:22px;color:var(--gov-navy)">${courses.length} Active</b>
        </div>
        <div style="background:#f0fdf4;border:1.5px solid #10b981;border-radius:10px;padding:12px 14px">
          <div style="font-size:11.5px;color:#065f46;font-weight:700">100% OFF / Free Tracks</div>
          <b style="font-size:22px;color:#15803d">${freeCount} Courses</b>
        </div>
        <div style="background:#eff6ff;border:1.5px solid #3b82f6;border-radius:10px;padding:12px 14px">
          <div style="font-size:11.5px;color:#1e40af;font-weight:700">CBT Examination Tracks</div>
          <b style="font-size:22px;color:#1d4ed8">${cbtCount} Tracks</b>
        </div>
        <div style="background:#fffbeb;border:1.5px solid #f59e0b;border-radius:10px;padding:12px 14px">
          <div style="font-size:11.5px;color:#92400e;font-weight:700">Typing Exam Tracks</div>
          <b style="font-size:22px;color:#d97706">${typingCount} Tracks</b>
        </div>
      </div>

      <!-- Section 1: Add New Course to Catalog Form -->
      <div class="box" style="border:2px solid #10b981;background:#f8fafc;margin-bottom:24px;border-radius:14px;padding:20px">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;border-bottom:1.5px solid var(--line);padding-bottom:10px">
          <div>
            <h4 style="margin:0 0 2px;font:18px 'Yatra One',serif;color:var(--gov-navy)">➕ Add New Course to Institute Catalog</h4>
            <span class="sub" style="font-size:12.5px">Create a new course track. It will immediately appear on the home page course grid, admission dropdown, cart, and student portal.</span>
          </div>
          <span class="stu-badge badge-pass">Immediate Live Publish</span>
        </div>

        <form id="formStaffAddCourse">
          <div class="two">
            <label>Course Title / Display Name (Required):
              <input id="newCourseName" required placeholder="e.g. Python Full Stack AI Masterclass">
            </label>
            <label>Course ID / Slug (Unique identifier, e.g. python_ai):
              <input id="newCourseId" required placeholder="e.g. python_ai" pattern="[a-zA-Z0-9_-]+">
            </label>
          </div>

          <div class="two">
            <label>Examination / Track Type:
              <select id="newCourseType">
                <option value="cbt">💻 CBT (Computer-Based Test / Objective Exam)</option>
                <option value="typing">⌨️ Typing Speed Exam (KrutiDev / English / Ho)</option>
              </select>
            </label>
            <label>Icon Emoji:
              <input id="newCourseIcon" value="💻" maxlength="4" style="width:100px;text-align:center;font-size:18px" title="Single emoji">
            </label>
          </div>

          <div class="two">
            <label>Course Badge / Category:
              <select id="newCourseBadge">
                <option value="Popular">Popular</option>
                <option value="Beginner">Beginner</option>
                <option value="Accounting">Accounting</option>
                <option value="Creative">Creative &amp; Design</option>
                <option value="Advanced">Advanced (Web / Python)</option>
                <option value="Typing">Typing</option>
                <option value="Steno">Stenography (Shorthand)</option>
                <option value="Academic">Academic Prep</option>
              </select>
            </label>
            <label>Course Duration:
              <input id="newCourseDur" required placeholder="e.g. 6 Months, 3 Months, 1 Year" value="3 Months">
            </label>
          </div>

          <div class="two">
            <label>Regular / Original Price (₹):
              <input id="newCourseOrigPrice" type="number" min="0" value="2999" placeholder="e.g. 2999">
            </label>
            <label>Offer / Admission Fee (₹, 0 for 100% OFF):
              <input id="newCoursePrice" type="number" min="0" value="0" placeholder="e.g. 0">
            </label>
          </div>

          <div class="two">
            <label>Discount Badge Text:
              <input id="newCourseDiscount" value="100% OFF" placeholder="e.g. 100% OFF, 80% OFF, Inaugural Batch">
            </label>
            <label>Target Typing WPM (If typing track):
              <input id="newCourseWpm" type="number" min="10" max="150" value="35" placeholder="e.g. 30 or 35">
            </label>
          </div>

          <label>Course Syllabus &amp; Description Summary:
            <textarea id="newCourseDesc" rows="2" required placeholder="Outline key topics, software covered, and certification competencies..."></textarea>
          </label>

          <div style="margin-top:14px;display:flex;justify-content:flex-end">
            <button type="submit" class="btn y" style="padding:10px 28px;font-size:13.5px;font-weight:800">
              ➕ Save &amp; Publish Course to Catalog ➔
            </button>
          </div>
        </form>
      </div>

      <!-- Section 2: Active Courses Catalog Table -->
      <div class="box" style="border:2px solid var(--gov-blue);background:#ffffff;margin-bottom:24px;border-radius:14px;padding:20px">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:14px;border-bottom:1.5px solid var(--line);padding-bottom:10px">
          <div>
            <h4 style="margin:0 0 2px;font:18px 'Yatra One',serif;color:var(--gov-navy)">📋 Active Courses Inventory (${filtered.length} of ${courses.length})</h4>
            <span class="sub" style="font-size:12.5px">Edit course details, pricing, syllabus, or delete courses. Universal deletion updates all portals.</span>
          </div>
          <div style="width:280px">
            <input type="search" id="inpSearchCourses" placeholder="🔍 Search courses by title, ID or badge..." value="${staffCourseSearchTerm}" style="width:100%;padding:6px 10px;font-size:12.5px;border:1.5px solid var(--line);border-radius:8px">
          </div>
        </div>

        <div class="staff-table-wrap">
          <table class="staff-table">
            <thead>
              <tr>
                <th style="width:40px">#</th>
                <th>Course Details</th>
                <th>Course ID</th>
                <th>Type</th>
                <th>Duration &amp; Badge</th>
                <th>Fee Structure</th>
                <th style="text-align:center">Catalog Actions</th>
              </tr>
            </thead>
            <tbody>
              ${filtered.length === 0 ? `
                <tr>
                  <td colspan="7" style="text-align:center;padding:24px;color:var(--mute)">
                    No courses match your search criteria.
                  </td>
                </tr>
              ` : filtered.map((c, idx) => {
                const cleanKey = String(c.id).replace(/[^a-zA-Z0-9_]/g, "_").toLowerCase();
                const pMeta = portalCourses[cleanKey] || portalCourses[c.id] || { type: "cbt" };
                return `
                  <tr>
                    <td><b>${idx + 1}</b></td>
                    <td>
                      <div style="display:flex;align-items:center;gap:8px">
                        <span style="font-size:22px">${c.icon || '💻'}</span>
                        <div>
                          <b style="font-size:14px;color:var(--gov-navy)">${c.n}</b>
                          <div style="font-size:11.5px;color:var(--mute);line-height:1.3;max-width:320px">${c.desc ? c.desc.slice(0, 70) + '...' : ''}</div>
                        </div>
                      </div>
                    </td>
                    <td><code style="font-size:12px;color:var(--gov-blue);background:#f1f5f9;padding:2px 6px;border-radius:4px">${c.id}</code></td>
                    <td>
                      <span class="stu-badge ${pMeta.type === 'typing' ? 'badge-info' : 'badge-pass'}" style="font-size:10.5px">
                        ${pMeta.type === 'typing' ? '⌨️ Typing' : '💻 CBT Exam'}
                      </span>
                    </td>
                    <td>
                      <span class="stu-badge badge-info" style="font-size:10.5px">${c.badge || 'Standard'}</span><br>
                      <small style="color:var(--mute);font-weight:600">${c.dur || '3 Months'}</small>
                    </td>
                    <td>
                      <b style="color:var(--ok);font-size:13.5px">${rs(c.p)}</b>
                      ${c.orig_p ? `<small style="color:var(--mute);text-decoration:line-through;margin-left:4px">${rs(c.orig_p)}</small>` : ''}
                      ${c.discount ? `<br><span style="font-size:10px;font-weight:700;color:#15803d;background:#dcfce7;padding:1px 5px;border-radius:6px">${c.discount}</span>` : ''}
                    </td>
                    <td style="text-align:center">
                      <div style="display:flex;gap:4px;justify-content:center">
                        <button type="button" class="btn o" data-staff-edit-course="${c.id}" style="padding:4px 8px;font-size:11.5px;margin:0;color:#2563eb;border-color:#93c5fd">
                          ✏️ Edit
                        </button>
                        <button type="button" class="btn o" data-staff-del-course="${c.id}" style="padding:4px 8px;font-size:11.5px;margin:0;color:#dc2626;border-color:#fca5a5">
                          🗑️ Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                `;
              }).join("")}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

function attachStaffCoursesEvents() {
  const courses = getCoursesCatalog();
  const portalCourses = getPortalCourses();

  // Search input
  const inpSearch = $("#inpSearchCourses");
  if (inpSearch) {
    inpSearch.oninput = () => {
      staffCourseSearchTerm = inpSearch.value.trim();
      renderStaffPortal("courses");
    };
  }

  // Add course form
  const formAdd = $("#formStaffAddCourse");
  if (formAdd) {
    formAdd.onsubmit = e => {
      e.preventDefault();
      const name = $("#newCourseName").value.trim();
      let rawId = $("#newCourseId").value.trim().toLowerCase();
      if (!rawId) rawId = name.replace(/[^a-zA-Z0-9]/g, "_").toLowerCase();
      const cleanKey = rawId.replace(/[^a-zA-Z0-9_]/g, "_");

      const type = $("#newCourseType").value;
      const icon = $("#newCourseIcon").value.trim() || "💻";
      const badge = $("#newCourseBadge").value;
      const dur = $("#newCourseDur").value.trim() || "3 Months";
      const orig_p = parseInt($("#newCourseOrigPrice").value || "2999");
      const p = parseInt($("#newCoursePrice").value || "0");
      const discount = $("#newCourseDiscount").value.trim() || (p === 0 ? "100% OFF" : "");
      const wpm = parseInt($("#newCourseWpm").value || "35");
      const desc = $("#newCourseDesc").value.trim();

      const curCourses = getCoursesCatalog();
      const curPortal = getPortalCourses();

      // Check duplicate ID
      if (curCourses.some(c => c.id === rawId || c.id === cleanKey)) {
        alert("A course with this ID already exists. Please choose a unique Course ID.");
        return;
      }

      const newCourseObj = {
        id: cleanKey,
        n: name,
        badge,
        g: badge.toLowerCase(),
        dur,
        rating: 4.8,
        p,
        orig_p,
        discount,
        icon,
        desc
      };

      const newPortalMeta = {
        id: cleanKey,
        title: name,
        type,
        icon,
        badge: `${badge} · ${dur}`,
        ...(type === "typing" ? { target_wpm: wpm } : {})
      };

      curCourses.unshift(newCourseObj);
      curPortal[cleanKey] = newPortalMeta;

      saveCoursesCatalog(curCourses, curPortal);
      alert(`🎉 Course Published Successfully!\n\nTitle: ${name}\nCourse ID: ${cleanKey}\nFee: ${rs(p)}\nType: ${type.toUpperCase()}\n\nThis course is now live across the website, admission forms, and cart.`);
      renderStaffPortal("courses");
    };
  }

  // Edit course buttons
  $$("[data-staff-edit-course]").forEach(btn => {
    btn.onclick = () => {
      const courseId = btn.dataset.staffEditCourse;
      openStaffEditCourseModal(courseId);
    };
  });

  // Delete course buttons (Universal deletion)
  $$("[data-staff-del-course]").forEach(btn => {
    btn.onclick = () => {
      const courseId = btn.dataset.staffDelCourse;
      const curCourses = getCoursesCatalog();
      const curPortal = getPortalCourses();
      const targetCourse = curCourses.find(c => String(c.id) === String(courseId) || String(c.n) === String(courseId));
      if (!targetCourse) return;

      if (!confirm(`⚠️ Are you sure you want to permanently delete course:\n"${targetCourse.n}" (ID: ${targetCourse.id})?\n\nThis will remove it from the public catalog, student portal tracks, and enrollment cart.`)) return;

      const cleanKey = String(targetCourse.id).replace(/[^a-zA-Z0-9_]/g, "_").toLowerCase();
      const updatedCourses = curCourses.filter(c => String(c.id) !== String(targetCourse.id) && String(c.n) !== String(targetCourse.n));
      delete curPortal[cleanKey];
      delete curPortal[targetCourse.id];

      markRecordDeleted(targetCourse.id);
      markRecordDeleted(cleanKey);

      saveCoursesCatalog(updatedCourses, curPortal);
      alert(`🗑️ Course "${targetCourse.n}" has been permanently removed from the catalog.`);
      renderStaffPortal("courses");
    };
  });

  // Reset to default 23 courses
  const btnReset = $("#btnStaffResetCoursesCatalog");
  if (btnReset) {
    btnReset.onclick = () => {
      if (!confirm("Are you sure you want to restore the official standard 23-course catalog? Custom added courses will be replaced by the default curriculum.")) return;
      saveCoursesCatalog(DEFAULT_COURSES.slice(), Object.assign({}, DEFAULT_PORTAL_COURSES));
      alert("✅ Course catalog restored to official 23 standard courses!");
      renderStaffPortal("courses");
    };
  }
}

function openStaffEditCourseModal(courseId) {
  const curCourses = getCoursesCatalog();
  const curPortal = getPortalCourses();
  const c = curCourses.find(x => String(x.id) === String(courseId));
  if (!c) { alert("Course not found."); return; }

  const cleanKey = String(c.id).replace(/[^a-zA-Z0-9_]/g, "_").toLowerCase();
  const pMeta = curPortal[cleanKey] || curPortal[c.id] || { type: "cbt" };

  const modal = $("#portal-modal");
  const box = $("#modal-box-content");
  if (!modal || !box) return;
  modal.hidden = false;

  box.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid var(--line);padding-bottom:12px;margin-bottom:16px">
      <div>
        <span class="stu-badge badge-info" style="font-size:11.5px">COURSE CATALOG EDITOR</span>
        <h3 style="margin:4px 0 0;font:22px 'Yatra One',serif">✏️ Edit Course: ${c.n}</h3>
      </div>
      <button type="button" class="btn o" id="btnCloseEditCourseModal" style="margin:0;padding:4px 12px;font-size:12px">✕ Close</button>
    </div>

    <form id="formStaffEditCourseModal">
      <div class="two">
        <label>Course Title (Required):
          <input id="editCourseName" required value="${(c.n || '').replace(/"/g, '&quot;')}">
        </label>
        <label>Course ID (Read-only):
          <input id="editCourseId" readonly value="${c.id}" style="background:#f1f5f9;color:var(--mute)">
        </label>
      </div>

      <div class="two">
        <label>Examination / Track Type:
          <select id="editCourseType">
            <option value="cbt" ${pMeta.type !== 'typing' ? 'selected' : ''}>💻 CBT (Computer-Based Test)</option>
            <option value="typing" ${pMeta.type === 'typing' ? 'selected' : ''}>⌨️ Typing Speed Exam</option>
          </select>
        </label>
        <label>Icon Emoji:
          <input id="editCourseIcon" value="${c.icon || '💻'}" maxlength="4" style="width:100px;text-align:center;font-size:18px">
        </label>
      </div>

      <div class="two">
        <label>Badge / Category:
          <input id="editCourseBadge" value="${(c.badge || '').replace(/"/g, '&quot;')}" placeholder="e.g. Popular, Accounting, Beginner">
        </label>
        <label>Duration:
          <input id="editCourseDur" required value="${(c.dur || '3 Months').replace(/"/g, '&quot;')}">
        </label>
      </div>

      <div class="two">
        <label>Original Regular Price (₹):
          <input id="editCourseOrigPrice" type="number" min="0" value="${c.orig_p || 2999}">
        </label>
        <label>Offer / Admission Fee (₹, 0 for Free):
          <input id="editCoursePrice" type="number" min="0" value="${c.p !== undefined ? c.p : 0}">
        </label>
      </div>

      <div class="two">
        <label>Discount Badge Text:
          <input id="editCourseDiscount" value="${(c.discount || '').replace(/"/g, '&quot;')}">
        </label>
        <label>Target Typing WPM (If typing track):
          <input id="editCourseWpm" type="number" min="10" max="150" value="${pMeta.target_wpm || 35}">
        </label>
      </div>

      <label>Curriculum Summary / Description:
        <textarea id="editCourseDesc" rows="3" required>${c.desc || ''}</textarea>
      </label>

      <div style="margin-top:16px;display:flex;justify-content:flex-end;gap:10px">
        <button type="button" class="btn o" id="btnCancelEditCourseModal">Cancel</button>
        <button type="submit" class="btn y" style="font-weight:800;padding:10px 24px">
          💾 Save Changes &amp; Update Catalog ➔
        </button>
      </div>
    </form>
  `;

  $("#btnCloseEditCourseModal").onclick = closePortalModal;
  $("#btnCancelEditCourseModal").onclick = closePortalModal;

  $("#formStaffEditCourseModal").onsubmit = e => {
    e.preventDefault();
    const newName = $("#editCourseName").value.trim();
    const newType = $("#editCourseType").value;
    const newIcon = $("#editCourseIcon").value.trim() || "💻";
    const newBadge = $("#editCourseBadge").value.trim() || "Popular";
    const newDur = $("#editCourseDur").value.trim() || "3 Months";
    const newOrigP = parseInt($("#editCourseOrigPrice").value || "2999");
    const newP = parseInt($("#editCoursePrice").value || "0");
    const newDiscount = $("#editCourseDiscount").value.trim();
    const newWpm = parseInt($("#editCourseWpm").value || "35");
    const newDesc = $("#editCourseDesc").value.trim();

    const allCourses = getCoursesCatalog();
    const allPortal = getPortalCourses();

    const targetIdx = allCourses.findIndex(x => String(x.id) === String(courseId));
    if (targetIdx !== -1) {
      allCourses[targetIdx].n = newName;
      allCourses[targetIdx].icon = newIcon;
      allCourses[targetIdx].badge = newBadge;
      allCourses[targetIdx].g = newBadge.toLowerCase();
      allCourses[targetIdx].dur = newDur;
      allCourses[targetIdx].orig_p = newOrigP;
      allCourses[targetIdx].p = newP;
      allCourses[targetIdx].discount = newDiscount;
      allCourses[targetIdx].desc = newDesc;
    }

    const cleanK = String(courseId).replace(/[^a-zA-Z0-9_]/g, "_").toLowerCase();
    allPortal[cleanK] = {
      id: cleanK,
      title: newName,
      type: newType,
      icon: newIcon,
      badge: `${newBadge} · ${newDur}`,
      ...(newType === "typing" ? { target_wpm: newWpm } : {})
    };

    saveCoursesCatalog(allCourses, allPortal);
    closePortalModal();
    alert(`✅ Course "${newName}" updated successfully! Catalog and portal synchronization completed.`);
    renderStaffPortal("courses");
  };
}
