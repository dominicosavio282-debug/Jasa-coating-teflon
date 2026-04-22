const seedProducts = [
  { id: crypto.randomUUID(), name: "Bulgogi Round", category: "Grill Coating", size: "32 x 3 cm", price: 85000, extra: "Buang kerak Rp10.000-Rp20.000", stock: 6 },
  { id: crypto.randomUUID(), name: "Bulgogi Square", category: "Grill Coating", size: "32 x 32 x 3 cm", price: 85000, extra: "Buang kerak Rp10.000-Rp20.000", stock: 5 },
  { id: crypto.randomUUID(), name: "Dolpan", category: "Grill Coating", size: "30 x 6 cm", price: 80000, extra: "Buang kerak Rp10.000-Rp20.000", stock: 4 },
  { id: crypto.randomUUID(), name: "Grill Tray 38", category: "Grill Coating", size: "38 x 28 x 4 cm", price: 100000, extra: "Buang kerak Rp10.000-Rp20.000", stock: 3 },
  { id: crypto.randomUUID(), name: "Grill Ribbed 40", category: "Grill Coating", size: "40 x 30 x 3 cm", price: 95000, extra: "Buang kerak Rp10.000-Rp20.000", stock: 7 },
  { id: crypto.randomUUID(), name: "Grill Flat 40", category: "Grill Coating", size: "40 x 30 x 3 cm", price: 95000, extra: "Buang kerak Rp10.000-Rp20.000", stock: 5 },
  { id: crypto.randomUUID(), name: "Grill Pan 32", category: "Grill Coating", size: "32 x 25 x 4 cm", price: 65000, extra: "Buang kerak Rp10.000-Rp20.000", stock: 8 },
  { id: crypto.randomUUID(), name: "Grill Plate 34", category: "Grill Coating", size: "34 x 30 x 3 cm", price: 90000, extra: "Buang kerak Rp10.000-Rp20.000", stock: 4 },
  { id: crypto.randomUUID(), name: "Grill Round 20", category: "Grill Coating", size: "20 x 3 cm", price: 65000, extra: "Buang kerak Rp10.000-Rp20.000", stock: 6 },
  { id: crypto.randomUUID(), name: "Grill Rectangle 20", category: "Grill Coating", size: "20 x 15 x 3 cm", price: 65000, extra: "Buang kerak Rp10.000-Rp20.002", stock: 4 },
  { id: crypto.randomUUID(), name: "Grill Ring 37", category: "Grill Coating", size: "37 x 3 cm", price: 75000, extra: "Buang kerak Rp10.000-Rp20.000", stock: 2 },
  { id: crypto.randomUUID(), name: "Grill Segi 8", category: "Grill Coating", size: "28 x 26 x 3 cm", price: 80000, extra: "Buang kerak Rp10.000-Rp20.000", stock: 3 },
  { id: crypto.randomUUID(), name: "Grill Korea 29", category: "Grill Coating", size: "29 x 1 cm", price: 85000, extra: "Buang kerak Rp10.000-Rp20.000", stock: 6 },
  { id: crypto.randomUUID(), name: "Grill Korea 32", category: "Grill Coating", size: "32 x 1 cm", price: 90000, extra: "Buang kerak Rp10.000-Rp20.000", stock: 6 },
  { id: crypto.randomUUID(), name: "Grill Maxim", category: "Grill Coating", size: "25 x 1 cm", price: 50000, extra: "Buang kerak Rp10.000-Rp20.000", stock: 10 },
  { id: crypto.randomUUID(), name: "Shabu Grill", category: "Grill Coating", size: "32 x 4 cm", price: 85000, extra: "Buang kerak Rp10.000-Rp20.000", stock: 5 },
  { id: crypto.randomUUID(), name: "Grill Listrik Jumbo", category: "Grill Coating", size: "66 x 28 x 2 cm", price: 185000, extra: "Buang kerak Rp10.000-Rp20.002", stock: 2 },
  { id: crypto.randomUUID(), name: "Grill Listrik Round", category: "Grill Coating", size: "36 x 2 cm", price: 85000, extra: "Buang kerak Rp10.000-Rp20.003", stock: 3 },
  { id: crypto.randomUUID(), name: "Grill Listrik 48", category: "Grill Coating", size: "48 x 32 x 3 cm", price: 85000, extra: "Buang kerak Rp10.000-Rp20.000", stock: 2 },
  { id: crypto.randomUUID(), name: "Grill Listrik 43", category: "Grill Coating", size: "43 x 31 x 3 cm", price: 75000, extra: "Buang kerak Rp10.000-Rp20.000", stock: 2 },
  { id: crypto.randomUUID(), name: "Fry Pan / Sauce Pan / Dutch Oven < 18 cm", category: "Cookware Service", size: "Below 18 cm • height 4-6 cm", price: 38500, extra: "Food grade coating", stock: 10 },
  { id: crypto.randomUUID(), name: "Fry Pan / Sauce Pan / Dutch Oven 20-22 cm", category: "Cookware Service", size: "20-22 cm • height 4-6 cm", price: 49500, extra: "Food grade coating", stock: 10 },
  { id: crypto.randomUUID(), name: "Fry Pan / Sauce Pan / Dutch Oven 24 cm", category: "Cookware Service", size: "24 cm • height 4-6 cm", price: 55000, extra: "Food grade coating", stock: 10 },
  { id: crypto.randomUUID(), name: "Fry Pan / Sauce Pan / Dutch Oven 18-22 cm Deep", category: "Cookware Service", size: "18-22 cm • height 8-10 cm", price: 55000, extra: "Food grade coating", stock: 10 },
  { id: crypto.randomUUID(), name: "Fry Pan / Sauce Pan / Dutch Oven 24 cm Deep", category: "Cookware Service", size: "24 cm • height 8-10 cm", price: 66000, extra: "Food grade coating", stock: 10 },
  { id: crypto.randomUUID(), name: "Fry Pan / Sauce Pan / Dutch Oven 26 cm", category: "Cookware Service", size: "26 cm • height 12-14 cm", price: 104500, extra: "Food grade coating", stock: 8 },
  { id: crypto.randomUUID(), name: "Fry Pan / Sauce Pan / Dutch Oven 28 cm", category: "Cookware Service", size: "28 cm • height 13-15 cm", price: 115500, extra: "Food grade coating", stock: 8 },
  { id: crypto.randomUUID(), name: "Wok / Wajan / Kuali 26 cm", category: "Cookware Service", size: "26 cm • below 5 cm", price: 66000, extra: "Food grade coating", stock: 9 },
  { id: crypto.randomUUID(), name: "Wok / Wajan / Kuali 26 cm Deep", category: "Cookware Service", size: "26 cm • height 6-10 cm", price: 77000, extra: "Food grade coating", stock: 9 },
  { id: crypto.randomUUID(), name: "Wok / Wajan / Kuali 28 cm", category: "Cookware Service", size: "28 cm • height 4-8 cm", price: 82500, extra: "Food grade coating", stock: 8 },
  { id: crypto.randomUUID(), name: "Wok / Wajan / Kuali 30 cm", category: "Cookware Service", size: "30 cm • height 4-8 cm", price: 88000, extra: "Food grade coating", stock: 7 },
  { id: crypto.randomUUID(), name: "Wok / Wajan / Kuali 30 cm Deep", category: "Cookware Service", size: "30 cm • height 8-10 cm", price: 93500, extra: "Food grade coating", stock: 7 },
  { id: crypto.randomUUID(), name: "Wok / Wajan / Kuali 32 cm", category: "Cookware Service", size: "32 cm • height 4-8 cm", price: 93500, extra: "Food grade coating", stock: 7 },
  { id: crypto.randomUUID(), name: "Wok / Wajan / Kuali 32 cm Deep", category: "Cookware Service", size: "32 cm • height 8-10 cm", price: 99000, extra: "Food grade coating", stock: 7 },
  { id: crypto.randomUUID(), name: "Wok / Wajan / Kuali 34 cm", category: "Cookware Service", size: "34 cm • height 4-8 cm", price: 99000, extra: "Food grade coating", stock: 6 },
  { id: crypto.randomUUID(), name: "Wok / Wajan / Kuali 34 cm Deep", category: "Cookware Service", size: "34 cm • height 8-10 cm", price: 104500, extra: "Food grade coating", stock: 6 },
  { id: crypto.randomUUID(), name: "Wok / Wajan / Kuali 36 cm", category: "Cookware Service", size: "36 cm • height 8-10 cm", price: 110000, extra: "Food grade coating", stock: 6 },
  { id: crypto.randomUUID(), name: "Double Pan 26 cm", category: "Cookware Service", size: "26 cm", price: 110000, extra: "Food grade coating", stock: 4 },
  { id: crypto.randomUUID(), name: "Double Pan 28 cm", category: "Cookware Service", size: "28 cm", price: 121000, extra: "Food grade coating", stock: 4 },
  { id: crypto.randomUUID(), name: "Double Pan 30 cm", category: "Cookware Service", size: "30 cm", price: 132000, extra: "Food grade coating", stock: 3 }
];

