// Mid-Day Meal Analytics System (PM-POSHAN) Frontend Script

// 1. Comprehensive i18n Dictionary
const I18N = {
  en: {
    appTitle: "Mid-Day Meal Analytics System",
    appSub: "PM-POSHAN Command & Quality Portal",
    tabDashboard: "📊 Analytics Dashboard",
    tabAttendance: "📋 Attendance & Roll Call",
    tabInventory: "📦 Kitchen Inventory",
    tabTasting: "🍲 Meal Tasting Logs",
    tabRda: "🥗 Nutritional RDA Audit",
    tabGrievance: "💬 Feedback Desk",
    tabPlanner: "🤖 AI Diet & Hygiene",

    kpiTotalMeals: "Total Meals Served Today",
    kpiAttendanceRate: "Attendance Rate",
    kpiActiveSchools: "Active Feeder Schools",
    kpiGrainBalance: "Grain Stock Balance",

    attTitle: "Student Attendance & Dynamic Roll Call Tracker",
    attSub: "Toggle student roll call to instantly update Primary / Upper Primary attendance and kitchen grain demand.",
    thRollNo: "Roll No",
    thStudentName: "Student Name",
    thGrade: "Grade",
    thCategory: "Category",
    thStatus: "Attendance Status",
    lblPrimaryCount: "Primary Present (Grades 1-5)",
    lblUpperCount: "Upper Primary Present (Grades 6-8)",
    lblGrainDemand: "Daily Grain Demand (Rice + Wheat)",
    lblDalDemand: "Daily Pulses Demand (Dal)",

    invTitle: "Kitchen Inventory & Stock Management",
    invSub: "Live monitoring for Dry Stock (KG) and Liquid Stock (Ltr) with automated safety thresholds.",
    lblTotalDry: "Total Dry Stock (KG)",
    lblTotalLiquid: "Total Liquid Stock (Ltr)",
    lblSelectSchool: "Select School:",
    thSchool: "School",
    thSchoolName: "School Name",
    thItem: "Item Name",
    thCategoryInv: "Category",
    thQuantity: "Current Quantity",
    thThreshold: "Min Threshold",
    thActions: "Actions",
    btnUpdateStock: "Update Stock",

    tastTitle: "Meal Distribution & Headmaster Tasting Logs",
    tastSub: "Track kitchen dispatches, serving temperature, quality scores, and mandatory Headmaster approval.",
    btnAddLog: "+ Log Headmaster Tasting",
    thDate: "Date",
    thDish: "Dish Prepared",
    thBatch: "Batch No",
    thPortions: "Portions",
    thCook: "Head Cook",
    thHeadmaster: "Tasted By (Headmaster)",
    thTemp: "Temp (°C)",
    thScore: "Quality Score",
    thTastStatus: "Approval Status",
    thNotes: "Tasting Notes",

    rdaTitle: "Nutritional RDA & Safety Standards Audit",
    rdaSub: "Verification against PM POSHAN National RDA Specifications for Calories & Protein.",
    lblPrimaryNorms: "Primary School Standards (Grades 1-5)",
    lblUpperNorms: "Upper Primary Standards (Grades 6-8)",
    lblTargetCal: "Target Energy",
    lblActualCal: "Served Energy",
    lblTargetProt: "Target Protein",
    lblActualProt: "Served Protein",
    lblIsoBadge: "ISO 22000 Hygiene Status",

    grvTitle: "Parent & Public Grievance Resolution Desk",
    grvSub: "Transparent feedback mechanism for food quality, hygiene, and logistics.",
    btnSubmitGrv: "+ Submit Grievance",
    thTicket: "Ticket Code",
    thSubmitter: "Submitter",
    thCategoryGrv: "Category",
    thPriority: "Priority",
    thDescription: "Description",
    thResolutionStatus: "Resolution Status",
    thResolutionNotes: "Action Taken",

    dietTitle: "AI Diet Planner & School Hygiene Leaderboard",
    dietSub: "7-day calorie-optimized menu planning and cleanliness rankings.",
    thRank: "Rank",
    thSchool: "School Name",
    thDistrict: "District",
    thHygieneScore: "Hygiene Score",
    thBadge: "Safety Certification",

    statusPresent: "PRESENT",
    statusAbsent: "ABSENT",
    statusApproved: "APPROVED",
    statusRejected: "REJECTED",
    statusPending: "Pending",
    statusInvestigating: "Investigating",
    statusResolved: "Resolved",
    btnSave: "Save Changes",
    btnClose: "Close"
  },
  mr: {
    appTitle: "शालेय पोषण आहार विश्लेषण प्रणाली",
    appSub: "प्रधानमंत्री पोषण शक्ती निर्माण गुणवत्ता पोर्टल",
    tabDashboard: "📊 विश्लेषण डॅशबोर्ड",
    tabAttendance: "📋 हजेरी व हजेरी पट",
    tabInventory: "📦 स्वयंपाकघर साठा व्यवस्थापन",
    tabTasting: "🍲 अन्न चाचणी नोंदवही",
    tabRda: "🥗 पोषण मूल्य ऑडिट (RDA)",
    tabGrievance: "💬 तक्रार व अभिप्राय केंद्र",
    tabPlanner: "🤖 आहार नियोजन व स्वच्छता",

    kpiTotalMeals: "आज वितरित एकूण आहार",
    kpiAttendanceRate: "विद्यार्थी हजेरी प्रमाण",
    kpiActiveSchools: "सक्रिय शाळांची संख्या",
    kpiGrainBalance: "धान्य साठा शिल्लक (तांदूळ+गहू)",

    attTitle: "विद्यार्थी हजेरी व हजेरी पट ट्रॅकर",
    attSub: "हजेरी नोंदवून प्राथमिक व उच्च प्राथमिक हजेरी तसेच दैनंदिन धान्य मागणी त्वरित अपडेट करा.",
    thRollNo: "हजेरी क्र.",
    thStudentName: "विद्यार्थ्याचे नाव",
    thGrade: "इयत्ता",
    thCategory: "गट",
    thStatus: "हजेरी स्थिती",
    lblPrimaryCount: "प्राथमिक उपस्थिती (इयत्ता १-५)",
    lblUpperCount: "उच्च प्राथमिक उपस्थिती (इयत्ता ६-८)",
    lblGrainDemand: "दैनंदिन धान्य मागणी (तांदूळ + गहू)",
    lblDalDemand: "दैनंदिन डाळ मागणी",

    invTitle: "स्वयंपाकघर साठा व माल साठा व्यवस्थापन",
    invSub: "कोरडा साठा (किलो) आणि द्रव साठा (लिटर) चा रिअल-टाइम मागोवा.",
    lblTotalDry: "एकूण कोरडा साठा (किलो)",
    lblTotalLiquid: "एकूण द्रव साठा (लिटर)",
    lblSelectSchool: "शाळा निवडा:",
    thSchool: "शाळा",
    thSchoolName: "शाळेचे नाव",
    thItem: "साहित्याचे नाव",
    thCategoryInv: "प्रकार",
    thQuantity: "सध्याचा साठा",
    thThreshold: "किमान मर्यादा",
    thActions: "कृती",
    btnUpdateStock: "साठा अपडेट करा",

    tastTitle: "अन्न वाटप व मुख्याध्यापक चाचणी नोंद",
    tastSub: "स्वयंपाकघर पुरवठा, तापमान, गुणवत्ता गुण आणि मुख्याध्यापक मान्यता चाचणी.",
    btnAddLog: "+ नवीन चाचणी नोंदवा",
    thDate: "दिनांक",
    thDish: "तयार केलेला पदार्थ",
    thBatch: "बॅच क्र.",
    thPortions: "एकूण प्रमाण",
    thCook: "मुख्य आचारी",
    thHeadmaster: "चाचणी घेणारे मुख्याध्यापक",
    thTemp: "तापमान (°C)",
    thScore: "गुणवत्ता गुण",
    thTastStatus: "मान्यता स्थिती",
    thNotes: "मुख्याध्यापकांचा अभिप्राय",

    rdaTitle: "पोषण मूल्य व स्वच्छता मानके ऑडिट",
    rdaSub: "प्रधानमंत्री पोषण योजना मानकांनुसार उष्मांक (कॅलरी) आणि प्रथिनांची पडताळणी.",
    lblPrimaryNorms: "प्राथमिक शाळा मानके (इयत्ता १-५)",
    lblUpperNorms: "उच्च प्राथमिक शाळा मानके (इयत्ता ६-८)",
    lblTargetCal: "लक्ष्य ऊर्जा (कॅलरी)",
    lblActualCal: "पुरवलेली ऊर्जा (कॅलरी)",
    lblTargetProt: "लक्ष्य प्रथिने (ग्रॅम)",
    lblActualProt: "पुरवलेली प्रथिने (ग्रॅम)",
    lblIsoBadge: "ISO 22000 स्वच्छता प्रमाण",

    grvTitle: "पालक व नागरिक तक्रार निवारण केंद्र",
    grvSub: "आहाराची गुणवत्ता, स्वच्छता आणि पुरवठ्याबाबत पारदर्शक तक्रार नोंदणी.",
    btnSubmitGrv: "+ नवीन तक्रार नोंदवा",
    thTicket: "तक्रार क्रमांक",
    thSubmitter: "तक्रारदार",
    thCategoryGrv: "प्रकार",
    thPriority: "प्राधान्य",
    thDescription: "तक्रारीचा तपशील",
    thResolutionStatus: "निवारण स्थिती",
    thResolutionNotes: "केलेली कारवाई",

    dietTitle: "AI आहार नियोजक व स्वच्छता क्रमवारी",
    dietSub: "७ दिवसांचे संतुलित मेन्यू नियोजन आणि शाळांची स्वच्छता क्रमवारी.",
    thRank: "क्रमांक",
    thSchool: "शाळेचे नाव",
    thDistrict: "जिल्हा",
    thHygieneScore: "स्वच्छता गुण",
    thBadge: "प्रमाणपत्र",

    statusPresent: "उपस्थित",
    statusAbsent: "अनुपस्थित",
    statusApproved: "मंजूर",
    statusRejected: "नामंजूर",
    statusPending: "प्रलंबित",
    statusInvestigating: "तपास सुरू",
    statusResolved: "निराकरण झाले",
    btnSave: "जतन करा",
    btnClose: "बंद करा"
  },
  hi: {
    appTitle: "मध्याह्न भोजन विश्लेषण प्रणाली",
    appSub: "प्रधानमंत्री पोषण शक्ति निर्माण गुणवत्ता पोर्टल",
    tabDashboard: "📊 विश्लेषण डैशबोर्ड",
    tabAttendance: "📋 उपस्थिति एवं रोल कॉल",
    tabInventory: "📦 रसोई इन्वेंट्री प्रबंधन",
    tabTasting: "🍲 भोजन चखने की पंजी",
    tabRda: "🥗 पोषण मानक ऑडिट (RDA)",
    tabGrievance: "💬 शिकायत एवं प्रतिक्रिया केंद्र",
    tabPlanner: "🤖 आहार योजना एवं स्वच्छता",

    kpiTotalMeals: "आज वितरित कुल भोजन",
    kpiAttendanceRate: "छात्र उपस्थिति दर",
    kpiActiveSchools: "सक्रिय विद्यालय",
    kpiGrainBalance: "खाद्यान्न स्टॉक शेष (चावल+गेहूँ)",

    attTitle: "छात्र उपस्थिति एवं रोल कॉल ट्रैकर",
    attSub: "उपस्थिति दर्ज करके प्राथमिक और उच्च प्राथमिक उपस्थिति तथा दैनिक खाद्यान्न मांग तुरंत अपडेट करें।",
    thRollNo: "अनुक्रमांक",
    thStudentName: "छात्र का नाम",
    thGrade: "कक्षा",
    thCategory: "वर्ग",
    thStatus: "उपस्थिति स्थिति",
    lblPrimaryCount: "प्राथमिक उपस्थिति (कक्षा 1-5)",
    lblUpperCount: "उच्च प्राथमिक उपस्थिति (कक्षा 6-8)",
    lblGrainDemand: "दैनिक खाद्यान्न मांग (चावल + गेहूँ)",
    lblDalDemand: "दैनिक दाल मांग",

    invTitle: "रसोई इन्वेंट्री एवं स्टॉक प्रबंधन",
    invSub: "शुष्क स्टॉक (किग्रा) और तरल स्टॉक (लीटर) की रीयल-टाइम ट्रैकिंग।",
    lblTotalDry: "कुल शुष्क स्टॉक (किग्रा)",
    lblTotalLiquid: "कुल तरल स्टॉक (लीटर)",
    lblSelectSchool: "विद्यालय चुनें:",
    thSchool: "विद्यालय",
    thSchoolName: "विद्यालय का नाम",
    thItem: "सामग्री नाम",
    thCategoryInv: "प्रकार",
    thQuantity: "वर्तमान मात्रा",
    thThreshold: "न्यूनतम सीमा",
    thActions: "कार्रवाई",
    btnUpdateStock: "स्टॉक अपडेट करें",

    tastTitle: "भोजन वितरण एवं प्रधानाध्यापक स्वाद पंजी",
    tastSub: "रसोई प्रेषण, तापमान, गुणवत्ता स्कोर और प्रधानाध्यापक की अनिवार्य स्वीकृति।",
    btnAddLog: "+ नई स्वाद प्रविष्टि",
    thDate: "दिनांक",
    thDish: "तैयार व्यंजन",
    thBatch: "बैच सं.",
    thPortions: "मात्रा",
    thCook: "मुख्य रसोइया",
    thHeadmaster: "सत्यापनकर्ता प्रधानाध्यापक",
    thTemp: "तापमान (°C)",
    thScore: "गुणवत्ता स्कोर",
    thTastStatus: "स्वीकृति स्थिति",
    thNotes: "निरीक्षण टिप्पणी",

    rdaTitle: "पोषण RDA एवं ISO सुरक्षा ऑडिट",
    rdaSub: "पीएम पोषण राष्ट्रीय मानकों के अनुसार कैलोरी एवं प्रोटीन का सत्यापन।",
    lblPrimaryNorms: "प्राथमिक विद्यालय मानक (कक्षा 1-5)",
    lblUpperNorms: "उच्च प्राथमिक मानक (कक्षा 6-8)",
    lblTargetCal: "लक्ष्य ऊर्जा (कैलोरी)",
    lblActualCal: "वितरित ऊर्जा (कैलोरी)",
    lblTargetProt: "लक्ष्य प्रोटीन (ग्राम)",
    lblActualProt: "वितरित प्रोटीन (ग्राम)",
    lblIsoBadge: "ISO 22000 स्वच्छता स्थिति",

    grvTitle: "अभिभावक एवं जन शिकायत निवारण पोर्टल",
    grvSub: "भोजन की गुणवत्ता, स्वच्छता और वितरण के लिए पारदर्शी शिकायत ट्रैकिंग।",
    btnSubmitGrv: "+ शिकायत दर्ज करें",
    thTicket: "टिकट कोड",
    thSubmitter: "शिकायतकर्ता",
    thCategoryGrv: "वर्ग",
    thPriority: "प्राथमिकता",
    thDescription: "विवरण",
    thResolutionStatus: "स्थिति",
    thResolutionNotes: "की गई कार्रवाई",

    dietTitle: "AI आहार योजनाकार एवं स्वच्छता रैंकिंग",
    dietSub: "7-दिवसीय संतुलित मेनू योजना और विद्यालयों की स्वच्छता रैंकिंग।",
    thRank: "रैंक",
    thSchool: "विद्यालय का नाम",
    thDistrict: "जिला",
    thHygieneScore: "स्वच्छता स्कोर",
    thBadge: "सुरक्षा प्रमाणन",

    statusPresent: "उपस्थित",
    statusAbsent: "अनुपस्थित",
    statusApproved: "स्वीकृत",
    statusRejected: "अस्वीकृत",
    statusPending: "लंबित",
    statusInvestigating: "जांच जारी",
    statusResolved: "निस्तारित",
    btnSave: "सुरक्षित करें",
    btnClose: "बंद करें"
  }
};

