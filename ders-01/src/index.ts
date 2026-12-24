import express from "express";                 // 1

const app = express();                         // 2

app.get("/hakkinda", (req, res) => {           // 3
    res.json({ app: "Not API", version: 1 });    // 4
});

app.get("/health", (req, res) => {
    res.json({ "status": "ok" });
});

app.get("/hello/:name", (req, res) => {
    const name = req.params.name
    res.json({ "message": `Merhaba ${name}` });
})

app.get("/time", (req, res) => {
    const date = new Date()
    res.json({ time: date.toISOString() });
})

app.get("/isim", (req, res) => {
    const name = "remzi";
    res.json({ name: name.toUpperCase() });
});

app.listen(3000, () => {                       // 5ƒ
    console.log("Sunucu hazır");
});