const translations = {
  en: {
    languageCode: "EN",
    brandSubtitle: "Inventory Hub",
    navFeatures: "Features",
    navDashboard: "Dashboard",
    navInventory: "Inventory",
    navMarketing: "Marketing",
    topCta: "Start Managing",
    heroTitle: "Inventory software built around your coating business.",
    heroText: "Track grill recoating jobs, cookware service prices, stock availability, and promo-ready sales content from one clean workspace inspired by modern inventory software layouts.",
    heroCtaPrimary: "Open Workspace",
    heroCtaSecondary: "Use Promo Content",
    heroMetric1: "Grill coating items",
    heroMetric2: "Cookware price rules",
    heroMetric3Strong: "Local",
    heroMetric3: "Offline-friendly storage",
    previewLabel: "Live Snapshot",
    previewTotalStockLabel: "Total stock",
    previewLowStockLabel: "Low stock",
    previewBar1: "Grill coating",
    previewBar2: "Cookware service",
    previewBar3: "Ready to promote",
    businessFitLabel: "Business Fit",
    businessFit1: "Price list turned into searchable inventory",
    businessFit2: "Fast stock in and stock out updates",
    businessFit3: "Built-in WhatsApp and Instagram copy",
    businessFit4: "Works directly from one local HTML file",
    featuresKicker: "Why This Layout",
    featuresTitle: "A more product-style experience, not just a table.",
    featuresText: "The design follows the feel of a modern inventory platform: clear value messaging, operational visibility, and action areas that help sales and admin work happen faster.",
    feature1Label: "Stock Control",
    feature1Title: "Demand-aware inventory view",
    feature1Text: "See available items, low-stock warnings, and inventory value in one glance.",
    feature2Label: "Service Pricing",
    feature2Title: "Structured by product type",
    feature2Text: "Grill coating and cookware services are organized into categories you can filter quickly.",
    feature3Label: "Sales Flow",
    feature3Title: "Marketing built into the system",
    feature3Text: "Copy-ready promo text gives your admins faster responses on WhatsApp and social media.",
    feature4Label: "Business Simplicity",
    feature4Title: "No install required",
    feature4Text: "Open the app locally, keep edits in the browser, and start working immediately.",
    dashboardKicker: "Dashboard",
    dashboardTitle: "Operational overview for daily monitoring",
    statProductsLabel: "Total Products",
    statProductsNote: "All grill and cookware records",
    statStockLabel: "Total Stock Units",
    statStockNote: "Combined quantity on hand",
    statLowLabel: "Low Stock Items",
    statLowNote: "Needs closer attention",
    statValueLabel: "Inventory Value",
    statValueNote: "Based on current seeded price list",
    inventoryKicker: "Inventory Workspace",
    inventoryTitle: "Manage products, prices, and stock",
    productSaveButton: "Save Product",
    movementKicker: "Stock Movement",
    movementTitle: "Quick in/out adjustment",
    movementButton: "Record Movement",
    activityKicker: "Recent Activity",
    activityTitle: "Latest updates",
    benefitsKicker: "Business Benefits",
    benefitsTitle: "Made for coating services, not generic retail.",
    benefitsText: "Your source material is a service price list, so this version keeps the simplicity of service operations while still giving you the structure of inventory software.",
    benefit1Title: "Clear categories",
    benefit1Text: "Separate grill coating and cookware service items without losing pricing detail.",
    benefit2Title: "Faster admin replies",
    benefit2Text: "Marketing text is inside the app, so staff can answer inquiries quickly.",
    benefit3Title: "Low-stock visibility",
    benefit3Text: "Identify popular or limited items before they affect orders.",
    benefit4Title: "Simple future growth",
    benefit4Text: "This base can be extended with customers, invoices, photos, and export features.",
    marketingKicker: "Marketing Toolkit",
    marketingTitle: "Promotion content your admins can use right now",
    spotlightLabel: "Main Promise",
    spotlightTitle: "Restore cookware and grills with a cleaner, food-grade finish.",
    spotlightText: "Jasa Coating helps households, restaurants, and resellers refresh pans, grills, and stainless surfaces with neat recoating work and practical turnaround.",
    captionLabel: "Instagram Caption",
    captionButton: "Copy Caption",
    whatsappLabel: "WhatsApp Promo",
    whatsappButton: "Copy WhatsApp Text",
    salesPointsLabel: "Sales Points",
    grillPricingLabel: "Grill Coating Highlights",
    cookwarePricingLabel: "Cookware Service Pricing",
    contactLabel: "Contact",
    contact1: "WhatsApp Admin 1: 0812-8282-8052 (Alam Sutera)",
    contact2: "WhatsApp Admin 2: 0812-8000-275 (Muara Karang)",
    contact3: "Instagram & Facebook: @jasacoating",
    contact4: "Workdays: Monday to Friday. Saturday and Sunday closed.",
    placeholders: {
      name: "Product name",
      category: "Category",
      size: "Size / diameter",
      price: "Coating price",
      extra: "Extra service / notes",
      stock: "Stock",
      search: "Search by name, category, size",
      movementNote: "Note: customer order / new batch"
    },
    stockFilter: {
      all: "All stock status",
      low: "Low stock",
      in: "In stock",
      empty: "Out of stock"
    },
    movementType: {
      in: "Stock In",
      out: "Stock Out"
    },
    table: {
      product: "Product",
      category: "Category",
      size: "Size",
      price: "Price",
      extra: "Extra Service",
      stock: "Stock",
      actions: "Actions"
    },
    stockPills: {
      empty: "Out of stock",
      low: "Low stock",
      ok: "Healthy stock"
    },
    buttons: {
      edit: "Edit",
      delete: "Delete",
      copiedCaption: "Copied",
      copiedWhatsapp: "Copied"
    },
    messages: {
      noProducts: "No products match the current search and filters.",
      noNote: "No note",
      noActivity: "No stock movement recorded yet.",
      qtyLabel: "Qty",
      movementSaved: "Movement saved for",
      stockOutFailed: "Stock out failed because quantity is bigger than available stock."
    },
    categories: {
      all: "All categories",
      grill: "Grill Coating",
      cookware: "Cookware Service"
    },
    marketing: {
      caption: "Cookware looking dull, peeling, or sticky again? Jasa Coating helps restore pans, grills, and stainless surfaces so they look cleaner, cook better, and feel ready for daily use. Prices start from Rp38.500 for cookware services and Rp50.000 for selected grill coating jobs. Send us a photo, size, and location for an estimate. #jasacoating #coatingpanci #grillservice #recoating",
      whatsapp: "Hello, Jasa Coating provides recoating for cookware, grills, and stainless polishing. Prices start from Rp38.500, food grade coating is available for selected items, and kerak removal starts from Rp10.000. Please send a photo of the item, its size, and your location for a price estimate.",
      salesPoints: [
        "Inner non-stick coating and outer color coating are included in the main service price.",
        "Food grade / FDA approved coating is available for eligible cookware items.",
        "Suitable for household customers, F&B businesses, and cookware resellers.",
        "Additional stainless polishing service starts from Rp10.000 to Rp30.000 depending on difficulty.",
        "Estimated turnaround is 2-3 weeks for household pans, processed on weekdays."
      ],
      grillHighlights: [
        ["Bulgogi / Shabu Grill", "Rp80.000 - Rp85.000"],
        ["Standard Grill Plates", "Rp65.000 - Rp100.000"],
        ["Grill Korea / Maxim", "Rp50.000 - Rp90.000"],
        ["Electric Grill", "Rp75.000 - Rp185.000"],
        ["Kerak Removal", "Rp10.000 - Rp20.000+"]
      ],
      cookwareHighlights: [
        ["Fry Pan / Sauce Pan", "Rp38.500 - Rp115.500"],
        ["Wok / Wajan / Kuali", "Rp66.000 - Rp110.000"],
        ["Double Pan", "Rp110.000 - Rp132.000"],
        ["Stainless Polishing", "Add Rp10.000 - Rp30.000"],
        ["Work Schedule", "Mon-Fri"]
      ]
    }
  },
  id: {
    languageCode: "ID",
    brandSubtitle: "Pusat Inventaris",
    navFeatures: "Fitur",
    navDashboard: "Dashboard",
    navInventory: "Inventaris",
    navMarketing: "Marketing",
    topCta: "Mulai Kelola",
    heroTitle: "Software inventaris yang dibuat untuk bisnis coating Anda.",
    heroText: "Pantau pekerjaan recoating grill, harga layanan cookware, ketersediaan stok, dan konten promosi siap pakai dari satu workspace yang rapi dan modern.",
    heroCtaPrimary: "Buka Workspace",
    heroCtaSecondary: "Pakai Konten Promo",
    heroMetric1: "Item coating grill",
    heroMetric2: "Aturan harga cookware",
    heroMetric3Strong: "Lokal",
    heroMetric3: "Penyimpanan ramah offline",
    previewLabel: "Ringkasan Langsung",
    previewTotalStockLabel: "Total stok",
    previewLowStockLabel: "Stok menipis",
    previewBar1: "Coating grill",
    previewBar2: "Layanan cookware",
    previewBar3: "Siap dipromosikan",
    businessFitLabel: "Cocok untuk Bisnis",
    businessFit1: "Daftar harga diubah menjadi inventaris yang bisa dicari",
    businessFit2: "Update stok masuk dan stok keluar lebih cepat",
    businessFit3: "Template WhatsApp dan Instagram sudah tersedia",
    businessFit4: "Bisa langsung dipakai dari satu file HTML lokal",
    featuresKicker: "Kenapa Layout Ini",
    featuresTitle: "Pengalaman seperti produk software, bukan hanya tabel.",
    featuresText: "Desain ini mengikuti nuansa platform inventaris modern: pesan nilai yang jelas, visibilitas operasional, dan area aksi yang membantu admin serta penjualan bergerak lebih cepat.",
    feature1Label: "Kontrol Stok",
    feature1Title: "Tampilan inventaris yang peka permintaan",
    feature1Text: "Lihat item tersedia, peringatan stok rendah, dan nilai inventaris dalam satu pandangan.",
    feature2Label: "Harga Layanan",
    feature2Title: "Tersusun berdasarkan jenis produk",
    feature2Text: "Layanan coating grill dan cookware diatur dalam kategori yang mudah difilter.",
    feature3Label: "Alur Penjualan",
    feature3Title: "Marketing menyatu di dalam sistem",
    feature3Text: "Teks promo siap pakai membantu admin membalas WhatsApp dan media sosial lebih cepat.",
    feature4Label: "Sederhana untuk Bisnis",
    feature4Title: "Tidak perlu instalasi",
    feature4Text: "Buka aplikasi secara lokal, simpan editan di browser, dan langsung gunakan.",
    dashboardKicker: "Dashboard",
    dashboardTitle: "Ringkasan operasional untuk pemantauan harian",
    statProductsLabel: "Total Produk",
    statProductsNote: "Semua data grill dan cookware",
    statStockLabel: "Total Unit Stok",
    statStockNote: "Jumlah kuantitas yang tersedia",
    statLowLabel: "Item Stok Rendah",
    statLowNote: "Perlu perhatian lebih",
    statValueLabel: "Nilai Inventaris",
    statValueNote: "Berdasarkan price list awal yang dimuat",
    inventoryKicker: "Workspace Inventaris",
    inventoryTitle: "Kelola produk, harga, dan stok",
    productSaveButton: "Simpan Produk",
    movementKicker: "Pergerakan Stok",
    movementTitle: "Penyesuaian masuk/keluar cepat",
    movementButton: "Simpan Pergerakan",
    activityKicker: "Aktivitas Terbaru",
    activityTitle: "Update terakhir",
    benefitsKicker: "Manfaat Bisnis",
    benefitsTitle: "Dibuat untuk jasa coating, bukan retail umum.",
    benefitsText: "Sumber data Anda adalah daftar harga layanan, jadi versi ini tetap sederhana untuk operasional jasa sambil memberi struktur seperti software inventaris.",
    benefit1Title: "Kategori jelas",
    benefit1Text: "Pisahkan item coating grill dan layanan cookware tanpa kehilangan detail harga.",
    benefit2Title: "Balasan admin lebih cepat",
    benefit2Text: "Teks marketing ada di dalam aplikasi, jadi staf bisa membalas pertanyaan dengan cepat.",
    benefit3Title: "Visibilitas stok rendah",
    benefit3Text: "Kenali item populer atau terbatas sebelum memengaruhi pesanan.",
    benefit4Title: "Mudah dikembangkan",
    benefit4Text: "Dasar ini bisa diperluas dengan pelanggan, invoice, foto, dan fitur ekspor.",
    marketingKicker: "Toolkit Marketing",
    marketingTitle: "Konten promosi yang bisa langsung dipakai admin",
    spotlightLabel: "Janji Utama",
    spotlightTitle: "Pulihkan cookware dan grill dengan hasil yang lebih bersih dan food-grade.",
    spotlightText: "Jasa Coating membantu rumah tangga, restoran, dan reseller menyegarkan panci, grill, dan permukaan stainless dengan recoating yang rapi dan turnaround yang praktis.",
    captionLabel: "Caption Instagram",
    captionButton: "Salin Caption",
    whatsappLabel: "Promo WhatsApp",
    whatsappButton: "Salin Teks WhatsApp",
    salesPointsLabel: "Poin Penjualan",
    grillPricingLabel: "Highlight Harga Coating Grill",
    cookwarePricingLabel: "Harga Layanan Cookware",
    contactLabel: "Kontak",
    contact1: "WhatsApp Admin 1: 0812-8282-8052 (Alam Sutera)",
    contact2: "WhatsApp Admin 2: 0812-8000-275 (Muara Karang)",
    contact3: "Instagram & Facebook: @jasacoating",
    contact4: "Hari kerja: Senin sampai Jumat. Sabtu dan Minggu tutup.",
    placeholders: {
      name: "Nama produk",
      category: "Kategori",
      size: "Ukuran / diameter",
      price: "Harga coating",
      extra: "Layanan tambahan / catatan",
      stock: "Stok",
      search: "Cari berdasarkan nama, kategori, ukuran",
      movementNote: "Catatan: pesanan pelanggan / batch baru"
    },
    stockFilter: {
      all: "Semua status stok",
      low: "Stok rendah",
      in: "Tersedia",
      empty: "Stok habis"
    },
    movementType: {
      in: "Stok Masuk",
      out: "Stok Keluar"
    },
    table: {
      product: "Produk",
      category: "Kategori",
      size: "Ukuran",
      price: "Harga",
      extra: "Layanan Tambahan",
      stock: "Stok",
      actions: "Aksi"
    },
    stockPills: {
      empty: "Stok habis",
      low: "Stok rendah",
      ok: "Stok aman"
    },
    buttons: {
      edit: "Ubah",
      delete: "Hapus",
      copiedCaption: "Tersalin",
      copiedWhatsapp: "Tersalin"
    },
    messages: {
      noProducts: "Tidak ada produk yang cocok dengan pencarian dan filter saat ini.",
      noNote: "Tanpa catatan",
      noActivity: "Belum ada pergerakan stok.",
      qtyLabel: "Qty",
      movementSaved: "Pergerakan tersimpan untuk",
      stockOutFailed: "Stok keluar gagal karena jumlah melebihi stok yang tersedia."
    },
    categories: {
      all: "Semua kategori",
      grill: "Coating Grill",
      cookware: "Layanan Cookware"
    },
    marketing: {
      caption: "Cookware terlihat kusam, coating terkelupas, atau grill restoran mulai lengket lagi? Jasa Coating siap membantu recoating panci, grill, dan poles stainless agar tampil lebih rapi, lebih nyaman dipakai, dan siap untuk penggunaan harian. Harga mulai Rp38.500 untuk layanan cookware dan Rp50.000 untuk coating grill tertentu. Kirim foto barang, ukuran, dan lokasi Anda untuk estimasi harga. #jasacoating #coatingpanci #grillservice #recoating",
      whatsapp: "Halo, Jasa Coating melayani recoating cookware, grill, dan poles stainless. Harga mulai Rp38.500, coating food grade tersedia untuk item tertentu, dan layanan buang kerak mulai Rp10.000. Silakan kirim foto barang, ukuran, dan lokasi Anda untuk estimasi harga.",
      salesPoints: [
        "Coating anti lengket bagian dalam dan coating warna bagian luar sudah termasuk dalam harga utama.",
        "Coating food grade / FDA approved tersedia untuk item cookware yang memenuhi syarat.",
        "Cocok untuk pelanggan rumah tangga, bisnis F&B, dan reseller cookware.",
        "Layanan poles stainless tambahan mulai Rp10.000 sampai Rp30.000 tergantung tingkat kesulitan.",
        "Estimasi pengerjaan 2-3 minggu untuk panci rumah tangga, diproses pada hari kerja."
      ],
      grillHighlights: [
        ["Bulgogi / Shabu Grill", "Rp80.000 - Rp85.000"],
        ["Plat Grill Standar", "Rp65.000 - Rp100.000"],
        ["Grill Korea / Maxim", "Rp50.000 - Rp90.000"],
        ["Grill Listrik", "Rp75.000 - Rp185.000"],
        ["Buang Kerak", "Rp10.000 - Rp20.000+"]
      ],
      cookwareHighlights: [
        ["Fry Pan / Sauce Pan", "Rp38.500 - Rp115.500"],
        ["Wok / Wajan / Kuali", "Rp66.000 - Rp110.000"],
        ["Double Pan", "Rp110.000 - Rp132.000"],
        ["Poles Stainless", "Tambah Rp10.000 - Rp30.000"],
        ["Jadwal Kerja", "Senin-Jumat"]
      ]
    }
  }
};

