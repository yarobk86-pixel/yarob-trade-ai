const express = require("express");

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    status: "online",
    project: "YAROB TRADE",
    message: "YAROB AI server is running"
  });
});

app.post("/chat", async (req, res) => {
  const message = req.body.message;

  if (!message) {
    return res.status(400).json({
      error: "Please enter a message"
    });
  }

  res.json({
    reply: "تم استلام رسالتك بنجاح. سيتم ربط الذكاء الاصطناعي الحقيقي لاحقاً."
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("YAROB TRADE server running on port " + PORT);
});
