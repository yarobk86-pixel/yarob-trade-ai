
const express = require("express");

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    status: "online",
    project: "YAROB TRADE",
    version: "3.0",
    features: [
      "AI Demo Manager",
      "Profit Calculator",
      "Business Assistant"
    ]
  });
});

function yarobManager(message) {
  const text = message.toLowerCase().trim();

  if (/مرحبا|السلام|اهلا|هلا|hello|hi/.test(text)) {
    return "أهلاً بك في YAROB TRADE. كيف أستطيع مساعدتك في تجارتك اليوم؟";
  }

  if (/منتج|منتجات|ابحث|البحث|product/.test(text)) {
    return "أنا جاهز لمساعدتك في دراسة المنتجات. أرسل اسم المنتج أو فكرته. البحث المباشر في eBay سيُفعّل بعد الحصول على صلاحيات المطور.";
  }

  if (/منافس|منافسين|المنافسة/.test(text)) {
    return "يمكنني مساعدتك في تحليل المنافسين وأسعارهم وتقييماتهم. أرسل البيانات المتوفرة لديك.";
  }

  if (/براند|علامة تجارية|مصنع|مورد/.test(text)) {
    return "لنبدأ ببناء براند قوي: ندرس احتياجات العملاء، ونختار المنتج، ونقارن الموردين، ونحدد فرص التحسين.";
  }

  if (/عميل|عملاء|شكوى|مراجعات/.test(text)) {
    return "أرسل شكاوى العملاء أو مراجعاتهم، وسأساعدك في استخراج المشكلات والفرص لتحسين المنتجات.";
  }

  if (/مهمة|مهام|خطة|جدول/.test(text)) {
    return "أخبرني بهدفك التجاري وسأساعدك في تقسيمه إلى مهام وخطوات مرتبة.";
  }

  if (/ebay|ايباي|إيباي/.test(text)) {
    return "YAROB TRADE مخصص للعمل على eBay. أستطيع مساعدتك في التخطيط والتسعير وتجهيز المنتجات.";
  }

  return "أنا مدير YAROB TRADE التجريبي. اسألني عن المنتجات أو المنافسين أو الأرباح أو البراند.";
}

app.post("/chat", (req, res) => {
  const message = req.body.message;

  if (!message || typeof message !== "string") {
    return res.status(400).json({
      error: "Please enter a valid message"
    });
  }

  res.json({
    status: "success",
    reply: yarobManager(message)
  });
});

// حاسبة الأرباح
app.post("/calculate-profit", (req, res) => {
  const {
    sellingPrice,
    productCost,
    shippingCost,
    platformFees,
    otherCosts
  } = req.body;

  const values = [
    sellingPrice,
    productCost,
    shippingCost,
    platformFees,
    otherCosts ?? 0
  ];

  if (
    values.some(value =>
      typeof value !== "number" ||
      !Number.isFinite(value) ||
      value < 0
    ) ||
    sellingPrice <= 0
  ) {
    return res.status(400).json({
      error: "Enter valid positive numeric amounts."
    });
  }

  const totalCosts =
    productCost +
    shippingCost +
    platformFees +
    (otherCosts ?? 0);

  const netProfit = sellingPrice - totalCosts;

  const profitMargin =
    (netProfit / sellingPrice) * 100;

  res.json({
    status: "success",
    currency: "USD",
    sellingPrice,
    totalCosts,
    netProfit: Number(netProfit.toFixed(2)),
    profitMargin: Number(profitMargin.toFixed(2)),
    profitable: netProfit > 0
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("YAROB TRADE server running on port " + PORT);
});