const appState = {
  products: loadProducts(),
  movementLog: loadMovementLog(),
  language: loadLanguage()
};

const inventoryBody = document.querySelector("#inventory-body");
const categoryFilter = document.querySelector("#category-filter");
const searchInput = document.querySelector("#search-input");
const stockFilter = document.querySelector("#stock-filter");
const productForm = document.querySelector("#product-form");
const movementForm = document.querySelector("#movement-form");
const movementProduct = document.querySelector("#movement-product");
const movementAlert = document.querySelector("#movement-alert");
const movementLog = document.querySelector("#movement-log");
const langEnButton = document.querySelector("#lang-en");
const langIdButton = document.querySelector("#lang-id");

function t() {
  return translations[appState.language];
}

function currencyFormatter() {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  });
}

function loadProducts() {
  const stored = localStorage.getItem("jasa-coating-products");
  return stored ? JSON.parse(stored) : seedProducts;
}

function saveProducts() {
  localStorage.setItem("jasa-coating-products", JSON.stringify(appState.products));
}

function loadMovementLog() {
  const stored = localStorage.getItem("jasa-coating-movement-log");
  return stored ? JSON.parse(stored) : [];
}

function saveMovementLog() {
  localStorage.setItem("jasa-coating-movement-log", JSON.stringify(appState.movementLog));
}

