const express = require("express");
const axios = require("axios");

const app = express();

app.get("/", (req, res) => {
    res.send("Price Tracker is running!");
});

app.get("/test", async (req, res) => {
    try {
        const botToken = process.env.BOT_TOKEN;
        const chatId = process.env.CHAT_ID;

        const message = "✅ Price Tracker Telegram test successful!";

        await axios.post(
            `https://api.telegram.org/bot${botToken}/sendMessage`,
            {
                chat_id: chatId,
                text: message
            }
        );

        res.send("Telegram notification sent!");
    } catch (error) {
        res.status(500).send("Telegram error");
    }
});

app.listen(process.env.PORT || 3000, () => {
    console.log("Server started");
});
