import express from "express";
import fetch from "node-fetch";

const app = express();
app.use(express.json());

const API_KEY = process.env.API_KEY;
const UNIVERSE_ID = process.env.UNIVERSE_ID;

app.post("/create-product", async (req, res) => {
  try {
    const { amount } = req.body;

    if (!amount || amount < 5) {
      return res.status(400).json({ error: "Invalid amount" });
    }

    const response = await fetch(
      `https://apis.roblox.com/developer-products/v1/universes/${UNIVERSE_ID}/developerproducts`,
      {
        method: "POST",
        headers: {
          "x-api-key": API_KEY,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: `Purchase ${amount}`,
          priceInRobux: amount,
          description: `Custom purchase ${amount} Robux`,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(500).json(data);
    }

    res.json({ id: data.id });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

app.listen(3000, () => {
  console.log("Server running");
});