function loadLanguage() {
  return localStorage.getItem("jasa-coating-language") || "en";
}

function saveLanguage() {
  localStorage.setItem("jasa-coating-language", appState.language);
}

function translateCategory(category) {
  if (category === "Grill Coating" || category === "Coating Grill") {
    return t().categories.grill;
  }
  if (category === "Cookware Service" || category === "Layanan Cookware") {
    return t().categories.cookware;
  }
  return category;
}

function getFilteredProducts() {
  const search = searchInput.value.trim().toLowerCase();
  const category = categoryFilter.value;
  const stockStatus = stockFilter.value;

  return appState.products.filter((product) => {
    const haystack = [
      product.name,
      product.category,
      translateCategory(product.category),
      product.size,
      product.extra
    ].join(" ").toLowerCase();

    const matchesSearch = haystack.includes(search);
    const matchesCategory = category === "all" || product.category === category;
    const matchesStock =
      stockStatus === "all" ||
      (stockStatus === "low" && product.stock > 0 && product.stock <= 3) ||
      (stockStatus === "in" && product.stock > 0) ||
      (stockStatus === "empty" && product.stock === 0);

    return matchesSearch && matchesCategory && matchesStock;
  });
}

function getStockPill(stock) {
  if (stock === 0) return `<span class="pill empty">${t().stockPills.empty}</span>`;
  if (stock <= 3) return `<span class="pill low">${t().stockPills.low}</span>`;
  return `<span class="pill ok">${t().stockPills.ok}</span>`;
}

