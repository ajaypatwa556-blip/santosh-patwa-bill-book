/* ==========================================================================
   SANTOSH PATWA CLOTH STORES AND BOOT HOUSE — Bill Book & Udhaar Khata App
   Offline-first Vanilla JS with localStorage persistence & WhatsApp billing
   ========================================================================== */

(() => {
  "use strict";

  const STORAGE_KEYS = {
    settings: "sp_billbook_settings_v1",
    bills: "sp_billbook_bills_v1",
    catalog: "sp_billbook_catalog_v1",
    seq: "sp_billbook_seq_v1",
    lang: "sp_billbook_lang_v1",
  };

  const CATEGORIES = [
    "Saree",
    "Suit / Salwar",
    "Shirt",
    "T-Shirt",
    "Pant / Trouser",
    "Jeans",
    "Kurta / Pajama",
    "Kids Wear",
    "Dhoti / Gamcha / Shawl",
    "School Uniform",
    "Innerwear / Hosiery",
    "Cloth / Fabric (Meter)",
    "Formal Shoes / Boots",
    "Sports Shoes",
    "Sandals",
    "Slippers / Chappal",
    "Socks / Belt / Cap",
    "Other",
  ];

  const DEFAULT_SETTINGS = {
    shopName: "SANTOSH PATWA CLOTH STORES AND BOOT HOUSE",
    location: "Damru",
    phone: "8120326868",
    tagline: "Cloth Store & Footwear",
    upiId: "",
    gstin: "",
    prefix: "SP-",
    terms: "Exchange valid within 7 days with original bill & tags. Used or washed items cannot be returned. Thank you — Visit again!",
  };

  const DEFAULT_CATALOG = [
    { id: "c1", category: "Saree", name: "Cotton Printed Saree", size: "Free Size", unit: "Pcs", rate: 650 },
    { id: "c2", category: "Shirt", name: "Cotton Casual Shirt", size: "L", unit: "Pcs", rate: 550 },
    { id: "c3", category: "Jeans", name: "Denim Jeans", size: "32", unit: "Pcs", rate: 950 },
    { id: "c4", category: "Suit / Salwar", name: "Ladies 3-Piece Suit", size: "Free Size", unit: "Set", rate: 850 },
    { id: "c5", category: "Kurta / Pajama", name: "Festival Kurta Set", size: "XL", unit: "Set", rate: 1100 },
    { id: "c6", category: "Formal Shoes / Boots", name: "Leather Formal Shoes", size: "8", unit: "Pair", rate: 1200 },
    { id: "c7", category: "Sports Shoes", name: "Running Sports Shoes", size: "9", unit: "Pair", rate: 899 },
    { id: "c8", category: "Slippers / Chappal", name: "Daily Wear Chappal", size: "8", unit: "Pair", rate: 250 },
    { id: "c9", category: "Kids Wear", name: "Kids Party Dress", size: "M", unit: "Set", rate: 600 },
    { id: "c10", category: "Cloth / Fabric (Meter)", name: "Shirting Cloth", size: "Cotton", unit: "Meter", rate: 180 },
  ];

  const I18N = {
    en: {
      exportCsv: "Export",
      tabNewBill: "New Bill",
      tabHistory: "Bills & Khata",
      tabCustomers: "Udhaar Customers",
      tabSettings: "Items & Settings",
      createBillHeading: "Create Customer Bill",
      clearForm: "Clear / New",
      billCustomerInfo: "1. Bill & Customer Details",
      setNow: "Set Current Time",
      lblBillNo: "Bill No.",
      lblDateTime: "Date & Time",
      lblCustName: "Customer Name",
      lblCustPhone: "WhatsApp / Mobile No.",
      lblCustLocation: "Customer Location / Village",
      itemsSection: "2. Clothing & Footwear Items",
      quickTapHint: "Tap quick items below or add row",
      colType: "Category / Type",
      colProduct: "Product Name",
      colSize: "Size / Color",
      colQty: "Qty",
      colUnit: "Unit",
      colRate: "Rate (₹)",
      colTotal: "Total",
      addProductBtn: "Add Product Row",
      totalItemsLabel: "Items",
      totalPiecesLabel: "Total Pcs/Pairs",
      paymentSection: "3. Total & Payment Mode",
      modeCash: "Cash",
      modeCashSub: "Nagad / Full Paid",
      modeUpi: "Online / UPI",
      modeUpiSub: "PhonePe / GPay",
      modeCredit: "Credit / Udhaar",
      modeCreditSub: "Bakaya / Khata",
      lblPaidNow: "Paid Now / Advance (₹)",
      lblDueDate: "Payment Due Date",
      lblNote: "Bill Note / Remark (optional)",
      includeReminder: "Include polite payment reminder on WhatsApp",
      lblSubtotal: "Subtotal",
      lblDiscount: "Discount",
      lblGst: "GST (Optional)",
      lblRoundOff: "Round Off",
      lblGrandTotal: "Grand Total",
      lblReceived: "Paid / Received",
      lblBalanceDue: "Balance Due (Bakaya)",
      saveAndWhatsapp: "Save & Send on WhatsApp",
      saveBill: "Save Bill",
      saveAndPrint: "Save & Print",
      livePreviewHeading: "Live Bill Preview",
      copyWaText: "Copy WhatsApp Text",
      previewWaMsg: "Preview Message",
      statTodaySale: "Today's Sales",
      statCashCollected: "Cash / UPI Collected",
      statCashSub: "Total received payments",
      statPendingDue: "Pending Udhaar (Due)",
      statTotalBills: "Total Sales (All)",
      historyHeading: "Saved Bills & Udhaar Register",
      downloadExcelCsv: "Download CSV (Excel)",
      filterAll: "All",
      filterCash: "Cash",
      filterCredit: "Credit",
      filterDue: "Pending Due",
      colBillDate: "Bill No / Date",
      colCustomer: "Customer & Location",
      colSummary: "Items",
      colStatus: "Mode / Status",
      colAmount: "Total",
      colDue: "Due",
      colActions: "Actions",
      noBillsTitle: "No bills found",
      noBillsDesc: "Create your first bill or adjust the search/filter.",
      customersHeading: "Customer Udhaar Khata (Party-wise Balance)",
      customersHint: "Combined due across all unpaid bills per customer",
      onlyDueChk: "Show pending balance only",
      colLocation: "Location",
      colBillsCount: "Bills",
      colTotalBilled: "Total Billed",
      colTotalPaid: "Paid",
      colPendingUdhaar: "Pending Udhaar",
      noCustomersDue: "No pending udhaar balances",
      noCustomersDueDesc: "All customers are cleared! Uncheck the filter to see everyone.",
      shopSettingsHeading: "Shop Details & Bill Footer",
      lblShopName: "Shop Name",
      lblShopLocation: "Location / Address",
      lblShopPhone: "Shop Mobile / WhatsApp",
      lblShopTagline: "Tagline",
      lblShopUpi: "UPI ID (for payment reminder)",
      lblShopGstin: "GSTIN (optional)",
      lblBillPrefix: "Bill No. Prefix",
      lblTerms: "Exchange / Return Policy & Footer Note",
      saveSettings: "Save Shop Settings",
      backupSection: "Data Backup & Restore",
      backupJson: "Download JSON Backup",
      restoreJson: "Restore JSON Backup",
      clearAllBills: "Clear All Bills",
      catalogHeading: "Quick-Add Product Catalog",
      catalogDesc: "Save frequently sold clothing & footwear items for 1-tap billing.",
      addToCatalog: "+ Add Item",
      lblRecipientPhone: "Customer WhatsApp Number",
      copyMsg: "Copy Text",
      openWhatsapp: "Open WhatsApp & Send",
    },
    hi: {
      exportCsv: "एक्सपोर्ट",
      tabNewBill: "नया बिल",
      tabHistory: "बिल और खाता",
      tabCustomers: "उधार ग्राहक",
      tabSettings: "सामान / सेटिंग्स",
      createBillHeading: "ग्राहक बिल बनाएं",
      clearForm: "नया / साफ़ करें",
      billCustomerInfo: "1. बिल और ग्राहक जानकारी",
      setNow: "अभी का समय",
      lblBillNo: "बिल नंबर",
      lblDateTime: "तारीख और समय",
      lblCustName: "ग्राहक का नाम",
      lblCustPhone: "व्हाट्सऐप / मोबाइल नंबर",
      lblCustLocation: "पता / गांव / मोहल्ला",
      itemsSection: "2. कपड़ा और जूता-चप्पल विवरण",
      quickTapHint: "नीचे से तुरंत जोड़ें या नई पंक्ति जोड़ें",
      colType: "प्रकार / कैटेगरी",
      colProduct: "सामान का नाम",
      colSize: "साइज़ / रंग",
      colQty: "मात्रा",
      colUnit: "यूनिट",
      colRate: "रेट (₹)",
      colTotal: "कुल",
      addProductBtn: "और सामान जोड़ें",
      totalItemsLabel: "आइटम",
      totalPiecesLabel: "कुल पीस/जोड़ी",
      paymentSection: "3. कुल रकम और भुगतान प्रकार",
      modeCash: "नगद (Cash)",
      modeCashSub: "पूरा भुगतान प्राप्त",
      modeUpi: "ऑनलाइन / UPI",
      modeUpiSub: "PhonePe / GPay",
      modeCredit: "उधार (Credit)",
      modeCreditSub: "बकाया / खाता",
      lblPaidNow: "अभी जमा / एडवांस (₹)",
      lblDueDate: "भुगतान की तारीख",
      lblNote: "बिल नोट / टिप्पणी (वैकल्पिक)",
      includeReminder: "WhatsApp बिल में पेमेंट रिमाइंडर जोड़ें",
      lblSubtotal: "उप-योग (Subtotal)",
      lblDiscount: "छूट (Discount)",
      lblGst: "GST (वैकल्पिक)",
      lblRoundOff: "राउंड ऑफ",
      lblGrandTotal: "कुल बिल राशि",
      lblReceived: "प्राप्त राशि (जमा)",
      lblBalanceDue: "बाकी / बकाया (Udhaar)",
      saveAndWhatsapp: "सेव करें और WhatsApp पर भेजें",
      saveBill: "बिल सेव करें",
      saveAndPrint: "सेव और प्रिंट करें",
      livePreviewHeading: "लाइव बिल प्रीव्यू",
      copyWaText: "WhatsApp टेक्स्ट कॉपी",
      previewWaMsg: "मैसेज देखें",
      statTodaySale: "आज की बिक्री",
      statCashCollected: "जमा / प्राप्त राशि",
      statCashSub: "कुल नगद + UPI वसूली",
      statPendingDue: "बाकी उधार (बकाया)",
      statTotalBills: "कुल बिक्री (सभी)",
      historyHeading: "सेव किए गए बिल और उधार रजिस्टर",
      downloadExcelCsv: "CSV (Excel) डाउनलोड",
      filterAll: "सभी",
      filterCash: "नगद",
      filterCredit: "उधार",
      filterDue: "बकाया वाले",
      colBillDate: "बिल नं. / तारीख",
      colCustomer: "ग्राहक और पता",
      colSummary: "सामान",
      colStatus: "प्रकार / स्थिति",
      colAmount: "कुल",
      colDue: "बकाया",
      colActions: "कार्रवाई",
      noBillsTitle: "कोई बिल नहीं मिला",
      noBillsDesc: "नया बिल बनाएं या फ़िल्टर बदलकर देखें।",
      customersHeading: "ग्राहक-वार उधार खाता",
      customersHint: "हर ग्राहक के सभी बकाया बिलों का कुल योग",
      onlyDueChk: "केवल बकाया वाले ग्राहक दिखाएं",
      colLocation: "स्थान",
      colBillsCount: "बिल",
      colTotalBilled: "कुल बिल",
      colTotalPaid: "जमा",
      colPendingUdhaar: "बाकी उधार",
      noCustomersDue: "किसी पर उधार बकाया नहीं है",
      noCustomersDueDesc: "सभी ग्राहकों का हिसाब क्लियर है।",
      shopSettingsHeading: "दुकान विवरण और बिल फुटर",
      lblShopName: "दुकान का नाम",
      lblShopLocation: "दुकान का पता / स्थान",
      lblShopPhone: "दुकान का मोबाइल / WhatsApp",
      lblShopTagline: "टैगलाइन",
      lblShopUpi: "UPI ID (पेमेंट रिमाइंडर हेतु)",
      lblShopGstin: "GSTIN (वैकल्पिक)",
      lblBillPrefix: "बिल नंबर प्रीफिक्स",
      lblTerms: "एक्सचेंज / वापसी नियम और धन्यवाद संदेश",
      saveSettings: "सेटिंग्स सेव करें",
      backupSection: "डेटा बैकअप और रीस्टोर",
      backupJson: "JSON बैकअप डाउनलोड",
      restoreJson: "JSON बैकअप रीस्टोर",
      clearAllBills: "सभी बिल मिटाएं",
      catalogHeading: "त्वरित सामान सूची (कैटलॉग)",
      catalogDesc: "बार-बार बिकने वाले कपड़े और जूते-चप्पल यहाँ सेव करें।",
      addToCatalog: "+ जोड़ें",
      lblRecipientPhone: "ग्राहक का WhatsApp नंबर",
      copyMsg: "टेक्स्ट कॉपी करें",
      openWhatsapp: "WhatsApp खोलें और भेजें",
    },
  };

  // ---------- Application State ----------
  let settings = loadJson(STORAGE_KEYS.settings, DEFAULT_SETTINGS);
  let catalog = loadJson(STORAGE_KEYS.catalog, DEFAULT_CATALOG);
  let bills = loadJson(STORAGE_KEYS.bills, null);
  let seq = Number(localStorage.getItem(STORAGE_KEYS.seq) || "0");
  let lang = localStorage.getItem(STORAGE_KEYS.lang) || "en";

  if (!bills) {
    bills = createSampleBills();
    seq = 3;
    saveAll();
  }

  let currentItems = [];
  let paymentMode = "Cash";
  let livePreviewThermal = false;
  let activeHistoryFilter = "all";
  let currentWaContext = { mode: "bill", bill: null, customer: null, template: "polite" };
  let activeViewBill = null;
  let activePayBillId = null;

  // ---------- Helpers ----------
  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveAll() {
    localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings));
    localStorage.setItem(STORAGE_KEYS.catalog, JSON.stringify(catalog));
    localStorage.setItem(STORAGE_KEYS.bills, JSON.stringify(bills));
    localStorage.setItem(STORAGE_KEYS.seq, String(seq));
    localStorage.setItem(STORAGE_KEYS.lang, lang);
  }

  function createSampleBills() {
    const now = new Date();
    const fmtIsoLocal = (date) => {
      const pad = (n) => String(n).padStart(2, "0");
      return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
    };
    const dateOnly = (offsetDays) => {
      const d = new Date(now);
      d.setDate(d.getDate() + offsetDays);
      return d.toISOString().slice(0, 10);
    };
    const d1 = new Date(now.getTime() - 2 * 60 * 60 * 1000);
    const d2 = new Date(now.getTime() - 26 * 60 * 60 * 1000);
    const d3 = new Date(now.getTime() - 5 * 24 * 60 * 60 * 1000);

    return [
      {
        id: "demo-1",
        billNo: "SP-0001",
        dateTime: fmtIsoLocal(d1),
        customerName: "Ramesh Verma",
        customerPhone: "9826100001",
        customerLocation: "Damru",
        items: [
          { category: "Shirt", name: "Cotton Casual Shirt", size: "L", qty: 2, unit: "Pcs", rate: 550 },
          { category: "Formal Shoes / Boots", name: "Leather Formal Shoes", size: "8", qty: 1, unit: "Pair", rate: 1200 },
        ],
        subtotal: 2300,
        discountValue: 100,
        discountType: "flat",
        discountAmount: 100,
        gstRate: 0,
        gstAmount: 0,
        roundOff: 0,
        grandTotal: 2200,
        paymentMode: "Cash",
        paidAmount: 2200,
        dueAmount: 0,
        dueDate: "",
        note: "Demo Cash Bill",
        payments: [{ date: fmtIsoLocal(d1), amount: 2200, mode: "Cash", note: "Full cash at counter" }],
      },
      {
        id: "demo-2",
        billNo: "SP-0002",
        dateTime: fmtIsoLocal(d2),
        customerName: "Sunita Devi",
        customerPhone: "9826100002",
        customerLocation: "Main Market, Damru",
        items: [
          { category: "Saree", name: "Banarasi Silk Saree", size: "Free Size", qty: 2, unit: "Pcs", rate: 1250 },
          { category: "Suit / Salwar", name: "Ladies 3-Piece Suit", size: "M", qty: 1, unit: "Set", rate: 850 },
          { category: "Slippers / Chappal", name: "Fancy Sandal", size: "7", qty: 1, unit: "Pair", rate: 450 },
        ],
        subtotal: 3800,
        discountValue: 0,
        discountType: "flat",
        discountAmount: 0,
        gstRate: 0,
        gstAmount: 0,
        roundOff: 0,
        grandTotal: 3800,
        paymentMode: "Credit",
        paidAmount: 1500,
        dueAmount: 2300,
        dueDate: dateOnly(7),
        note: "Demo Partial Udhaar",
        payments: [{ date: fmtIsoLocal(d2), amount: 1500, mode: "UPI", note: "Advance paid" }],
      },
      {
        id: "demo-3",
        billNo: "SP-0003",
        dateTime: fmtIsoLocal(d3),
        customerName: "Mahesh Patel",
        customerPhone: "9826100003",
        customerLocation: "Bus Stand Road, Damru",
        items: [
          { category: "Kurta / Pajama", name: "Festival Kurta Set", size: "XL", qty: 1, unit: "Set", rate: 1100 },
          { category: "Sports Shoes", name: "Running Sports Shoes", size: "9", qty: 1, unit: "Pair", rate: 900 },
        ],
        subtotal: 2000,
        discountValue: 0,
        discountType: "flat",
        discountAmount: 0,
        gstRate: 0,
        gstAmount: 0,
        roundOff: 0,
        grandTotal: 2000,
        paymentMode: "Credit",
        paidAmount: 0,
        dueAmount: 2000,
        dueDate: dateOnly(-1),
        note: "Demo Overdue Udhaar",
        payments: [],
      },
    ];
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatINR(num, decimals = 0) {
    const n = Number(num) || 0;
    return "₹" + n.toLocaleString("en-IN", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });
  }

  function getNowLocalDateTime() {
    const now = new Date();
    const pad = (n) => String(n).padStart(2, "0");
    return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}T${pad(now.getHours())}:${pad(now.getMinutes())}`;
  }

  function formatDisplayDateTime(iso) {
    if (!iso) return "-";
    const d = new Date(iso);
    if (isNaN(d.getTime())) return iso;
    return d.toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  }

  function formatDisplayDate(dateStr) {
    if (!dateStr) return "";
    const d = new Date(dateStr + "T00:00:00");
    if (isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
  }

  function nextBillNo() {
    const num = seq + 1;
    return `${settings.prefix || "SP-"}${String(num).padStart(4, "0")}`;
  }

  function cleanPhone(raw) {
    const digits = String(raw || "").replace(/\D/g, "");
    return digits.length > 10 && digits.startsWith("91") ? digits.slice(2, 12) : digits.slice(0, 10);
  }

  function isOverdue(bill) {
    if (!bill.dueAmount || bill.dueAmount <= 0 || !bill.dueDate) return false;
    const today = new Date().toISOString().slice(0, 10);
    return bill.dueDate < today;
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function getEl(id) {
    return document.getElementById(id);
  }

  // ---------- I18N ----------
  function applyLanguage() {
    const dict = I18N[lang] || I18N.en;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });
    getEl("langEnBtn").classList.toggle("active", lang === "en");
    getEl("langHiBtn").classList.toggle("active", lang === "hi");
    renderLivePreview();
  }

  // ---------- Shop Header & Settings ----------
  function renderShopHeader() {
    getEl("headerShopName").textContent = settings.shopName;
    getEl("headerShopLocation").textContent = settings.location;
    getEl("headerShopTagline").textContent = settings.tagline || "";
    const phoneLink = getEl("headerShopPhoneLink");
    phoneLink.textContent = settings.phone;
    phoneLink.href = `tel:+91${cleanPhone(settings.phone)}`;
    document.title = `${settings.shopName} — Bill Book & Udhaar Khata`;
  }

  function populateSettingsForm() {
    getEl("setShopName").value = settings.shopName;
    getEl("setShopLocation").value = settings.location;
    getEl("setShopPhone").value = settings.phone;
    getEl("setShopTagline").value = settings.tagline || "";
    getEl("setShopUpi").value = settings.upiId || "";
    getEl("setShopGstin").value = settings.gstin || "";
    getEl("setBillPrefix").value = settings.prefix || "SP-";
    getEl("setTerms").value = settings.terms || "";
  }

  function populateCategorySelect(sel, selected = "") {
    sel.innerHTML = CATEGORIES.map(
      (cat) => `<option value="${escapeHtml(cat)}" ${cat === selected ? "selected" : ""}>${escapeHtml(cat)}</option>`
    ).join("");
  }

  // ---------- Catalog ----------
  function renderQuickChips() {
    const wrap = getEl("quickAddChips");
    wrap.innerHTML = catalog
      .map(
        (item) =>
          `<button type="button" class="chip" data-cat-id="${escapeHtml(item.id)}" title="${escapeHtml(item.category)} · ${formatINR(item.rate)}">+ ${escapeHtml(item.name)} <span style="opacity:.65">${formatINR(item.rate)}</span></button>`
      )
      .join("");
  }

  function renderCatalogList() {
    const wrap = getEl("catalogList");
    if (!catalog.length) {
      wrap.innerHTML = `<p class="cell-sub">No saved catalog items yet.</p>`;
      return;
    }
    wrap.innerHTML = catalog
      .map(
        (item) => `
      <div class="catalog-item">
        <div>
          <div class="catalog-name">${escapeHtml(item.name)}</div>
          <div class="catalog-meta">${escapeHtml(item.category)} · ${escapeHtml(item.size || "-")} · ${formatINR(item.rate)} / ${escapeHtml(item.unit)}</div>
        </div>
        <button type="button" class="row-del-btn" data-del-cat="${escapeHtml(item.id)}" title="Remove item">&times;</button>
      </div>`
      )
      .join("");
  }

  // ---------- New Bill Line Items ----------
  function createEmptyItem() {
    return { category: "Shirt", name: "", size: "", qty: 1, unit: "Pcs", rate: 0 };
  }

  function renderItemsTable() {
    const tbody = getEl("itemsTableBody");
    tbody.innerHTML = currentItems
      .map((item, idx) => {
        const lineTotal = (Number(item.qty) || 0) * (Number(item.rate) || 0);
        return `
      <tr data-row-idx="${idx}">
        <td>
          <select class="item-category" aria-label="Category">
            ${CATEGORIES.map(
              (c) => `<option value="${escapeHtml(c)}" ${c === item.category ? "selected" : ""}>${escapeHtml(c)}</option>`
            ).join("")}
          </select>
        </td>
        <td>
          <input type="text" class="item-name" value="${escapeHtml(item.name)}" placeholder="Item description" aria-label="Product name" />
        </td>
        <td>
          <input type="text" class="item-size" list="sizeSuggestions" value="${escapeHtml(item.size)}" placeholder="L / 8 / Free" aria-label="Size or color" />
        </td>
        <td class="num">
          <input type="number" class="item-qty tabular" min="0" step="any" value="${item.qty}" aria-label="Quantity" />
        </td>
        <td>
          <select class="item-unit" aria-label="Unit">
            ${["Pcs", "Pair", "Set", "Meter"]
              .map((u) => `<option value="${u}" ${u === item.unit ? "selected" : ""}>${u}</option>`)
              .join("")}
          </select>
        </td>
        <td class="num">
          <input type="number" class="item-rate tabular" min="0" step="any" value="${item.rate || ""}" placeholder="0" aria-label="Rate" />
        </td>
        <td class="num line-total tabular">${formatINR(lineTotal, lineTotal % 1 ? 2 : 0)}</td>
        <td class="num">
          <button type="button" class="row-del-btn" data-remove-row="${idx}" title="Remove row">&times;</button>
        </td>
      </tr>`;
      })
      .join("");
    recalculateTotals();
  }

  function calculateBillMetrics(items, discountVal, discountType, gstRate, roundOffEnabled, mode, paidInput) {
    const validItems = items.filter((it) => (it.name && it.name.trim()) || (Number(it.rate) > 0 && Number(it.qty) > 0));
    const subtotal = items.reduce((sum, it) => sum + (Number(it.qty) || 0) * (Number(it.rate) || 0), 0);
    const totalPieces = items.reduce((sum, it) => {
      const hasContent = (it.name && it.name.trim()) || Number(it.rate) > 0;
      return sum + (hasContent ? Number(it.qty) || 0 : 0);
    }, 0);

    let discountAmount = 0;
    const dVal = Math.max(0, Number(discountVal) || 0);
    if (discountType === "percent") {
      discountAmount = subtotal * (Math.min(100, dVal) / 100);
    } else {
      discountAmount = Math.min(subtotal, dVal);
    }

    const taxable = Math.max(0, subtotal - discountAmount);
    const gRate = Math.max(0, Number(gstRate) || 0);
    const gstAmount = taxable * (gRate / 100);
    const rawGrand = taxable + gstAmount;
    const grandTotal = roundOffEnabled ? Math.round(rawGrand) : Number(rawGrand.toFixed(2));
    const roundOff = Number((grandTotal - rawGrand).toFixed(2));

    let paidAmount = grandTotal;
    let dueAmount = 0;
    if (mode === "Credit") {
      paidAmount = Math.min(grandTotal, Math.max(0, Number(paidInput) || 0));
      dueAmount = Number(Math.max(0, grandTotal - paidAmount).toFixed(2));
    }

    return {
      validItems,
      totalItemsCount: validItems.length,
      totalPieces: Number(totalPieces.toFixed(2)),
      subtotal: Number(subtotal.toFixed(2)),
      discountAmount: Number(discountAmount.toFixed(2)),
      gstRate: gRate,
      gstAmount: Number(gstAmount.toFixed(2)),
      roundOff,
      grandTotal,
      paidAmount: Number(paidAmount.toFixed(2)),
      dueAmount,
    };
  }

  function buildDraftBill() {
    const discountValue = Number(getEl("discountValue").value) || 0;
    const discountType = getEl("discountType").value;
    const gstRate = Number(getEl("gstRate").value) || 0;
    const roundOffEnabled = getEl("roundOffChk").checked;
    const paidInput = Number(getEl("paidAmount").value) || 0;

    const m = calculateBillMetrics(
      currentItems,
      discountValue,
      discountType,
      gstRate,
      roundOffEnabled,
      paymentMode,
      paidInput
    );

    return {
      id: "draft",
      billNo: getEl("billNo").value.trim() || nextBillNo(),
      dateTime: getEl("billDateTime").value || getNowLocalDateTime(),
      customerName: getEl("custName").value.trim(),
      customerPhone: cleanPhone(getEl("custPhone").value),
      customerLocation: getEl("custLocation").value.trim(),
      items: currentItems
        .filter((it) => (it.name && it.name.trim()) || Number(it.rate) > 0)
        .map((it) => ({
          category: it.category,
          name: it.name.trim() || it.category,
          size: it.size.trim(),
          qty: Number(it.qty) || 0,
          unit: it.unit || "Pcs",
          rate: Number(it.rate) || 0,
        })),
      subtotal: m.subtotal,
      discountValue,
      discountType,
      discountAmount: m.discountAmount,
      gstRate: m.gstRate,
      gstAmount: m.gstAmount,
      roundOff: m.roundOff,
      grandTotal: m.grandTotal,
      paymentMode,
      paidAmount: m.paidAmount,
      dueAmount: m.dueAmount,
      dueDate: paymentMode === "Credit" ? getEl("dueDate").value : "",
      note: getEl("billNote").value.trim(),
      payments:
        m.paidAmount > 0
          ? [{ date: getEl("billDateTime").value || getNowLocalDateTime(), amount: m.paidAmount, mode: paymentMode === "Credit" ? "Cash" : paymentMode, note: "At billing" }]
          : [],
    };
  }

  function recalculateTotals() {
    const discountValue = Number(getEl("discountValue").value) || 0;
    const discountType = getEl("discountType").value;
    const gstRate = Number(getEl("gstRate").value) || 0;
    const roundOffEnabled = getEl("roundOffChk").checked;
    const paidInput = Number(getEl("paidAmount").value) || 0;

    const m = calculateBillMetrics(
      currentItems,
      discountValue,
      discountType,
      gstRate,
      roundOffEnabled,
      paymentMode,
      paidInput
    );

    getEl("statItemsCount").textContent = m.totalItemsCount;
    getEl("statPiecesCount").textContent = m.totalPieces;
    getEl("sumSubtotal").textContent = formatINR(m.subtotal, 2);
    getEl("sumGstAmt").textContent = formatINR(m.gstAmount, 2);
    getEl("sumRoundOff").textContent = (m.roundOff >= 0 ? "+" : "") + formatINR(m.roundOff, 2);
    getEl("sumGrandTotal").textContent = formatINR(m.grandTotal, m.grandTotal % 1 ? 2 : 0);
    getEl("sumPaidAmt").textContent = formatINR(m.paidAmount, m.paidAmount % 1 ? 2 : 0);
    getEl("sumDueAmt").textContent = formatINR(m.dueAmount, m.dueAmount % 1 ? 2 : 0);

    const dueRow = getEl("sumDueRow");
    dueRow.style.display = m.dueAmount > 0 ? "flex" : "none";

    renderLivePreview();
  }

  function renderReceiptHTML(bill, thermal = false) {
    const totalPcs = (bill.items || []).reduce((s, it) => s + (Number(it.qty) || 0), 0);
    const statusClass = bill.dueAmount > 0 ? "credit" : bill.paymentMode === "UPI" ? "upi" : "cash";
    const statusLabel =
      bill.dueAmount > 0
        ? bill.paidAmount > 0
          ? "PARTIAL CREDIT / UDHAAR"
          : "CREDIT / UDHAAR"
        : bill.paymentMode === "UPI"
        ? "PAID — ONLINE / UPI"
        : "PAID — CASH";

    const rowsHtml =
      bill.items && bill.items.length
        ? bill.items
            .map(
              (it) => `
          <tr>
            <td>
              <strong>${escapeHtml(it.name)}</strong>
              <div style="font-size:0.7rem;color:#62564c;">${escapeHtml(it.category)}${it.size ? ` · Size: ${escapeHtml(it.size)}` : ""}</div>
            </td>
            <td class="num">${it.qty} ${escapeHtml(it.unit)}</td>
            <td class="num">${formatINR(it.rate, 0)}</td>
            <td class="num"><strong>${formatINR((Number(it.qty) || 0) * (Number(it.rate) || 0), 0)}</strong></td>
          </tr>`
            )
            .join("")
        : `<tr><td colspan="4" style="text-align:center;color:#8c7d6e;padding:10px 0;">Add items to preview bill</td></tr>`;

    return `
      <div class="receipt-paper ${thermal ? "thermal" : ""}">
        <div class="receipt-head">
          <div class="receipt-shop">${escapeHtml(settings.shopName)}</div>
          <div class="receipt-sub">${escapeHtml(settings.location)} · Ph: ${escapeHtml(settings.phone)}</div>
          ${settings.gstin ? `<div class="receipt-sub">GSTIN: ${escapeHtml(settings.gstin)}</div>` : ""}
          <span class="receipt-pill-tag">${bill.gstRate > 0 ? "TAX INVOICE" : "RETAIL CASH / CREDIT MEMO"}</span>
        </div>

        <div class="receipt-meta-grid">
          <div><strong>Bill No:</strong> ${escapeHtml(bill.billNo)}</div>
          <div class="right"><strong>Date:</strong> ${escapeHtml(formatDisplayDateTime(bill.dateTime))}</div>
          <div><strong>Customer:</strong> ${escapeHtml(bill.customerName || "Walk-in Customer")}</div>
          <div class="right"><strong>Ph:</strong> ${escapeHtml(bill.customerPhone || "-")}</div>
          ${bill.customerLocation ? `<div style="grid-column:span 2;"><strong>Location:</strong> ${escapeHtml(bill.customerLocation)}</div>` : ""}
        </div>

        <table class="receipt-items">
          <thead>
            <tr>
              <th>Item</th>
              <th class="num">Qty</th>
              <th class="num">Rate</th>
              <th class="num">Amt</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>

        <div class="receipt-totals tabular">
          <div class="row"><span>Total Pcs / Pairs</span><span>${totalPcs}</span></div>
          <div class="row"><span>Subtotal</span><span>${formatINR(bill.subtotal, 2)}</span></div>
          ${bill.discountAmount > 0 ? `<div class="row"><span>Discount${bill.discountType === "percent" ? ` (${bill.discountValue}%)` : ""}</span><span>-${formatINR(bill.discountAmount, 2)}</span></div>` : ""}
          ${bill.gstRate > 0 ? `<div class="row"><span>GST (${bill.gstRate}%)</span><span>+${formatINR(bill.gstAmount, 2)}</span></div>` : ""}
          ${bill.roundOff ? `<div class="row"><span>Round Off</span><span>${bill.roundOff > 0 ? "+" : ""}${formatINR(bill.roundOff, 2)}</span></div>` : ""}
          <div class="row grand"><span>GRAND TOTAL</span><span>${formatINR(bill.grandTotal, bill.grandTotal % 1 ? 2 : 0)}</span></div>
          <div class="row"><span>Paid / Received</span><span>${formatINR(bill.paidAmount, bill.paidAmount % 1 ? 2 : 0)}</span></div>
          ${bill.dueAmount > 0 ? `<div class="row" style="color:#b45309;font-weight:800;"><span>BALANCE DUE (BAKAYA)</span><span>${formatINR(bill.dueAmount, bill.dueAmount % 1 ? 2 : 0)}</span></div>` : ""}
          ${bill.dueDate && bill.dueAmount > 0 ? `<div class="row" style="font-size:0.74rem;color:#7a4d19;"><span>Due Date</span><span>${escapeHtml(formatDisplayDate(bill.dueDate))}</span></div>` : ""}
        </div>

        <div class="receipt-status-box ${statusClass}">
          <span>${statusLabel}</span>
          <span>${bill.dueAmount > 0 ? `Due: ${formatINR(bill.dueAmount)}` : "Settled"}</span>
        </div>

        ${bill.note ? `<div style="margin-top:8px;font-size:0.74rem;color:#4f443a;"><strong>Note:</strong> ${escapeHtml(bill.note)}</div>` : ""}

        <div class="receipt-footer">
          ${settings.upiId && bill.dueAmount > 0 ? `<div style="margin-bottom:4px;font-weight:700;color:#2e241d;">UPI Pay: ${escapeHtml(settings.upiId)}</div>` : ""}
          <div>${escapeHtml(settings.terms)}</div>
        </div>
      </div>
    `;
  }

  function renderLivePreview() {
    const draft = buildDraftBill();
    getEl("liveReceiptContainer").innerHTML = renderReceiptHTML(draft, livePreviewThermal);
  }

  // ---------- WhatsApp Message Builders ----------
  function buildBillWhatsAppText(bill, includeReminder = true) {
    const isHi = lang === "hi";
    const lines = [];
    lines.push(`*${settings.shopName}*`);
    lines.push(`📍 ${settings.location} | 📞 ${settings.phone}`);
    if (settings.gstin) lines.push(`GSTIN: ${settings.gstin}`);
    lines.push(`━━━━━━━━━━━━━━━━━━━━`);
    lines.push(isHi ? `🧾 *बिल नं.:* ${bill.billNo}` : `🧾 *Bill No:* ${bill.billNo}`);
    lines.push(isHi ? `📅 *तारीख:* ${formatDisplayDateTime(bill.dateTime)}` : `📅 *Date:* ${formatDisplayDateTime(bill.dateTime)}`);
    lines.push(isHi ? `👤 *ग्राहक:* ${bill.customerName || "Customer"}` : `👤 *Customer:* ${bill.customerName || "Customer"}`);
    if (bill.customerLocation) lines.push(isHi ? `🏠 *स्थान:* ${bill.customerLocation}` : `🏠 *Location:* ${bill.customerLocation}`);
    lines.push(`━━━━━━━━━━━━━━━━━━━━`);
    lines.push(isHi ? `*सामान विवरण:*` : `*Items Purchased:*`);

    bill.items.forEach((it, idx) => {
      const amt = (Number(it.qty) || 0) * (Number(it.rate) || 0);
      const sizeTxt = it.size ? ` (${it.size})` : "";
      lines.push(`${idx + 1}. ${it.name}${sizeTxt} [${it.category}]`);
      lines.push(`   ${it.qty} ${it.unit} × ${formatINR(it.rate)} = *${formatINR(amt)}*`);
    });

    const totalPcs = bill.items.reduce((s, it) => s + (Number(it.qty) || 0), 0);
    lines.push(`━━━━━━━━━━━━━━━━━━━━`);
    lines.push(isHi ? `कुल पीस/जोड़ी: ${totalPcs}` : `Total Pcs/Pairs: ${totalPcs}`);
    lines.push(isHi ? `उप-योग: ${formatINR(bill.subtotal, 2)}` : `Subtotal: ${formatINR(bill.subtotal, 2)}`);
    if (bill.discountAmount > 0) {
      lines.push(isHi ? `छूट (Discount): -${formatINR(bill.discountAmount, 2)}` : `Discount: -${formatINR(bill.discountAmount, 2)}`);
    }
    if (bill.gstRate > 0) {
      lines.push(`GST (${bill.gstRate}%): +${formatINR(bill.gstAmount, 2)}`);
    }
    if (bill.roundOff) {
      lines.push(`Round Off: ${bill.roundOff > 0 ? "+" : ""}${formatINR(bill.roundOff, 2)}`);
    }
    lines.push(isHi ? `💰 *कुल बिल राशि: ${formatINR(bill.grandTotal)}*` : `💰 *Grand Total: ${formatINR(bill.grandTotal)}*`);
    lines.push(
      isHi
        ? `💳 *भुगतान:* ${bill.dueAmount > 0 ? "उधार (Credit)" : bill.paymentMode === "UPI" ? "Online / UPI" : "नगद (Cash)"}`
        : `💳 *Mode:* ${bill.dueAmount > 0 ? "Credit / Udhaar" : bill.paymentMode}`
    );
    lines.push(isHi ? `✅ *जमा राशि:* ${formatINR(bill.paidAmount)}` : `✅ *Paid:* ${formatINR(bill.paidAmount)}`);

    if (bill.dueAmount > 0) {
      lines.push(isHi ? `⚠️ *बाकी उधार (Bakaya): ${formatINR(bill.dueAmount)}*` : `⚠️ *Balance Due (Bakaya): ${formatINR(bill.dueAmount)}*`);
      if (bill.dueDate) {
        lines.push(isHi ? `🗓️ *देय तारीख:* ${formatDisplayDate(bill.dueDate)}` : `🗓️ *Due Date:* ${formatDisplayDate(bill.dueDate)}`);
      }
      if (includeReminder) {
        lines.push(``);
        if (isHi) {
          lines.push(`🙏 *पेमेंट रिमाइंडर:* कृपया बकाया राशि *${formatINR(bill.dueAmount)}* सुविधा अनुसार शीघ्र जमा करने का कष्ट करें।`);
        } else {
          lines.push(`🙏 *Payment Reminder:* Kindly arrange payment of the pending balance *${formatINR(bill.dueAmount)}*${bill.dueDate ? ` by ${formatDisplayDate(bill.dueDate)}` : ""} at your convenience.`);
        }
        if (settings.upiId) lines.push(`📲 UPI ID: ${settings.upiId}`);
      }
    }

    if (bill.note) lines.push(`📝 Note: ${bill.note}`);
    lines.push(`━━━━━━━━━━━━━━━━━━━━`);
    lines.push(isHi ? `🙏 खरीदारी के लिए धन्यवाद! फिर पधारें।` : `🙏 Thank you for shopping with us! Visit again.`);
    if (settings.terms) lines.push(`_${settings.terms}_`);
    return lines.join("\n");
  }

  function buildReminderWhatsAppText(target, template = "polite") {
    const isHi = lang === "hi";
    const name = target.customerName || "Customer";
    const due = formatINR(target.dueAmount);
    const refText = target.billNo ? `Bill No: ${target.billNo}` : `${target.billCount || 1} pending bill(s)`;
    const dueDateTxt = target.dueDate ? formatDisplayDate(target.dueDate) : "";
    const upiLine = settings.upiId ? `\n📲 UPI ID: ${settings.upiId}` : "";

    if (isHi) {
      if (template === "due") {
        return `नमस्ते *${name}* जी,\n\n*${settings.shopName}, ${settings.location}* की ओर से भुगतान की याद दिला रहे हैं।\n\n📄 संदर्भ: ${refText}\n💰 *बकाया राशि: ${due}*${dueDateTxt ? `\n🗓️ भुगतान तारीख: ${dueDateTxt}` : ""}${upiLine}\n\nकृपया समय पर भुगतान कर हमें सहयोग करें।\nधन्यवाद! 📞 ${settings.phone}`;
      }
      if (template === "urgent") {
        return `नमस्ते *${name}* जी,\n\n*${settings.shopName}, ${settings.location}* से आवश्यक सूचना।\n\nआपका *${due}* का उधार काफी समय से बकाया है (${refText})।${dueDateTxt ? `\nदेय तारीख: ${dueDateTxt}` : ""}${upiLine}\n\nकृपया आज/जल्द से जल्द दुकान पर या ऑनलाइन जमा करा दें।\nसंपर्क करें: 📞 ${settings.phone}`;
      }
      return `नमस्ते *${name}* जी 🙏\n\n*${settings.shopName}, ${settings.location}* से आपका विनम्र पेमेंट रिमाइंडर:\n\n📄 विवरण: ${refText}\n💰 *बाकी राशि (बकाया): ${due}*${dueDateTxt ? `\n🗓️ देय तारीख: ${dueDateTxt}` : ""}${upiLine}\n\nसुविधा अनुसार भुगतान करने की कृपा करें। यदि भुगतान हो चुका है तो इस संदेश को अनदेखा करें।\nधन्यवाद! 📞 ${settings.phone}`;
    }

    if (template === "due") {
      return `Hello *${name}* ji,\n\nThis is a payment due reminder from *${settings.shopName}, ${settings.location}*.\n\n📄 Reference: ${refText}\n💰 *Pending Balance: ${due}*${dueDateTxt ? `\n🗓️ Due Date: ${dueDateTxt}` : ""}${upiLine}\n\nKindly clear the amount on time. Thank you!\n📞 ${settings.phone}`;
    }
    if (template === "urgent") {
      return `Hello *${name}* ji,\n\nUrgent follow-up from *${settings.shopName}, ${settings.location}* regarding your overdue account.\n\n📄 Reference: ${refText}\n💰 *Overdue Amount: ${due}*${dueDateTxt ? `\n🗓️ Due Date: ${dueDateTxt}` : ""}${upiLine}\n\nPlease clear the pending dues at the earliest via shop visit or UPI.\n📞 ${settings.phone}`;
    }
    return `Hello *${name}* ji 🙏\n\nGentle payment reminder from *${settings.shopName}, ${settings.location}*:\n\n📄 Reference: ${refText}\n💰 *Balance Due: ${due}*${dueDateTxt ? `\n🗓️ Due Date: ${dueDateTxt}` : ""}${upiLine}\n\nKindly arrange payment at your convenience. Please ignore if already paid.\nThank you! 📞 ${settings.phone}`;
  }

  function openWhatsAppModal(context) {
    currentWaContext = context;
    const phoneInput = getEl("waRecipientPhone");
    const tplPills = getEl("waTemplatePills");
    const phone =
      context.mode === "bill"
        ? context.bill.customerPhone
        : context.mode === "billReminder"
        ? context.bill.customerPhone
        : context.customer.phone;

    phoneInput.value = cleanPhone(phone);
    const isReminder = context.mode !== "bill";
    tplPills.style.display = isReminder ? "flex" : "none";
    getEl("waModalTitle").textContent = isReminder ? "Send Payment Reminder on WhatsApp" : "Send Bill on WhatsApp";

    document.querySelectorAll("#waTemplatePills .filter-pill").forEach((b) => {
      b.classList.toggle("active", b.dataset.tpl === (context.template || "polite"));
    });

    updateWhatsAppModalPreview();
    openModal("waModal");
  }

  function updateWhatsAppModalPreview() {
    let text = "";
    if (currentWaContext.mode === "bill") {
      text = buildBillWhatsAppText(currentWaContext.bill, currentWaContext.includeReminder !== false);
    } else if (currentWaContext.mode === "billReminder") {
      text = buildReminderWhatsAppText(currentWaContext.bill, currentWaContext.template || "polite");
    } else {
      text = buildReminderWhatsAppText(
        {
          customerName: currentWaContext.customer.name,
          dueAmount: currentWaContext.customer.totalDue,
          billCount: currentWaContext.customer.dueBillsCount,
          dueDate: currentWaContext.customer.earliestDueDate,
        },
        currentWaContext.template || "polite"
      );
    }

    getEl("waMessagePreview").textContent = text;
    const phone = cleanPhone(getEl("waRecipientPhone").value);
    const encoded = encodeURIComponent(text);
    const href = phone.length === 10 ? `https://wa.me/91${phone}?text=${encoded}` : `https://wa.me/?text=${encoded}`;
    getEl("waOpenLink").href = href;
  }

  // ---------- Save & Validate Bill ----------
  function saveCurrentBill() {
    const draft = buildDraftBill();
    if (!draft.customerName) {
      showToast("Please enter customer name");
      getEl("custName").focus();
      return null;
    }
    if (!draft.items.length || draft.grandTotal <= 0) {
      showToast("Add at least one item with rate > 0");
      return null;
    }
    if (draft.paymentMode === "Credit" && draft.dueAmount > 0 && draft.customerPhone.length !== 10) {
      // Allow saving, but gently warn if no phone
      showToast("Saved! Add 10-digit phone for WhatsApp reminders.");
    }

    draft.id = "bill-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6);
    seq += 1;
    bills.unshift(draft);
    saveAll();
    updateCountsAndSuggestions();
    renderHistory();
    renderCustomersLedger();
    return draft;
  }

  function resetBillForm() {
    getEl("billNo").value = nextBillNo();
    getEl("billDateTime").value = getNowLocalDateTime();
    getEl("custName").value = "";
    getEl("custPhone").value = "";
    getEl("custLocation").value = "";
    getEl("discountValue").value = "0";
    getEl("discountType").value = "flat";
    getEl("gstRate").value = "0";
    getEl("roundOffChk").checked = true;
    getEl("paidAmount").value = "0";
    getEl("dueDate").value = "";
    getEl("billNote").value = "";
    setPaymentMode("Cash");
    currentItems = [createEmptyItem()];
    renderItemsTable();
  }

  function setPaymentMode(mode) {
    paymentMode = mode;
    document.querySelectorAll(".mode-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.mode === mode);
    });
    getEl("creditPanel").classList.toggle("hidden", mode !== "Credit");
    recalculateTotals();
  }

  // ---------- History & Customer Ledger ----------
  function updateCountsAndSuggestions() {
    getEl("navBillCount").textContent = bills.length;
    const dueBills = bills.filter((b) => b.dueAmount > 0);
    getEl("navDueCount").textContent = dueBills.length;

    const names = [...new Set(bills.map((b) => b.customerName).filter(Boolean))];
    getEl("customerSuggestions").innerHTML = names.map((n) => `<option value="${escapeHtml(n)}"></option>`).join("");

    const locs = [...new Set(["Damru", "Main Market, Damru", "Bus Stand Road, Damru", ...bills.map((b) => b.customerLocation).filter(Boolean)])];
    getEl("locationSuggestions").innerHTML = locs.map((l) => `<option value="${escapeHtml(l)}"></option>`).join("");
  }

  function renderHistory() {
    const todayStr = new Date().toISOString().slice(0, 10);
    const todayBills = bills.filter((b) => (b.dateTime || "").slice(0, 10) === todayStr);
    const todaySale = todayBills.reduce((s, b) => s + (Number(b.grandTotal) || 0), 0);
    const totalSale = bills.reduce((s, b) => s + (Number(b.grandTotal) || 0), 0);
    const totalPaid = bills.reduce((s, b) => s + (Number(b.paidAmount) || 0), 0);
    const totalDue = bills.reduce((s, b) => s + (Number(b.dueAmount) || 0), 0);
    const dueBillsCount = bills.filter((b) => b.dueAmount > 0).length;

    getEl("statTodaySale").textContent = formatINR(todaySale);
    getEl("statTodayCount").textContent = `${todayBills.length} bill(s) today`;
    getEl("statCashCollected").textContent = formatINR(totalPaid);
    getEl("statPendingDue").textContent = formatINR(totalDue);
    getEl("statDueBillsCount").textContent = `${dueBillsCount} unpaid bill(s)`;
    getEl("statTotalSale").textContent = formatINR(totalSale);
    getEl("statTotalBillsCount").textContent = `${bills.length} saved bill(s)`;

    const q = (getEl("billSearchInput").value || "").trim().toLowerCase();
    const filtered = bills.filter((b) => {
      if (activeHistoryFilter === "due" && !(b.dueAmount > 0)) return false;
      if (["Cash", "UPI", "Credit"].includes(activeHistoryFilter) && b.paymentMode !== activeHistoryFilter) return false;
      if (!q) return true;
      return (
        (b.billNo || "").toLowerCase().includes(q) ||
        (b.customerName || "").toLowerCase().includes(q) ||
        (b.customerPhone || "").toLowerCase().includes(q) ||
        (b.customerLocation || "").toLowerCase().includes(q)
      );
    });

    const tbody = getEl("historyTableBody");
    const empty = getEl("historyEmptyState");
    if (!filtered.length) {
      tbody.innerHTML = "";
      empty.style.display = "block";
      return;
    }
    empty.style.display = "none";

    tbody.innerHTML = filtered
      .map((b) => {
        const overdue = isOverdue(b);
        const pcs = (b.items || []).reduce((s, it) => s + (Number(it.qty) || 0), 0);
        const badgeClass = overdue
          ? "badge-overdue"
          : b.dueAmount > 0
          ? "badge-credit"
          : b.paymentMode === "UPI"
          ? "badge-upi"
          : "badge-cash";
        const statusText = overdue
          ? "Overdue"
          : b.dueAmount > 0
          ? b.paidAmount > 0
            ? "Partial Due"
            : "Credit Due"
          : b.paymentMode === "UPI"
          ? "UPI Paid"
          : "Cash Paid";

        return `
      <tr>
        <td class="tabular">
          <strong>${escapeHtml(b.billNo)}</strong>
          <div class="cell-sub">${escapeHtml(formatDisplayDateTime(b.dateTime))}</div>
        </td>
        <td>
          <strong>${escapeHtml(b.customerName)}</strong>
          <div class="cell-sub">${escapeHtml(b.customerPhone || "No phone")}${b.customerLocation ? ` · ${escapeHtml(b.customerLocation)}` : ""}</div>
        </td>
        <td>
          <div>${(b.items || []).length} item(s), ${pcs} pcs</div>
          <div class="cell-sub">${escapeHtml((b.items || []).slice(0, 2).map((i) => i.name).join(", "))}${(b.items || []).length > 2 ? "…" : ""}</div>
        </td>
        <td>
          <span class="badge ${badgeClass}">${statusText}</span>
          ${b.dueDate && b.dueAmount > 0 ? `<div class="cell-sub">Due: ${escapeHtml(formatDisplayDate(b.dueDate))}</div>` : ""}
        </td>
        <td class="num tabular"><strong>${formatINR(b.grandTotal)}</strong></td>
        <td class="num tabular" style="color:${b.dueAmount > 0 ? "var(--credit)" : "var(--cash)"};font-weight:700;">
          ${b.dueAmount > 0 ? formatINR(b.dueAmount) : "₹0"}
        </td>
        <td class="num">
          <div class="table-actions">
            ${b.dueAmount > 0 ? `<button type="button" class="btn btn-primary btn-sm" data-pay-bill="${escapeHtml(b.id)}">Pay</button>` : ""}
            ${b.dueAmount > 0 ? `<button type="button" class="btn btn-whatsapp btn-sm" data-remind-bill="${escapeHtml(b.id)}" title="Send Payment Reminder">Remind</button>` : `<button type="button" class="btn btn-whatsapp btn-sm" data-wa-bill="${escapeHtml(b.id)}" title="Send Bill on WhatsApp">WA</button>`}
            <button type="button" class="btn btn-outline btn-sm" data-view-bill="${escapeHtml(b.id)}">View</button>
            <button type="button" class="btn btn-danger-outline btn-sm" data-del-bill="${escapeHtml(b.id)}" title="Delete bill">&times;</button>
          </div>
        </td>
      </tr>`;
      })
      .join("");
  }

  function buildCustomerSummaries() {
    const map = new Map();
    bills.forEach((b) => {
      const key = (b.customerPhone && b.customerPhone.length >= 10) ? b.customerPhone : (b.customerName || "Unknown").toLowerCase();
      if (!map.has(key)) {
        map.set(key, {
          key,
          name: b.customerName || "Unknown",
          phone: b.customerPhone || "",
          location: b.customerLocation || "",
          billCount: 0,
          dueBillsCount: 0,
          totalBilled: 0,
          totalPaid: 0,
          totalDue: 0,
          earliestDueDate: "",
        });
      }
      const c = map.get(key);
      c.billCount += 1;
      c.totalBilled += Number(b.grandTotal) || 0;
      c.totalPaid += Number(b.paidAmount) || 0;
      c.totalDue += Number(b.dueAmount) || 0;
      if (!c.location && b.customerLocation) c.location = b.customerLocation;
      if (b.dueAmount > 0) {
        c.dueBillsCount += 1;
        if (b.dueDate && (!c.earliestDueDate || b.dueDate < c.earliestDueDate)) {
          c.earliestDueDate = b.dueDate;
        }
      }
    });
    return [...map.values()].sort((a, b) => b.totalDue - a.totalDue || b.totalBilled - a.totalBilled);
  }

  function renderCustomersLedger() {
    const onlyDue = getEl("onlyDueCustomersChk").checked;
    const q = (getEl("custSearchInput").value || "").trim().toLowerCase();
    const list = buildCustomerSummaries().filter((c) => {
      if (onlyDue && c.totalDue <= 0) return false;
      if (!q) return true;
      return c.name.toLowerCase().includes(q) || c.phone.includes(q) || c.location.toLowerCase().includes(q);
    });

    const tbody = getEl("customersTableBody");
    const empty = getEl("customersEmptyState");
    if (!list.length) {
      tbody.innerHTML = "";
      empty.style.display = "block";
      return;
    }
    empty.style.display = "none";

    tbody.innerHTML = list
      .map(
        (c) => `
      <tr>
        <td>
          <strong>${escapeHtml(c.name)}</strong>
          <div class="cell-sub">${c.phone ? `<a href="tel:+91${escapeHtml(c.phone)}" style="color:inherit;">${escapeHtml(c.phone)}</a>` : "No mobile"}</div>
        </td>
        <td>${escapeHtml(c.location || "-")}</td>
        <td class="num tabular">${c.billCount}${c.dueBillsCount ? ` <span class="cell-sub">(${c.dueBillsCount} due)</span>` : ""}</td>
        <td class="num tabular">${formatINR(c.totalBilled)}</td>
        <td class="num tabular" style="color:var(--cash);">${formatINR(c.totalPaid)}</td>
        <td class="num tabular" style="font-weight:800;color:${c.totalDue > 0 ? "var(--credit)" : "var(--cash)"};">${formatINR(c.totalDue)}</td>
        <td class="num">
          <div class="table-actions">
            ${c.totalDue > 0 ? `<button type="button" class="btn btn-whatsapp btn-sm" data-remind-cust="${escapeHtml(c.key)}">WhatsApp Reminder</button>` : `<span class="badge badge-cash">Cleared</span>`}
            ${c.phone ? `<a class="btn btn-outline btn-sm" href="tel:+91${escapeHtml(c.phone)}">Call</a>` : ""}
          </div>
        </td>
      </tr>`
      )
      .join("");
  }

  // ---------- Modals ----------
  function openModal(id) {
    getEl(id).classList.add("open");
  }

  function closeModal(id) {
    getEl(id).classList.remove("open");
  }

  function openViewBillModal(bill, thermal = false) {
    activeViewBill = bill;
    getEl("viewBillModalTitle").textContent = `Invoice ${bill.billNo} — ${bill.customerName}`;
    getEl("printA4Btn").classList.toggle("active", !thermal);
    getEl("printThermalBtn").classList.toggle("active", thermal);
    getEl("modalReceiptContainer").innerHTML = renderReceiptHTML(bill, thermal);

    const logWrap = getEl("modalPaymentLog");
    if (bill.payments && bill.payments.length) {
      logWrap.style.display = "block";
      logWrap.innerHTML =
        `<strong>Payment History:</strong>` +
        bill.payments
          .map(
            (p) =>
              `<div class="payment-log-row tabular"><span>${escapeHtml(formatDisplayDateTime(p.date))} · ${escapeHtml(p.mode)}${p.note ? ` (${escapeHtml(p.note)})` : ""}</span><strong>${formatINR(p.amount)}</strong></div>`
          )
          .join("");
    } else {
      logWrap.style.display = "none";
    }
    openModal("viewBillModal");
  }

  function printBill(bill, thermal = false) {
    const area = getEl("printArea");
    area.innerHTML = renderReceiptHTML(bill, thermal);
    setTimeout(() => window.print(), 80);
  }

  function openPayModal(bill) {
    activePayBillId = bill.id;
    getEl("payBillInfo").innerHTML = `<strong>${escapeHtml(bill.billNo)}</strong> — ${escapeHtml(bill.customerName)}<br/>Total: <strong>${formatINR(bill.grandTotal)}</strong> · Paid: <strong>${formatINR(bill.paidAmount)}</strong> · Pending Due: <strong style="color:var(--credit);">${formatINR(bill.dueAmount)}</strong>`;
    getEl("payAmountInput").value = bill.dueAmount;
    getEl("payAmountInput").max = bill.dueAmount;
    getEl("payNoteInput").value = "";
    openModal("payModal");
  }

  // ---------- Export & Backup ----------
  function exportBillsCsv() {
    if (!bills.length) {
      showToast("No bills to export");
      return;
    }
    const headers = [
      "Bill No",
      "Date & Time",
      "Customer Name",
      "Phone",
      "Location",
      "Items Summary",
      "Total Qty",
      "Subtotal",
      "Discount",
      "GST",
      "Grand Total",
      "Payment Mode",
      "Paid",
      "Balance Due",
      "Due Date",
      "Note",
    ];
    const escCsv = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const rows = bills.map((b) => {
      const summary = (b.items || []).map((i) => `${i.name}${i.size ? `(${i.size})` : ""} x${i.qty}`).join("; ");
      const qty = (b.items || []).reduce((s, i) => s + (Number(i.qty) || 0), 0);
      return [
        b.billNo,
        formatDisplayDateTime(b.dateTime),
        b.customerName,
        b.customerPhone,
        b.customerLocation,
        summary,
        qty,
        b.subtotal,
        b.discountAmount,
        b.gstAmount,
        b.grandTotal,
        b.paymentMode,
        b.paidAmount,
        b.dueAmount,
        b.dueDate,
        b.note,
      ].map(escCsv).join(",");
    });
    const csv = "\uFEFF" + [headers.map(escCsv).join(","), ...rows].join("\n");
    downloadFile(csv, `santosh-patwa-bills-${new Date().toISOString().slice(0, 10)}.csv`, "text/csv;charset=utf-8");
    showToast("CSV downloaded for Excel!");
  }

  function downloadFile(content, filename, type) {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      showToast("Copied to clipboard!");
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast("Copied to clipboard!");
    }
  }

  // ---------- Event Binding ----------
  function bindEvents() {
    // Tabs
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.tab;
        document.querySelectorAll(".tab-btn").forEach((b) => b.classList.toggle("active", b === btn));
        document.querySelectorAll(".tab-panel").forEach((p) => p.classList.toggle("active", p.id === `tab-${target}`));
        if (target === "history") renderHistory();
        if (target === "customers") renderCustomersLedger();
      });
    });

    // Language toggle
    getEl("langEnBtn").addEventListener("click", () => { lang = "en"; saveAll(); applyLanguage(); });
    getEl("langHiBtn").addEventListener("click", () => { lang = "hi"; saveAll(); applyLanguage(); });

    // Customer auto-fill from returning customer
    getEl("custName").addEventListener("change", (e) => {
      const val = e.target.value.trim().toLowerCase();
      const match = bills.find((b) => (b.customerName || "").toLowerCase() === val);
      if (match) {
        if (!getEl("custPhone").value) getEl("custPhone").value = match.customerPhone || "";
        if (!getEl("custLocation").value) getEl("custLocation").value = match.customerLocation || "";
      }
      renderLivePreview();
    });

    ["billNo", "billDateTime", "custName", "custPhone", "custLocation", "dueDate", "billNote"].forEach((id) => {
      getEl(id).addEventListener("input", renderLivePreview);
    });

    getEl("custPhone").addEventListener("input", (e) => {
      e.target.value = e.target.value.replace(/\D/g, "").slice(0, 10);
      renderLivePreview();
    });

    getEl("nowTimeBtn").addEventListener("click", () => {
      getEl("billDateTime").value = getNowLocalDateTime();
      renderLivePreview();
    });

    getEl("resetBillBtn").addEventListener("click", () => {
      resetBillForm();
      showToast("Form cleared for new bill");
    });

    // Quick add catalog chips
    getEl("quickAddChips").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-cat-id]");
      if (!btn) return;
      const item = catalog.find((c) => c.id === btn.dataset.catId);
      if (!item) return;
      const emptyIdx = currentItems.findIndex((row) => !row.name.trim() && !(Number(row.rate) > 0));
      const newRow = {
        category: item.category,
        name: item.name,
        size: item.size || "",
        qty: 1,
        unit: item.unit || "Pcs",
        rate: Number(item.rate) || 0,
      };
      if (emptyIdx >= 0) currentItems[emptyIdx] = newRow;
      else currentItems.push(newRow);
      renderItemsTable();
      showToast(`Added: ${item.name}`);
    });

    // Line items table delegation
    getEl("addItemBtn").addEventListener("click", () => {
      currentItems.push(createEmptyItem());
      renderItemsTable();
    });

    getEl("itemsTableBody").addEventListener("input", (e) => {
      const tr = e.target.closest("tr[data-row-idx]");
      if (!tr) return;
      const idx = Number(tr.dataset.rowIdx);
      const item = currentItems[idx];
      if (!item) return;

      if (e.target.classList.contains("item-name")) item.name = e.target.value;
      if (e.target.classList.contains("item-size")) item.size = e.target.value;
      if (e.target.classList.contains("item-qty")) item.qty = e.target.value;
      if (e.target.classList.contains("item-rate")) item.rate = e.target.value;

      const lt = (Number(item.qty) || 0) * (Number(item.rate) || 0);
      tr.querySelector(".line-total").textContent = formatINR(lt, lt % 1 ? 2 : 0);
      recalculateTotals();
    });

    getEl("itemsTableBody").addEventListener("change", (e) => {
      const tr = e.target.closest("tr[data-row-idx]");
      if (!tr) return;
      const idx = Number(tr.dataset.rowIdx);
      const item = currentItems[idx];
      if (!item) return;

      if (e.target.classList.contains("item-category")) {
        item.category = e.target.value;
        // Smart unit switch for footwear & cloth
        if (/Shoes|Sandals|Slippers|Boots|Socks/i.test(item.category)) item.unit = "Pair";
        else if (/Meter|Fabric/i.test(item.category)) item.unit = "Meter";
        else if (/Suit|Kurta/i.test(item.category)) item.unit = "Set";
        else item.unit = "Pcs";
        tr.querySelector(".item-unit").value = item.unit;
      }
      if (e.target.classList.contains("item-unit")) item.unit = e.target.value;
      recalculateTotals();
    });

    getEl("itemsTableBody").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-remove-row]");
      if (!btn) return;
      const idx = Number(btn.dataset.removeRow);
      if (currentItems.length === 1) currentItems = [createEmptyItem()];
      else currentItems.splice(idx, 1);
      renderItemsTable();
    });

    // Payment mode & discount/GST
    document.querySelectorAll(".mode-btn").forEach((btn) => {
      btn.addEventListener("click", () => setPaymentMode(btn.dataset.mode));
    });

    document.querySelectorAll(".due-quick-btn[data-days]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const d = new Date();
        d.setDate(d.getDate() + Number(btn.dataset.days));
        getEl("dueDate").value = d.toISOString().slice(0, 10);
        renderLivePreview();
      });
    });

    ["discountValue", "discountType", "gstRate", "roundOffChk", "paidAmount"].forEach((id) => {
      getEl(id).addEventListener("input", recalculateTotals);
      getEl(id).addEventListener("change", recalculateTotals);
    });

    // Preview format toggle
    getEl("previewFormatBtn").addEventListener("click", (e) => {
      livePreviewThermal = !livePreviewThermal;
      e.target.textContent = livePreviewThermal ? "A4 / Standard" : "Thermal 80mm";
      renderLivePreview();
    });

    // Main Bill Actions
    getEl("saveBillBtn").addEventListener("click", () => {
      const saved = saveCurrentBill();
      if (!saved) return;
      showToast(`Bill ${saved.billNo} saved!`);
      resetBillForm();
    });

    getEl("saveWhatsappBtn").addEventListener("click", () => {
      const saved = saveCurrentBill();
      if (!saved) return;
      const includeRem = getEl("includeReminderChk").checked;
      resetBillForm();
      openWhatsAppModal({ mode: "bill", bill: saved, includeReminder: includeRem });
    });

    getEl("savePrintBtn").addEventListener("click", () => {
      const saved = saveCurrentBill();
      if (!saved) return;
      resetBillForm();
      openViewBillModal(saved, livePreviewThermal);
    });

    getEl("copyCurrentWaBtn").addEventListener("click", () => {
      const draft = buildDraftBill();
      copyText(buildBillWhatsAppText(draft, getEl("includeReminderChk").checked));
    });

    getEl("previewCurrentWaBtn").addEventListener("click", () => {
      const draft = buildDraftBill();
      openWhatsAppModal({ mode: "bill", bill: draft, includeReminder: getEl("includeReminderChk").checked });
    });

    // History filters & actions
    getEl("billSearchInput").addEventListener("input", renderHistory);
    getEl("billFilterPills").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-filter]");
      if (!btn) return;
      activeHistoryFilter = btn.dataset.filter;
      document.querySelectorAll("#billFilterPills .filter-pill").forEach((p) => p.classList.toggle("active", p === btn));
      renderHistory();
    });

    getEl("historyTableBody").addEventListener("click", (e) => {
      const payBtn = e.target.closest("[data-pay-bill]");
      if (payBtn) {
        const b = bills.find((x) => x.id === payBtn.dataset.payBill);
        if (b) openPayModal(b);
        return;
      }
      const remBtn = e.target.closest("[data-remind-bill]");
      if (remBtn) {
        const b = bills.find((x) => x.id === remBtn.dataset.remindBill);
        if (b) openWhatsAppModal({ mode: "billReminder", bill: b, template: isOverdue(b) ? "urgent" : "polite" });
        return;
      }
      const waBtn = e.target.closest("[data-wa-bill]");
      if (waBtn) {
        const b = bills.find((x) => x.id === waBtn.dataset.waBill);
        if (b) openWhatsAppModal({ mode: "bill", bill: b, includeReminder: true });
        return;
      }
      const viewBtn = e.target.closest("[data-view-bill]");
      if (viewBtn) {
        const b = bills.find((x) => x.id === viewBtn.dataset.viewBill);
        if (b) openViewBillModal(b, false);
        return;
      }
      const delBtn = e.target.closest("[data-del-bill]");
      if (delBtn) {
        const b = bills.find((x) => x.id === delBtn.dataset.delBill);
        if (b && confirm(`Delete bill ${b.billNo} (${b.customerName})?`)) {
          bills = bills.filter((x) => x.id !== b.id);
          saveAll();
          updateCountsAndSuggestions();
          renderHistory();
          renderCustomersLedger();
          showToast(`Deleted ${b.billNo}`);
        }
      }
    });

    // Customers ledger
    getEl("custSearchInput").addEventListener("input", renderCustomersLedger);
    getEl("onlyDueCustomersChk").addEventListener("change", renderCustomersLedger);
    getEl("customersTableBody").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-remind-cust]");
      if (!btn) return;
      const c = buildCustomerSummaries().find((x) => x.key === btn.dataset.remindCust);
      if (c) openWhatsAppModal({ mode: "customerReminder", customer: c, template: "polite" });
    });

    // Export buttons
    getEl("headerExportBtn").addEventListener("click", exportBillsCsv);
    getEl("historyExportBtn").addEventListener("click", exportBillsCsv);

    // Settings
    getEl("saveSettingsBtn").addEventListener("click", () => {
      settings.shopName = getEl("setShopName").value.trim() || DEFAULT_SETTINGS.shopName;
      settings.location = getEl("setShopLocation").value.trim() || DEFAULT_SETTINGS.location;
      settings.phone = getEl("setShopPhone").value.trim() || DEFAULT_SETTINGS.phone;
      settings.tagline = getEl("setShopTagline").value.trim();
      settings.upiId = getEl("setShopUpi").value.trim();
      settings.gstin = getEl("setShopGstin").value.trim();
      settings.prefix = getEl("setBillPrefix").value.trim() || "SP-";
      settings.terms = getEl("setTerms").value.trim();
      saveAll();
      renderShopHeader();
      renderLivePreview();
      showToast("Shop settings saved!");
    });

    getEl("addCatalogBtn").addEventListener("click", () => {
      const name = getEl("catName").value.trim();
      const rate = Number(getEl("catRate").value) || 0;
      if (!name) {
        showToast("Enter product name");
        return;
      }
      catalog.push({
        id: "c-" + Date.now(),
        category: getEl("catCategory").value,
        name,
        size: getEl("catSize").value.trim(),
        unit: getEl("catUnit").value,
        rate,
      });
      getEl("catName").value = "";
      getEl("catSize").value = "";
      getEl("catRate").value = "";
      saveAll();
      renderQuickChips();
      renderCatalogList();
      showToast("Item added to quick catalog");
    });

    getEl("catalogList").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-del-cat]");
      if (!btn) return;
      catalog = catalog.filter((c) => c.id !== btn.dataset.delCat);
      saveAll();
      renderQuickChips();
      renderCatalogList();
    });

    getEl("backupJsonBtn").addEventListener("click", () => {
      const payload = JSON.stringify({ settings, catalog, bills, seq, exportedAt: new Date().toISOString() }, null, 2);
      downloadFile(payload, `sp-billbook-backup-${new Date().toISOString().slice(0, 10)}.json`, "application/json");
      showToast("JSON backup downloaded");
    });

    getEl("restoreJsonInput").addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const data = JSON.parse(reader.result);
          if (data.settings) settings = { ...DEFAULT_SETTINGS, ...data.settings };
          if (Array.isArray(data.catalog)) catalog = data.catalog;
          if (Array.isArray(data.bills)) bills = data.bills;
          if (typeof data.seq === "number") seq = data.seq;
          saveAll();
          renderShopHeader();
          populateSettingsForm();
          renderQuickChips();
          renderCatalogList();
          updateCountsAndSuggestions();
          renderHistory();
          renderCustomersLedger();
          renderLivePreview();
          showToast("Backup restored successfully!");
        } catch {
          showToast("Invalid backup JSON file");
        }
      };
      reader.readAsText(file);
      e.target.value = "";
    });

    getEl("clearAllDataBtn").addEventListener("click", () => {
      if (confirm("Clear ALL saved bills and reset sequence to SP-0001? This cannot be undone.")) {
        bills = [];
        seq = 0;
        saveAll();
        updateCountsAndSuggestions();
        renderHistory();
        renderCustomersLedger();
        resetBillForm();
        showToast("All bills cleared");
      }
    });

    // Modal closing
    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
    });
    document.querySelectorAll(".modal-backdrop").forEach((bd) => {
      bd.addEventListener("click", (e) => {
        if (e.target === bd) bd.classList.remove("open");
      });
    });

    // WhatsApp modal controls
    getEl("waRecipientPhone").addEventListener("input", (e) => {
      e.target.value = e.target.value.replace(/\D/g, "").slice(0, 10);
      updateWhatsAppModalPreview();
    });
    getEl("waTemplatePills").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-tpl]");
      if (!btn) return;
      currentWaContext.template = btn.dataset.tpl;
      document.querySelectorAll("#waTemplatePills .filter-pill").forEach((p) => p.classList.toggle("active", p === btn));
      updateWhatsAppModalPreview();
    });
    getEl("waCopyBtn").addEventListener("click", () => copyText(getEl("waMessagePreview").textContent));

    // View / Print modal controls
    let modalThermal = false;
    getEl("printA4Btn").addEventListener("click", () => {
      modalThermal = false;
      if (activeViewBill) openViewBillModal(activeViewBill, false);
    });
    getEl("printThermalBtn").addEventListener("click", () => {
      modalThermal = true;
      if (activeViewBill) openViewBillModal(activeViewBill, true);
    });
    getEl("modalPrintNowBtn").addEventListener("click", () => {
      if (activeViewBill) printBill(activeViewBill, modalThermal);
    });
    getEl("modalWaBillBtn").addEventListener("click", () => {
      if (activeViewBill) {
        closeModal("viewBillModal");
        openWhatsAppModal({ mode: "bill", bill: activeViewBill, includeReminder: true });
      }
    });

    // Receive Payment modal
    getEl("payFullBtn").addEventListener("click", () => {
      const b = bills.find((x) => x.id === activePayBillId);
      if (b) getEl("payAmountInput").value = b.dueAmount;
    });
    getEl("payHalfBtn").addEventListener("click", () => {
      const b = bills.find((x) => x.id === activePayBillId);
      if (b) getEl("payAmountInput").value = Math.round(b.dueAmount / 2);
    });
    getEl("confirmPayBtn").addEventListener("click", () => {
      const b = bills.find((x) => x.id === activePayBillId);
      if (!b) return;
      const amt = Number(getEl("payAmountInput").value) || 0;
      if (amt <= 0 || amt > b.dueAmount) {
        showToast(`Enter amount between ₹1 and ${formatINR(b.dueAmount)}`);
        return;
      }
      const mode = getEl("payModeSelect").value;
      const note = getEl("payNoteInput").value.trim() || "Udhaar recovery";
      b.paidAmount = Number((b.paidAmount + amt).toFixed(2));
      b.dueAmount = Number(Math.max(0, b.grandTotal - b.paidAmount).toFixed(2));
      b.payments = b.payments || [];
      b.payments.push({ date: getNowLocalDateTime(), amount: amt, mode, note });
      saveAll();
      closeModal("payModal");
      updateCountsAndSuggestions();
      renderHistory();
      renderCustomersLedger();
      showToast(
        b.dueAmount <= 0
          ? `${b.billNo} fully settled!`
          : `Received ${formatINR(amt)}. Remaining: ${formatINR(b.dueAmount)}`
      );
    });
  }

  // ---------- Init ----------
  function init() {
    renderShopHeader();
    populateSettingsForm();
    populateCategorySelect(getEl("catCategory"), "Saree");
    renderQuickChips();
    renderCatalogList();
    updateCountsAndSuggestions();
    resetBillForm();
    renderHistory();
    renderCustomersLedger();
    bindEvents();
    applyLanguage();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