let currentLang = localStorage.getItem('mdm_lang') || 'en';
let chartInstances = {};

// Helper: Translation with fallback preventing raw code key display
function t(key) {
  if (I18N[currentLang] && I18N[currentLang][key]) {
    return I18N[currentLang][key];
  }
  if (I18N.en[key]) {
    return I18N.en[key];
  }
  // Graceful fallback converting camelCase/snake_case to title case
  return key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
}

// 2. DOM Ready Initialization
document.addEventListener('DOMContentLoaded', () => {
  initLanguage();
  initTheme();
  initNavigation();
  initInventoryEventListeners();
  initTopSchoolSelector();

  // Load initial module data
  fetchDashboardKPIs();
  loadStudents();
  fetchInventoryData();
  fetchTastingLogs();
  fetchNutritionalAudit();
  fetchGrievances();
  fetchDietAndLeaderboard();

  // PWA Service Worker Registration
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js').catch(err => console.log('SW Registration Failed', err));
  }
});

function initTopSchoolSelector() {
  const topSelect = document.getElementById('topHeaderSchoolSelect');
  if (topSelect) {
    topSelect.addEventListener('change', (e) => {
      const sch = e.target.value;
      selectedGlobalSchool = sch;

      // Filter ALL tabs dynamically
      fetchDashboardKPIs(sch);
      loadStudents(sch);
      fetchInventoryData(sch === 'All Schools' ? 'All Central Inventory' : sch);

      // Sync inventory filter dropdown if present
      const invFilter = document.getElementById('schoolInventoryFilter');
      if (invFilter) {
        invFilter.value = (sch === 'All Schools' ? 'All Central Inventory' : sch);
      }
    });
  }
}