function renderInventory() {
  const filteredProducts = getFilteredProducts();
  const formatter = currencyFormatter();

  inventoryBody.innerHTML = filteredProducts.length ? filteredProducts.map((product) => `
    <tr>
      <td>
        <strong>${product.name}</strong><br>
        ${getStockPill(product.stock)}
      </td>
      <td>${translateCategory(product.category)}</td>
      <td>${product.size}</td>
      <td>${formatter.format(product.price)}</td>
      <td>${product.extra || "-"}</td>
      <td>${product.stock}</td>
      <td>
        <div class="row-actions">
          <button class="button secondary" data-edit="${product.id}" type="button">${t().buttons.edit}</button>
          <button class="button secondary" data-delete="${product.id}" type="button">${t().buttons.delete}</button>
        </div>
      </td>
    </tr>
  `).join("") : `
    <tr>
      <td colspan="7">${t().messages.noProducts}</td>
    </tr>
  `;
}

function renderCategoryOptions() {
  const selectedValue = categoryFilter.value;
  const categories = [...new Set(appState.products.map((item) => item.category))];
  categoryFilter.innerHTML = `<option value="all">${t().categories.all}</option>` + categories
    .map((category) => `<option value="${category}">${translateCategory(category)}</option>`)
    .join("");
  categoryFilter.value = categories.includes(selectedValue) ? selectedValue : "all";
}

