import express from "express";
import axios from "axios";

const app = express();
const port = 3000;

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true}));

app.get("/", async (req, res) => {
    try {
        const result = await axios.get("https://secrets-api.appbrewery.com/random");

        res.render("index", {
            secret: result.data.secret,
            user: result.data.username
        });

    } catch (error) {
        console.log(error.message);
        res.send("Error mengambil data");
    }
});

app.post("/search", async (req, res) => {
    try {
        const username = req.body.username;

        const result = await axios.get(`https://secrets-api.appbrewery.com/secrets/${username}`);

        res.render("index", {
            secret: result.data[0].secret,
            user: result.data[0].username
        });

    } catch (error) {
        res.render("index", {
            secret: "User tidak ditemukan",
            user: ""
        });
    }
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