function initInventoryEventListeners() {
  // 1. 'Select School' Dropdown onchange listener
  const schoolFilter = document.getElementById('schoolInventoryFilter');
  if (schoolFilter) {
    schoolFilter.addEventListener('change', (e) => {
      const selectedSchool = e.target.value;
      fetchInventoryData(selectedSchool);
    });
  }

  // 2. '+ Add School / Stock Option' Button onclick listener
  const btnAddStock = document.getElementById('btnAddSchoolStock');
  if (btnAddStock) {
    btnAddStock.addEventListener('click', () => {
      openAddSchoolStockModal();
    });
  }

  // Modal Close & Cancel Buttons
  const btnCloseModal = document.getElementById('btnCloseAddSchoolStockModal');
  if (btnCloseModal) {
    btnCloseModal.addEventListener('click', closeAddSchoolStockModal);
  }
  const btnCancelModal = document.getElementById('btnCancelAddSchoolStockModal');
  if (btnCancelModal) {
    btnCancelModal.addEventListener('click', closeAddSchoolStockModal);
  }

  // Modal Form Submit listener
  const addStockForm = document.getElementById('addSchoolStockForm');
  if (addStockForm) {
    addStockForm.addEventListener('submit', (e) => {
      e.preventDefault();
      submitAddSchoolStock(e);
    });
  }
}

// Language Switcher
function initLanguage() {
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === currentLang);
    btn.addEventListener('click', () => {
      currentLang = btn.dataset.lang;
      localStorage.setItem('mdm_lang', currentLang);
      document.querySelectorAll('.lang-btn').forEach(b => b.classList.toggle('active', b.dataset.lang === currentLang));
      updateDOMTranslations();
    });
  });
  updateDOMTranslations();
}

function updateDOMTranslations() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    el.textContent = t(key);
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    el.placeholder = t(key);
  });

  // Re-render modules to apply translation changes to dynamic contents
  renderStudentsTable();
  renderInventoryTable();
  renderTastingLogsTable();
  renderGrievancesTable();
}

// Theme Toggle
function initTheme() {
  const isLight = localStorage.getItem('mdm_theme') === 'light';
  if (isLight) document.body.classList.add('light-theme');
  const btn = document.getElementById('themeToggleBtn');
  if (btn) {
    btn.addEventListener('click', () => {
      document.body.classList.toggle('light-theme');
      const activeLight = document.body.classList.contains('light-theme');
      localStorage.setItem('mdm_theme', activeLight ? 'light' : 'dark');
      btn.textContent = activeLight ? '🌙' : '☀️';
    });
  }
}

// Module Navigation Tabs
function initNavigation() {
  const tabs = document.querySelectorAll('.nav-tab');
  const views = document.querySelectorAll('.module-view');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.target;
      tabs.forEach(t => t.classList.remove('active'));
      views.forEach(v => v.classList.remove('active'));

      tab.classList.add('active');
      const targetView = document.getElementById(target);
      if (targetView) targetView.classList.add('active');

      if (target === 'moduleDashboard') {
        fetchDashboardKPIs(selectedGlobalSchool);
      }
    });
  });
}

// -------------------------------------------------------------
// Module 1: Dashboard KPIs & Charts
// -------------------------------------------------------------
let globalKpiData = {};