function renderStockFilterOptions() {
  const selectedValue = stockFilter.value;
  stockFilter.innerHTML = `
    <option value="all">${t().stockFilter.all}</option>
    <option value="low">${t().stockFilter.low}</option>
    <option value="in">${t().stockFilter.in}</option>
    <option value="empty">${t().stockFilter.empty}</option>
  `;
  stockFilter.value = ["all", "low", "in", "empty"].includes(selectedValue) ? selectedValue : "all";
}

function renderMovementOptions() {
  const selectedValue = movementProduct.value;
  movementProduct.innerHTML = appState.products
    .map((product) => `<option value="${product.id}">${product.name}</option>`)
    .join("");
  movementProduct.value = appState.products.some((product) => product.id === selectedValue)
    ? selectedValue
    : (appState.products[0]?.id || "");
}

function renderMovementTypeOptions() {
  const movementType = document.querySelector("#movement-type");
  const selectedValue = movementType.value;
  movementType.innerHTML = `
    <option value="in">${t().movementType.in}</option>
    <option value="out">${t().movementType.out}</option>
  `;
  movementType.value = ["in", "out"].includes(selectedValue) ? selectedValue : "in";
}

function renderStats() {
  const totalProducts = appState.products.length;
  const totalStock = appState.products.reduce((sum, item) => sum + Number(item.stock), 0);
  const lowStock = appState.products.filter((item) => item.stock > 0 && item.stock <= 3).length;
  const totalValue = appState.products.reduce((sum, item) => sum + (item.price * item.stock), 0);
  const formatter = currencyFormatter();

  document.querySelector("#stat-products").textContent = totalProducts;
  document.querySelector("#stat-stock").textContent = totalStock;
  document.querySelector("#stat-low").textContent = lowStock;
  document.querySelector("#stat-value").textContent = formatter.format(totalValue);
  document.querySelector("#hero-stock").textContent = totalStock;
  document.querySelector("#hero-low").textContent = lowStock;
}

