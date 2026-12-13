// إعدادات المتجر — عدّل القيم هنا، أو من لوحة الإدارة (اضغط الشعار 7 مرات) ثم «نشر»
window.SHOP = {
  name: "بن حامد ستور",
  tagline: "ملابس هندية • طقوم • معاوز • شيلان",
  address: "",                // العنوان (اكتبه من لوحة الإدارة)
  // رقم الواتساب بالصيغة الدولية بدون + (اليمن 967). مثال: 967770000000
  whatsapp: "",
  phones: [],
  mapsQuery: "",
  currency: "ر.ي",
  deliveryFee: 0,             // 0 = يُحدَّد عند تأكيد الطلب
  freeDeliveryOver: 0,
  giftWrapFee: 0,             // 0 = إخفاء خيار التغليف
  coupons: {},
  // يُملأ تلقائيًا عند البناء على GitHub (المستودع يجب أن يكون Public)
  remote: { repo: "RabieSoft/binhamed_store", branch: "main", file: "catalog.json" },
  announce: "",
  rate: 0,                    // 1 ريال سعودي = كم ريال يمني (0 = يُحسب تلقائيًا من المنتجات)
  version: "1.0",
  dev: { name: "شركة الربيع سوفت", whatsapp: "967733610521", display: "733610521" },
  // حسابات الدفع: cur = YER | SAR | فارغ. أضفها من لوحة الإدارة أو هنا
  payments: [],
  adminPinHash: "",           // فارغ = يطلب إنشاء رمز دخول عند أول فتح للوحة الإدارة
  // الفئة الأولى: نوع القطعة. الفئة الثانية (audiences): لمن
  categories: [
    { id: "indian", name: "ملابس هندية", shape: "kurta" },
    { id: "sets", name: "طقوم هندية", shape: "set" },
    { id: "maawiz", name: "معاوز", shape: "sarong" },
    { id: "shawls", name: "شيلان", shape: "shawl" },
    { id: "shamzan", name: "شمزان", shape: "kurta" }
  ],
  audiences: [
    { id: "men", name: "رجالي" },
    { id: "youth", name: "شبابي" },
    { id: "women", name: "نسائي" }
  ]
};