function fetchDashboardKPIs(school = selectedGlobalSchool) {
  fetch(`/api/dashboard-kpis?school=${encodeURIComponent(school)}`)
    .then(res => res.json())
    .then(data => {
      if (data.success) {
        globalKpiData = data;
        document.getElementById('kpiTotalMeals').textContent = data.total_meals.toLocaleString();
        document.getElementById('kpiAttendanceRate').textContent = `${data.attendance_rate}%`;
        document.getElementById('kpiActiveSchools').textContent = data.active_schools;
        document.getElementById('kpiGrainBalance').textContent = `${data.grain_stock_balance.toLocaleString()} KG`;

        renderDashboardCharts(data);
      }
    });
}

function renderDashboardCharts(kpiData = {}) {
  // Chart 1: Meal Distribution & Attendance Trend (Mon-Sun, Sunday Holiday = 0)
  const ctxTrend = document.getElementById('chartAttendanceTrend');
  if (ctxTrend) {
    if (chartInstances.trend) chartInstances.trend.destroy();
    chartInstances.trend = new Chart(ctxTrend, {
      type: 'bar',
      data: {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun (Holiday)'],
        datasets: [
          {
            label: 'Meals Prepared',
            data: [2450, 2510, 2562, 2480, 2530, 2420, 0],
            backgroundColor: '#3b82f6',
            borderRadius: 6
          },
          {
            label: 'Students Present',
            data: [2300, 2380, 2420, 2350, 2390, 2280, 0],
            backgroundColor: '#10b981',
            borderRadius: 6
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { labels: { color: '#94a3b8' } },
          tooltip: {
            callbacks: {
              title: function(tooltipItems) {
                const item = tooltipItems[0];
                return item.label === 'Sun (Holiday)' ? 'Sun (Official School Holiday 🌴)' : item.label;
              },
              footer: function(tooltipItems) {
                const item = tooltipItems[0];
                if (item.label === 'Sun (Holiday)') {
                  return 'School Closed - Zero Kitchen Dispatch';
                }
                return '';
              }
            }
          }
        },
        scales: {
          x: { ticks: { color: '#94a3b8' }, grid: { color: 'rgba(255,255,255,0.05)' } },
          y: { ticks: { color: '#94a3b8' }, grid: { color: 'rgba(255,255,255,0.05)' } }
        }
      }
    });
  }

  // Chart 2: Kitchen Stock Breakdown (Rice, Wheat, Pulses, Cooking Oil)
  const ctxInv = document.getElementById('chartInventoryBreakdown');
  if (ctxInv) {
    if (chartInstances.inventory) chartInstances.inventory.destroy();
    chartInstances.inventory = new Chart(ctxInv, {
      type: 'doughnut',
      data: {
        labels: ['Rice (3,850 kg)', 'Wheat (2,630 kg)', 'Pulses (1,085 kg)', 'Cooking Oil (428 Ltr)'],
        datasets: [{
          data: [3850, 2630, 1085, 428],
          backgroundColor: ['#3b82f6', '#8b5cf6', '#f59e0b', '#10b981'],
          borderWidth: 0
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { position: 'right', labels: { color: '#94a3b8' } } }
      }
    });
  }
}


// -------------------------------------------------------------
// Module 2: Student Attendance & Roll Call Tracker
// -------------------------------------------------------------
let studentsList = [];
let studentsSummary = {};

function loadStudents(school = selectedGlobalSchool) {
  fetchStudentsData(school);
}

function fetchStudentsData(school = selectedGlobalSchool) {
  fetch(`/api/students?school=${encodeURIComponent(school)}`)
    .then(res => res.json())
    .then(data => {
      if (data.success) {
        studentsList = data.students || [];

        // Fallback: If no students exist returned from server, load 10 default dummy students
        if (studentsList.length === 0 && school !== 'All Schools') {
          studentsList = [
            { roll_no: 101, name: 'Ananya Deshmukh', grade: 1, gender: 'Girl', category: 'Primary', school_name: school, status: 'Present' },
            { roll_no: 102, name: 'Aarav Patil', grade: 2, gender: 'Boy', category: 'Primary', school_name: school, status: 'Present' },
            { roll_no: 103, name: 'Sakshi Pawar', grade: 3, gender: 'Girl', category: 'Primary', school_name: school, status: 'Present' },
            { roll_no: 104, name: 'Rohan Shinde', grade: 4, gender: 'Boy', category: 'Primary', school_name: school, status: 'Present' },
            { roll_no: 105, name: 'Vaishnavi Joshi', grade: 5, gender: 'Girl', category: 'Primary', school_name: school, status: 'Present' },
            { roll_no: 201, name: 'Aditya Kulkarni', grade: 6, gender: 'Boy', category: 'Upper Primary', school_name: school, status: 'Present' },
            { roll_no: 202, name: 'Sanya Jadhav', grade: 7, gender: 'Girl', category: 'Upper Primary', school_name: school, status: 'Present' },
            { roll_no: 203, name: 'Parth Bhosale', grade: 8, gender: 'Boy', category: 'Upper Primary', school_name: school, status: 'Present' },
            { roll_no: 204, name: 'Tanvi More', grade: 6, gender: 'Girl', category: 'Upper Primary', school_name: school, status: 'Present' },
            { roll_no: 205, name: 'Yash Chavan', grade: 7, gender: 'Boy', category: 'Upper Primary', school_name: school, status: 'Present' }
          ];
        }

        studentsSummary = data.summary || {};
        renderStudentsTable();
        updateAttendanceSummaryUI();
      }
    });
}

function renderStudentsTable() {
  const tbody = document.getElementById('studentsTableBody');
  if (!tbody) return;

  tbody.innerHTML = '';
  studentsList.forEach(s => {
    const tr = document.createElement('tr');
    const isPresent = s.status === 'Present';
    const genderDisplay = s.gender === 'Girl' ? '👧 Girl' : '👦 Boy';

    tr.innerHTML = `
      <td><strong>#${s.roll_no}</strong></td>
      <td><strong>${s.name}</strong></td>
      <td>Grade ${s.grade}</td>
      <td><span class="badge ${s.gender === 'Girl' ? 'badge-primary' : 'badge-warning'}">${genderDisplay}</span></td>
      <td><span class="badge ${s.category === 'Primary' ? 'badge-primary' : 'badge-warning'}">${s.category}</span></td>
      <td><strong style="color:var(--primary);">${s.school_name || 'Central School'}</strong></td>
      <td>
        <label class="toggle-switch">
          <input type="checkbox" ${isPresent ? 'checked' : ''} onchange="toggleStudentAttendance(${s.id})">
          <span class="slider"><span>${t('statusPresent')}</span><span>${t('statusAbsent')}</span></span>
        </label>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function submitAddStudentForm(e) {
  if (e && e.preventDefault) e.preventDefault();

  const rollNo = parseInt(document.getElementById('addStudentRollNo').value) || 101;
  const name = document.getElementById('addStudentName').value.trim() || 'New Student';
  const grade = parseInt(document.getElementById('addStudentGrade').value) || 1;
  const gender = document.getElementById('addStudentGender').value || 'Girl';
  const schoolName = document.getElementById('addStudentSchool').value || selectedGlobalSchool;
  const category = grade <= 5 ? 'Primary' : 'Upper Primary';

  const newStudent = {
    id: Date.now(),
    roll_no: rollNo,
    name: name,
    grade: grade,
    gender: gender,
    category: category,
    school_name: schoolName,
    status: 'Present'
  };

  // 1. Push new student object into global array
  studentsList.unshift(newStudent);

  // 2. Immediately append new row <tr> to table <tbody>
  renderStudentsTable();

  // 3. Recalculate total counts & update UI KPI cards automatically
  updateAttendanceSummaryUI();

  // 4. Close modal popup
  const modal = document.getElementById('addStudentModal');
  if (modal) modal.style.display = 'none';

  // 5. Post to server without page refresh
  fetch('/api/students/add', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      roll_no: rollNo,
      name: name,
      grade: grade,
      gender: gender,
      school_name: schoolName
    })
  })
  .then(res => res.json())
  .then(data => {
    fetchStudentsData(selectedGlobalSchool);
    fetchDashboardKPIs(selectedGlobalSchool);
  });
}

function toggleStudentAttendance(studentId) {
  // Update local status first for instant UI response
  const st = studentsList.find(s => s.id === studentId);
  if (st) {
    st.status = st.status === 'Present' ? 'Absent' : 'Present';
    updateAttendanceSummaryUI();
  }

  fetch(`/api/students/${studentId}/toggle`, { method: 'POST' })
    .then(res => res.json())
    .then(data => {
      if (data.success) {
        fetchStudentsData(selectedGlobalSchool);
        fetchDashboardKPIs(selectedGlobalSchool);
      }
    });
}

function updateAttendanceSummaryUI() {
  const primaryPresent = studentsList.filter(s => s.category === 'Primary' && s.status === 'Present').length;
  const primaryTotal = studentsList.filter(s => s.category === 'Primary').length;
  const upperPresent = studentsList.filter(s => s.category === 'Upper Primary' && s.status === 'Present').length;
  const upperTotal = studentsList.filter(s => s.category === 'Upper Primary').length;

  const grainDemandKg = ((primaryPresent * 0.100) + (upperPresent * 0.150)).toFixed(2);
  const dalDemandKg = ((primaryPresent * 0.020) + (upperPresent * 0.030)).toFixed(2);

  const elPrimary = document.getElementById('lblPrimaryCountText');
  if (elPrimary) elPrimary.textContent = `${primaryPresent} / ${primaryTotal}`;

  const elUpper = document.getElementById('lblUpperCountText');
  if (elUpper) elUpper.textContent = `${upperPresent} / ${upperTotal}`;

  const elGrain = document.getElementById('lblGrainDemandText');
  if (elGrain) elGrain.textContent = `${grainDemandKg} KG`;

  const elDal = document.getElementById('lblDalDemandText');
  if (elDal) elDal.textContent = `${dalDemandKg} KG`;
}


// -------------------------------------------------------------
// Module 3: Kitchen Inventory & Stock Management
// -------------------------------------------------------------
let inventoryList = [];
let selectedSchoolFilter = 'All Central Inventory';

function fetchInventoryData(school = selectedSchoolFilter) {
  selectedSchoolFilter = school;
  const url = `/api/inventory?school=${encodeURIComponent(school)}`;
  
  fetch(url)
    .then(res => res.json())
    .then(data => {
      if (data.success) {
        inventoryList = data.items;
        document.getElementById('summaryTotalDry').textContent = `${data.total_dry} KG`;
        document.getElementById('summaryTotalLiquid').textContent = `${data.total_liquid} Ltr`;
        
        // Dynamically update dropdown options from DB if available
        if (data.schools && data.schools.length > 0) {
          updateSchoolDropdownOptions(data.schools, selectedSchoolFilter);
        }

        renderInventoryTable();
      }
    });
}

function updateSchoolDropdownOptions(schools, activeSchool) {
  const select = document.getElementById('schoolInventoryFilter');
  if (!select) return;

  // Preserve existing user selection or set from activeSchool
  const currentVal = select.value || activeSchool;
  select.innerHTML = '';
  
  schools.forEach(sch => {
    const opt = document.createElement('option');
    opt.value = sch;
    opt.textContent = sch;
    if (sch === currentVal) opt.selected = true;
    select.appendChild(opt);
  });
}

function onSchoolFilterChange(schoolName) {
  fetchInventoryData(schoolName);
}

function openAddSchoolStockModal() {
  const modal = document.getElementById('addStockModal') || document.getElementById('addSchoolStockModal');
  if (modal) {
    modal.style.display = 'flex';
    modal.classList.add('active');
  }
}

function closeAddSchoolStockModal() {
  const modal = document.getElementById('addStockModal') || document.getElementById('addSchoolStockModal');
  if (modal) {
    modal.style.display = 'none';
    modal.classList.remove('active');
  }
}

function appendInventoryRowDirectly(item) {
  const tbody = document.getElementById('inventoryTableBody');
  if (!tbody) return;

  const isLow = item.quantity <= item.min_threshold;
  const tr = document.createElement('tr');
  tr.className = 'newly-added-row';
  tr.style.animation = 'fadeIn 0.5s ease-in-out';
  tr.innerHTML = `
    <td><strong style="color:var(--primary);">${item.school_name || 'Central Inventory'}</strong></td>
    <td><strong>${item.item_name}</strong></td>
    <td><span class="badge ${item.category === 'Dry' ? 'badge-primary' : 'badge-warning'}">${item.category}</span></td>
    <td>
      <strong style="color: ${isLow ? 'var(--danger)' : 'var(--accent)'}">${item.quantity} ${item.unit || 'KG'}</strong>
      ${isLow ? `<span class="badge badge-danger" style="margin-left:8px;">Low Stock!</span>` : ''}
    </td>
    <td>${item.min_threshold} ${item.unit || 'KG'}</td>
    <td>
      <button class="btn btn-outline" style="padding: 4px 10px; font-size: 0.8rem;" onclick="openStockModal(${item.id || 0}, '${item.item_name}', ${item.quantity})">
        ✏️ ${t('btnUpdateStock')}
      </button>
    </td>
  `;
  tbody.insertBefore(tr, tbody.firstChild);
}

function submitAddSchoolStock(e) {
  if (e && e.preventDefault) e.preventDefault();
  
  const newItem = {
    school_name: document.getElementById('addStockSchoolName').value.trim() || 'Pune ZP Model Primary School',
    item_name: document.getElementById('addStockItemName').value.trim() || 'Rice',
    category: document.getElementById('addStockCategory').value,
    quantity: parseFloat(document.getElementById('addStockQuantity').value) || 0,
    unit: document.getElementById('addStockUnit') ? document.getElementById('addStockUnit').value : 'KG',
    min_threshold: parseFloat(document.getElementById('addStockThreshold').value) || 0
  };

  // 1. Immediately append new row into inventory table DOM dynamically
  inventoryList.unshift(newItem);
  appendInventoryRowDirectly(newItem);

  // 2. Close modal immediately
  closeAddSchoolStockModal();

  // 3. Post to backend DB without page refresh
  fetch('/api/inventory/add', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(newItem)
  })
  .then(res => res.json())
  .then(data => {
    if (data.success) {
      fetchInventoryData(newItem.school_name);
      fetchDashboardKPIs();
    }
  });
}

function renderInventoryTable() {
  const tbody = document.getElementById('inventoryTableBody');
  if (!tbody) return;

  const filteredItems = (selectedSchoolFilter && selectedSchoolFilter !== 'All Central Inventory')
    ? inventoryList.filter(item => item.school_name === selectedSchoolFilter)
    : inventoryList;

  tbody.innerHTML = '';
  filteredItems.forEach(item => {
    const isLow = item.quantity <= item.min_threshold;
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><strong style="color:var(--primary);">${item.school_name || 'Central Inventory'}</strong></td>
      <td><strong>${item.item_name}</strong></td>
      <td><span class="badge ${item.category === 'Dry' ? 'badge-primary' : 'badge-warning'}">${item.category}</span></td>
      <td>
        <strong style="color: ${isLow ? 'var(--danger)' : 'var(--accent)'}">${item.quantity} ${item.unit}</strong>
        ${isLow ? `<span class="badge badge-danger" style="margin-left:8px;">Low Stock!</span>` : ''}
      </td>
      <td>${item.min_threshold} ${item.unit}</td>
      <td>
        <button class="btn btn-outline" style="padding: 4px 10px; font-size: 0.8rem;" onclick="openStockModal(${item.id || 0}, '${item.item_name}', ${item.quantity})">
          ✏️ ${t('btnUpdateStock')}
        </button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function openStockModal(id, name, currentQty) {
  document.getElementById('stockItemId').value = id;
  document.getElementById('stockItemName').textContent = name;
  document.getElementById('stockQuantityInput').value = currentQty;
  const modal = document.getElementById('stockModal');
  if (modal) {
    modal.style.display = 'flex';
    modal.classList.add('active');
  }
}

function closeStockModal() {
  const modal = document.getElementById('stockModal');
  if (modal) {
    modal.style.display = 'none';
    modal.classList.remove('active');
  }
}

function saveStockUpdate() {
  const id = document.getElementById('stockItemId').value;
  const qty = document.getElementById('stockQuantityInput').value;
  
  fetch('/api/inventory/update', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ item_id: parseInt(id), quantity: parseFloat(qty) })
  })
  .then(res => res.json())
  .then(data => {
    if (data.success) {
      closeStockModal();
      fetchInventoryData();
      fetchDashboardKPIs();
    }
  });
}


// -------------------------------------------------------------
// Module 4: Meal Tasting Logs
// -------------------------------------------------------------
let tastingLogsList = [];

function fetchTastingLogs() {
  fetch('/api/tasting-logs')
    .then(res => res.json())
    .then(data => {
      if (data.success) {
        tastingLogsList = data.logs;
        renderTastingLogsTable();
      }
    });
}

let currentUploadedMealPhoto = 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=400&q=80';

function previewMealPhotoFile(e) {
  const file = e.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function(event) {
      currentUploadedMealPhoto = event.target.result;
      const img = document.getElementById('mealPhotoPreviewImg');
      if (img) img.src = currentUploadedMealPhoto;
    };
    reader.readAsDataURL(file);
  }
}

function renderTastingLogsTable() {
  const tbody = document.getElementById('tastingLogsTableBody');
  if (!tbody) return;

  tbody.innerHTML = '';
  tastingLogsList.forEach(log => {
    const isApproved = log.tasting_status === 'Approved';
    const defaultImg = 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=120&q=80';
    const photoUrl = log.meal_photo || defaultImg;
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${log.dispatch_date}</td>
      <td>
        <div style="position:relative; width:54px; height:40px; border-radius:6px; overflow:hidden; border:1px solid var(--surface-border);">
          <img src="${photoUrl}" style="width:100%; height:100%; object-fit:cover;" alt="Meal Photo">
          <span style="position:absolute; bottom:2px; right:2px; background:rgba(0,0,0,0.7); color:#fbbf24; font-size:0.6rem; padding:1px 3px; border-radius:3px;">⭐ ${log.quality_score}</span>
        </div>
      </td>
      <td><strong>${log.dish_name}</strong></td>
      <td><code>${log.batch_no}</code></td>
      <td>${log.portions_prepared}</td>
      <td>${log.cook_name}</td>
      <td>${log.headmaster_name}</td>
      <td><span class="badge ${log.temperature_c >= 65 ? 'badge-success' : 'badge-warning'}">${log.temperature_c}°C</span></td>
      <td><strong style="color:var(--warning)">⭐ ${log.quality_score} / 5.0</strong></td>
      <td><span class="badge ${isApproved ? 'badge-success' : 'badge-danger'}">${isApproved ? t('statusApproved') : t('statusRejected')}</span></td>
      <td><small>${log.headmaster_notes || '-'}</small></td>
    `;
    tbody.appendChild(tr);
  });
}

function openTastingModal() {
  const modal = document.getElementById('tastingModal');
  if (modal) {
    modal.style.display = 'flex';
    modal.classList.add('active');
  }
}

function closeTastingModal() {
  const modal = document.getElementById('tastingModal');
  if (modal) {
    modal.style.display = 'none';
    modal.classList.remove('active');
  }
}

function submitTastingLog(e) {
  e.preventDefault();
  const payload = {
    dish_name: document.getElementById('tastDish').value,
    portions_prepared: parseInt(document.getElementById('tastPortions').value),
    cook_name: document.getElementById('tastCook').value,
    headmaster_name: document.getElementById('tastHeadmaster').value,
    temperature_c: parseFloat(document.getElementById('tastTemp').value),
    quality_score: parseFloat(document.getElementById('tastScore').value),
    tasting_status: document.getElementById('tastStatus').value,
    headmaster_notes: document.getElementById('tastNotes').value,
    meal_photo: currentUploadedMealPhoto
  };

  fetch('/api/tasting-logs/add', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  })
  .then(res => res.json())
  .then(data => {
    if (data.success) {
      closeTastingModal();
      fetchTastingLogs();
      fetchDashboardKPIs();
    }
  });
}


// -------------------------------------------------------------
// Module 5: Nutritional Standards Audit (RDA)
// -------------------------------------------------------------
function fetchNutritionalAudit() {
  fetch('/api/nutritional-audit')
    .then(res => res.json())
    .then(data => {
      if (data.success) {
        renderRdaAuditUI(data.audit);
      }
    });
}

function renderRdaAuditUI(audit) {
  const p = audit.primary;
  const u = audit.upper_primary;

  // Primary
  document.getElementById('primCalBar').style.width = `${Math.min((p.calories_actual / p.calories_target) * 100, 100)}%`;
  document.getElementById('primCalText').textContent = `${p.calories_actual} kcal / Target: ${p.calories_target} kcal`;
  document.getElementById('primProtBar').style.width = `${Math.min((p.protein_actual_g / p.protein_target_g) * 100, 100)}%`;
  document.getElementById('primProtText').textContent = `${p.protein_actual_g} g / Target: ${p.protein_target_g} g`;

  // Upper Primary
  document.getElementById('upperCalBar').style.width = `${Math.min((u.calories_actual / u.calories_target) * 100, 100)}%`;
  document.getElementById('upperCalText').textContent = `${u.calories_actual} kcal / Target: ${u.calories_target} kcal`;
  document.getElementById('upperProtBar').style.width = `${Math.min((u.protein_actual_g / u.protein_target_g) * 100, 100)}%`;
  document.getElementById('upperProtText').textContent = `${u.protein_actual_g} g / Target: ${u.protein_target_g} g`;
}


// -------------------------------------------------------------
// Module 6: Feedback & Grievance Desk
// -------------------------------------------------------------
let grievancesList = [];

function fetchGrievances() {
  fetch('/api/grievances')
    .then(res => res.json())
    .then(data => {
      if (data.success) {
        grievancesList = data.grievances;
        renderGrievancesTable();
      }
    });
}

function renderGrievancesTable() {
  const tbody = document.getElementById('grievancesTableBody');
  if (!tbody) return;

  tbody.innerHTML = '';
  grievancesList.forEach(g => {
    let statusBadgeClass = 'badge-warning';
    let statusLabel = t('statusPending');
    if (g.status === 'Investigating') {
      statusBadgeClass = 'badge-primary';
      statusLabel = t('statusInvestigating');
    } else if (g.status === 'Resolved') {
      statusBadgeClass = 'badge-success';
      statusLabel = t('statusResolved');
    }

    let prioBadgeClass = 'badge-primary';
    if (g.priority === 'High') prioBadgeClass = 'badge-danger';
    else if (g.priority === 'Medium') prioBadgeClass = 'badge-warning';

    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><code>${g.ticket_code}</code></td>
      <td><strong>${g.submitter_name}</strong></td>
      <td>${g.category}</td>
      <td><span class="badge ${prioBadgeClass}">${g.priority}</span></td>
      <td>${g.description}</td>
      <td><span class="badge ${statusBadgeClass}">${statusLabel}</span></td>
      <td><small>${g.resolution_notes || '-'}</small></td>
    `;
    tbody.appendChild(tr);
  });
}

function openGrievanceModal() {
  const modal = document.getElementById('grievanceModal');
  if (modal) {
    modal.style.display = 'flex';
    modal.classList.add('active');
  }
}

function closeGrievanceModal() {
  const modal = document.getElementById('grievanceModal');
  if (modal) {
    modal.style.display = 'none';
    modal.classList.remove('active');
  }
}

function submitGrievanceForm(e) {
  e.preventDefault();
  const payload = {
    submitter_name: document.getElementById('grvName').value,
    category: document.getElementById('grvCategory').value,
    priority: document.getElementById('grvPriority').value,
    description: document.getElementById('grvDesc').value
  };

  fetch('/api/grievances/add', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  })
  .then(res => res.json())
  .then(data => {
    if (data.success) {
      closeGrievanceModal();
      fetchGrievances();
    }
  });
}


// -------------------------------------------------------------
// Module 7: AI Diet Planner & Hygiene Leaderboard
// -------------------------------------------------------------
function fetchDietAndLeaderboard() {
  fetch('/api/diet-planner')
    .then(res => res.json())
    .then(data => {
      if (data.success) renderDietCards(data.plans);
    });

  fetch('/api/hygiene-leaderboard')
    .then(res => res.json())
    .then(data => {
      if (data.success) renderLeaderboardTable(data.leaderboard);
    });
}

function renderDietCards(plans) {
  const container = document.getElementById('dietCardsContainer');
  if (!container) return;

  const dayIcons = {
    'Monday': '🍛',
    'Tuesday': '🥘',
    'Wednesday': '🥣',
    'Thursday': '🫓',
    'Friday': '🍲',
    'Saturday': '🥣',
    'Sunday': '🍛'
  };

  const dayTranslations = {
    mr: {
      'Monday': 'सोमवार',
      'Tuesday': 'मंगळवार',
      'Wednesday': 'बुधवार',
      'Thursday': 'गुरुवार',
      'Friday': 'शुक्रवार',
      'Saturday': 'शनिवार',
      'Sunday': 'रविवार'
    },
    hi: {
      'Monday': 'सोमवार',
      'Tuesday': 'मंगलवार',
      'Wednesday': 'बुधवार',
      'Thursday': 'गुरुवार',
      'Friday': 'शुक्रवार',
      'Saturday': 'शनिवार',
      'Sunday': 'रविवार'
    }
  };

  container.innerHTML = '';
  plans.forEach(p => {
    const icon = dayIcons[p.day_name] || '🍱';
    const translatedDay = (dayTranslations[currentLang] && dayTranslations[currentLang][p.day_name]) || p.day_name;
    
    const div = document.createElement('div');
    div.className = 'diet-card';
    div.style.background = 'var(--surface-bg)';
    div.style.border = '1px solid var(--surface-border)';
    div.style.borderRadius = 'var(--radius-lg)';
    div.style.padding = '20px';
    div.style.boxShadow = 'var(--shadow-lg)';
    div.style.position = 'relative';

    div.innerHTML = `
      <div class="diet-card-header" style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; padding-bottom:10px; border-bottom:1px solid var(--surface-border);">
        <div style="font-size:1.15rem; font-weight:700; color:#60a5fa;">
          ${icon} ${translatedDay}
        </div>
        <span class="badge badge-primary">Day ${p.day_order}</span>
      </div>

      <!-- Primary School Section -->
      <div style="background:rgba(15,23,42,0.4); padding:12px; border-radius:var(--radius-md); margin-bottom:12px; border:1px solid rgba(255,255,255,0.05);">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
          <small style="color:#94a3b8; font-weight:600; font-size:0.78rem;">PRIMARY (GRADES 1-5)</small>
          <div style="display:flex; gap:6px;">
            <span class="badge badge-primary" style="font-size:0.7rem;">🔥 ${p.calories_primary} kcal</span>
            <span class="badge badge-success" style="font-size:0.7rem;">💪 ${p.protein_primary}g Protein</span>
          </div>
        </div>
        <div style="font-weight:700; color:#ffffff; font-size:0.95rem;">${p.dish_primary}</div>
      </div>

      <!-- Upper Primary School Section -->
      <div style="background:rgba(15,23,42,0.4); padding:12px; border-radius:var(--radius-md); margin-bottom:12px; border:1px solid rgba(255,255,255,0.05);">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
          <small style="color:#94a3b8; font-weight:600; font-size:0.78rem;">UPPER PRIMARY (GRADES 6-8)</small>
          <div style="display:flex; gap:6px;">
            <span class="badge badge-primary" style="font-size:0.7rem;">🔥 ${p.calories_upper} kcal</span>
            <span class="badge badge-success" style="font-size:0.7rem;">💪 ${p.protein_upper}g Protein</span>
          </div>
        </div>
        <div style="font-weight:700; color:#ffffff; font-size:0.95rem;">${p.dish_upper}</div>
      </div>

      <!-- Ingredients Footer -->
      <div style="font-size:0.78rem; color:#94a3b8; padding-top:6px; border-top:1px dashed var(--surface-border);">
        <strong style="color:#a78bfa;">Key Ingredients:</strong> ${p.key_ingredients}
      </div>
    `;
    container.appendChild(div);
  });
}

function renderLeaderboardTable(leaderboard) {
  const tbody = document.getElementById('leaderboardTableBody');
  if (!tbody) return;

  tbody.innerHTML = '';
  leaderboard.forEach((item, index) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><strong>#${index + 1}</strong></td>
      <td><strong>${item.school_name}</strong></td>
      <td>${item.district}</td>
      <td><strong style="color:var(--accent)">${item.hygiene_score} / 100</strong></td>
      <td><span class="badge badge-success">⭐ ${item.badge_title}</span></td>
    `;
    tbody.appendChild(tr);
  });
}

function submitAddNewSchoolForm(e) {
  if (e && e.preventDefault) e.preventDefault();

  const schoolName = document.getElementById('newSchoolNameInput').value.trim();
  const district = document.getElementById('newSchoolDistrictInput').value.trim() || 'District';
  const studentCount = parseInt(document.getElementById('newSchoolStudentsInput').value) || 300;

  if (!schoolName) return;

  // 1. Append option directly into top header school dropdown
  const topSelect = document.getElementById('topHeaderSchoolSelect');
  if (topSelect) {
    const opt = document.createElement('option');
    opt.value = schoolName;
    opt.textContent = schoolName;
    opt.selected = true;
    topSelect.appendChild(opt);
  }

  // 2. Append option into student and inventory dropdowns if present
  ['addStudentSchool', 'addStockSchoolName', 'schoolInventoryFilter'].forEach(id => {
    const selectEl = document.getElementById(id);
    if (selectEl) {
      const opt = document.createElement('option');
      opt.value = schoolName;
      opt.textContent = schoolName;
      selectEl.appendChild(opt);
    }
  });

  // 3. Increment ACTIVE FEEDER SCHOOLS KPI counter card by 1
  const kpiEl = document.getElementById('kpiActiveSchools');
  if (kpiEl) {
    const currentVal = parseInt(kpiEl.textContent) || 8;
    kpiEl.textContent = currentVal + 1;
  }

  // 4. Append row to Active Feeder Schools Modal table
  const modalTbody = document.querySelector('#activeSchoolsModal tbody');
  if (modalTbody) {
    const rowCount = modalTbody.children.length + 1;
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><strong>${rowCount}</strong></td>
      <td><strong>${schoolName}</strong></td>
      <td>${district}</td>
      <td><strong>${studentCount}</strong></td>
      <td><span class="badge badge-success">Active / Operational</span></td>
    `;
    modalTbody.appendChild(tr);
  }

  // 5. Close modal popup cleanly
  const modal = document.getElementById('addSchoolModal');
  if (modal) modal.style.display = 'none';

  const form = document.getElementById('addSchoolForm');
  if (form) form.reset();

  // Switch active school to newly created school and trigger load
  selectedGlobalSchool = schoolName;
  loadStudents(schoolName);
  fetchDashboardKPIs(schoolName);
  fetchInventoryData(schoolName);
}

function generateOfficialAuditReport() {
  const activeSchool = selectedGlobalSchool || 'All Schools (District Cluster)';
  
  const elSchoolName = document.getElementById('rptSchoolName');
  if (elSchoolName) elSchoolName.textContent = activeSchool;

  const elCertNo = document.getElementById('rptCertNo');
  if (elCertNo) {
    const randomCert = 'MH-PMPOSHAN-' + new Date().getFullYear() + '-' + Math.floor(1000 + Math.random() * 9000);
    elCertNo.textContent = randomCert;
  }

  const elDate = document.getElementById('rptDate');
  if (elDate) {
    const today = new Date();
    elDate.textContent = today.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
  }

  const elTotalMeals = document.getElementById('rptTotalMeals');
  if (elTotalMeals) {
    const meals = document.getElementById('kpiTotalMeals') ? document.getElementById('kpiTotalMeals').textContent : '2,562';
    elTotalMeals.textContent = `${meals} Portions`;
  }

  const elAttendance = document.getElementById('rptAttendance');
  if (elAttendance) {
    const rate = document.getElementById('kpiAttendanceRate') ? document.getElementById('kpiAttendanceRate').textContent : '92.9%';
    elAttendance.textContent = `${rate} (Verified Roll Call Roster)`;
  }

  const elGrain = document.getElementById('rptGrainDemand');
  if (elGrain) {
    const grainVal = document.getElementById('lblGrainDemandText') ? document.getElementById('lblGrainDemandText').textContent : '29.80 KG';
    elGrain.textContent = `${grainVal} Allocated`;
  }

  const elDal = document.getElementById('rptDalDemand');
  if (elDal) {
    const dalVal = document.getElementById('lblDalDemandText') ? document.getElementById('lblDalDemandText').textContent : '5.96 KG';
    elDal.textContent = `${dalVal} Allocated`;
  }

  const modal = document.getElementById('auditReportModal');
  if (modal) {
    modal.style.display = 'flex';
  }
}

function toggleAlertDrawer() {
  const drawer = document.getElementById('alertDrawer');
  if (drawer) {
    drawer.style.display = drawer.style.display === 'none' ? 'block' : 'none';
  }
}

function sendEmergencySMS(schoolName, issue, itemId) {
  const toast = document.getElementById('smsNotificationToast');
  if (toast) {
    toast.textContent = `📱 Emergency SMS Dispatched to DEO for ${schoolName}!`;
    toast.style.display = 'block';
    
    setTimeout(() => {
      toast.style.display = 'none';
    }, 4000);
  }

  // Update badge count
  const badge = document.getElementById('alertBadgeCount');
  if (badge) {
    let current = parseInt(badge.textContent) || 0;
    if (current > 0) {
      current -= 1;
      badge.textContent = current;
      if (current === 0) badge.style.display = 'none';
    }
  }

  // Dim resolved item
  if (itemId) {
    const item = document.getElementById(itemId);
    if (item) {
      item.style.opacity = '0.5';
      item.style.pointerEvents = 'none';
      const btn = item.querySelector('button');
      if (btn) {
        btn.textContent = '✅ SMS Sent';
        btn.style.background = '#10b981';
      }
    }
  }
}

function filterStudentsTableLive() {
  const query = (document.getElementById('searchStudentInput').value || '').toLowerCase().trim();
  const rows = document.querySelectorAll('#studentsTableBody tr');

  rows.forEach(row => {
    const text = row.textContent.toLowerCase();
    if (!query || text.includes(query)) {
      row.style.display = '';
    } else {
      row.style.display = 'none';
    }
  });
}

function filterInventoryTableLive() {
  const query = (document.getElementById('searchInventoryInput').value || '').toLowerCase().trim();
  const rows = document.querySelectorAll('#inventoryTableBody tr');

  rows.forEach(row => {
    const text = row.textContent.toLowerCase();
    if (!query || text.includes(query)) {
      row.style.display = '';
    } else {
      row.style.display = 'none';
    }
  });
}

// Register PWA Service Worker for Offline Execution
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then(reg => console.log('✅ PWA Service Worker registered:', reg.scope))
      .catch(err => console.log('❌ PWA Service Worker registration error:', err));
  });
}

function triggerPwaInfoModal() {
  alert("⚡ Progressive Web App (PWA) Mode Active!\n\n• Offline Capability: Works in rural schools without active internet.\n• Installable App: Can be installed directly to Desktop/Mobile home screen via Chrome/Edge ('Install App' icon in browser URL bar).\n• Pre-cached Assets: Stylesheets, JavaScript, and database REST endpoints are cached via sw.js.");
}