function renderMovementLog() {
  const items = [...appState.movementLog].reverse().slice(0, 8);
  movementLog.innerHTML = items.length ? items.map((entry) => `
    <article class="log-item">
      <strong>${entry.productName}</strong>
      <p>${entry.type === "in" ? t().movementType.in : t().movementType.out} • ${t().messages.qtyLabel} ${entry.qty}</p>
      <p>${entry.note || t().messages.noNote}</p>
      <p>${entry.date}</p>
    </article>
  `).join("") : `<p>${t().messages.noActivity}</p>`;
}

function renderMarketing() {
  document.querySelector("#caption-copy").textContent = t().marketing.caption;
  document.querySelector("#whatsapp-copy").textContent = t().marketing.whatsapp;
  document.querySelector("#sales-points").innerHTML = t().marketing.salesPoints
    .map((point) => `<li>${point}</li>`)
    .join("");
  document.querySelector("#grill-pricing").innerHTML = t().marketing.grillHighlights
    .map(([label, value]) => `<div class="price-row"><span>${label}</span><strong>${value}</strong></div>`)
    .join("");
  document.querySelector("#cookware-pricing").innerHTML = t().marketing.cookwareHighlights
    .map(([label, value]) => `<div class="price-row"><span>${label}</span><strong>${value}</strong></div>`)
    .join("");
}

function applyLanguageToPage() {
  const current = t();

  document.documentElement.lang = appState.language;
  document.title = "Jasa Coating Inventory Hub";

  const textMap = {
    "brand-subtitle": current.brandSubtitle,
    "nav-features": current.navFeatures,
    "nav-dashboard": current.navDashboard,
    "nav-inventory": current.navInventory,
    "nav-marketing": current.navMarketing,
    "top-cta": current.topCta,
    "hero-title": current.heroTitle,
    "hero-text": current.heroText,
    "hero-cta-primary": current.heroCtaPrimary,
    "hero-cta-secondary": current.heroCtaSecondary,
    "hero-metric-1": current.heroMetric1,
    "hero-metric-2": current.heroMetric2,
    "hero-metric-3-strong": current.heroMetric3Strong,
    "hero-metric-3": current.heroMetric3,
    "preview-label": current.previewLabel,
    "preview-total-stock-label": current.previewTotalStockLabel,
    "preview-low-stock-label": current.previewLowStockLabel,
    "preview-bar-1": current.previewBar1,
    "preview-bar-2": current.previewBar2,
    "preview-bar-3": current.previewBar3,
    "business-fit-label": current.businessFitLabel,
    "business-fit-1": current.businessFit1,
    "business-fit-2": current.businessFit2,
    "business-fit-3": current.businessFit3,
    "business-fit-4": current.businessFit4,
    "features-kicker": current.featuresKicker,
    "features-title": current.featuresTitle,
    "features-text": current.featuresText,
    "feature-1-label": current.feature1Label,
    "feature-1-title": current.feature1Title,
    "feature-1-text": current.feature1Text,
    "feature-2-label": current.feature2Label,
    "feature-2-title": current.feature2Title,
    "feature-2-text": current.feature2Text,
    "feature-3-label": current.feature3Label,
    "feature-3-title": current.feature3Title,
    "feature-3-text": current.feature3Text,
    "feature-4-label": current.feature4Label,
    "feature-4-title": current.feature4Title,
    "feature-4-text": current.feature4Text,
    "dashboard-kicker": current.dashboardKicker,
    "dashboard-title": current.dashboardTitle,
    "stat-products-label": current.statProductsLabel,
    "stat-products-note": current.statProductsNote,
    "stat-stock-label": current.statStockLabel,
    "stat-stock-note": current.statStockNote,
    "stat-low-label": current.statLowLabel,
    "stat-low-note": current.statLowNote,
    "stat-value-label": current.statValueLabel,
    "stat-value-note": current.statValueNote,
    "inventory-kicker": current.inventoryKicker,
    "inventory-title": current.inventoryTitle,
    "product-save-button": current.productSaveButton,
    "movement-kicker": current.movementKicker,
    "movement-title": current.movementTitle,
    "movement-button": current.movementButton,
    "activity-kicker": current.activityKicker,
    "activity-title": current.activityTitle,
    "benefits-kicker": current.benefitsKicker,
    "benefits-title": current.benefitsTitle,
    "benefits-text": current.benefitsText,
    "benefit-1-title": current.benefit1Title,
    "benefit-1-text": current.benefit1Text,
    "benefit-2-title": current.benefit2Title,
    "benefit-2-text": current.benefit2Text,
    "benefit-3-title": current.benefit3Title,
    "benefit-3-text": current.benefit3Text,
    "benefit-4-title": current.benefit4Title,
    "benefit-4-text": current.benefit4Text,
    "marketing-kicker": current.marketingKicker,
    "marketing-title": current.marketingTitle,
    "spotlight-label": current.spotlightLabel,
    "spotlight-title": current.spotlightTitle,
    "spotlight-text": current.spotlightText,
    "caption-label": current.captionLabel,
    "caption-button": current.captionButton,
    "whatsapp-label": current.whatsappLabel,
    "whatsapp-button": current.whatsappButton,
    "sales-points-label": current.salesPointsLabel,
    "grill-pricing-label": current.grillPricingLabel,
    "cookware-pricing-label": current.cookwarePricingLabel,
    "contact-label": current.contactLabel,
    "contact-1": current.contact1,
    "contact-2": current.contact2,
    "contact-3": current.contact3,
    "contact-4": current.contact4,
    "th-product": current.table.product,
    "th-category": current.table.category,
    "th-size": current.table.size,
    "th-price": current.table.price,
    "th-extra": current.table.extra,
    "th-stock": current.table.stock,
    "th-actions": current.table.actions
  };

  Object.entries(textMap).forEach(([id, value]) => {
    const node = document.getElementById(id);
    if (node) {
      node.textContent = value;
    }
  });

  document.querySelector("#name").placeholder = current.placeholders.name;
  document.querySelector("#category").placeholder = current.placeholders.category;
  document.querySelector("#size").placeholder = current.placeholders.size;
  document.querySelector("#price").placeholder = current.placeholders.price;
  document.querySelector("#extra").placeholder = current.placeholders.extra;
  document.querySelector("#stock").placeholder = current.placeholders.stock;
  document.querySelector("#search-input").placeholder = current.placeholders.search;
  document.querySelector("#movement-note").placeholder = current.placeholders.movementNote;

  langEnButton.classList.toggle("is-active", appState.language === "en");
  langIdButton.classList.toggle("is-active", appState.language === "id");

  renderStockFilterOptions();
  renderMovementTypeOptions();
  renderMarketing();
}

function resetForm() {
  productForm.reset();
  document.querySelector("#edit-id").value = "";
  applyLanguageToPage();
}

function handleProductSubmit(event) {
  event.preventDefault();

  const payload = {
    id: document.querySelector("#edit-id").value || crypto.randomUUID(),
    name: document.querySelector("#name").value.trim(),
    category: document.querySelector("#category").value.trim(),
    size: document.querySelector("#size").value.trim(),
    price: Number(document.querySelector("#price").value),
    extra: document.querySelector("#extra").value.trim(),
    stock: Number(document.querySelector("#stock").value)
  };

  const editId = document.querySelector("#edit-id").value;

  if (editId) {
    appState.products = appState.products.map((item) => item.id === editId ? payload : item);
  } else {
    appState.products.push(payload);
  }

  saveProducts();
  refreshUI();
  resetForm();
}

function handleTableActions(event) {
  const editId = event.target.dataset.edit;
  const deleteId = event.target.dataset.delete;

  if (editId) {
    const item = appState.products.find((product) => product.id === editId);
    if (!item) return;

    document.querySelector("#edit-id").value = item.id;
    document.querySelector("#name").value = item.name;
    document.querySelector("#category").value = item.category;
    document.querySelector("#size").value = item.size;
    document.querySelector("#price").value = item.price;
    document.querySelector("#extra").value = item.extra;
    document.querySelector("#stock").value = item.stock;
    window.scrollTo({ top: document.querySelector("#inventory").offsetTop - 20, behavior: "smooth" });
  }

  if (deleteId) {
    appState.products = appState.products.filter((product) => product.id !== deleteId);
    saveProducts();
    refreshUI();
  }
}

function handleMovementSubmit(event) {
  event.preventDefault();

  const productId = movementProduct.value;
  const type = document.querySelector("#movement-type").value;
  const qty = Number(document.querySelector("#movement-qty").value);
  const note = document.querySelector("#movement-note").value.trim();
  const product = appState.products.find((item) => item.id === productId);

  if (!product) return;
  if (type === "out" && product.stock < qty) {
    movementAlert.textContent = t().messages.stockOutFailed;
    return;
  }

  product.stock = type === "in" ? product.stock + qty : product.stock - qty;

  appState.movementLog.push({
    productName: product.name,
    type,
    qty,
    note,
    date: new Date().toLocaleString(appState.language === "id" ? "id-ID" : "en-US")
  });

  saveProducts();
  saveMovementLog();
  movementAlert.textContent = `${t().messages.movementSaved} ${product.name}.`;
  movementForm.reset();
  document.querySelector("#movement-qty").value = 1;
  refreshUI();
  applyLanguageToPage();
}

function setLanguage(language) {
  appState.language = language;
  saveLanguage();
  movementAlert.textContent = "";
  applyLanguageToPage();
  refreshUI();
}

function refreshUI() {
  renderCategoryOptions();
  renderMovementOptions();
  renderInventory();
  renderStats();
  renderMovementLog();
}

function wireCopyButtons() {
  document.querySelectorAll("[data-copy-target]").forEach((button) => {
    button.addEventListener("click", async () => {
      const target = document.querySelector(`#${button.dataset.copyTarget}`);
      const text = target.textContent.trim();
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const helper = document.createElement("textarea");
        helper.value = text;
        helper.setAttribute("readonly", "");
        helper.style.position = "absolute";
        helper.style.left = "-9999px";
        document.body.appendChild(helper);
        helper.select();
        document.execCommand("copy");
        document.body.removeChild(helper);
      }

      button.textContent = button.dataset.copyTarget === "caption-copy"
        ? t().buttons.copiedCaption
        : t().buttons.copiedWhatsapp;

      setTimeout(() => {
        button.textContent = button.dataset.copyTarget === "caption-copy"
          ? t().captionButton
          : t().whatsappButton;
      }, 1500);
    });
  });
}

searchInput.addEventListener("input", renderInventory);
categoryFilter.addEventListener("change", renderInventory);
stockFilter.addEventListener("change", renderInventory);
productForm.addEventListener("submit", handleProductSubmit);
movementForm.addEventListener("submit", handleMovementSubmit);
inventoryBody.addEventListener("click", handleTableActions);
langEnButton.addEventListener("click", () => setLanguage("en"));
langIdButton.addEventListener("click", () => setLanguage("id"));

applyLanguageToPage();
refreshUI();
wireCopyButtons();
