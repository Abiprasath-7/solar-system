const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const port = 5000;


const planets = JSON.parse(fs.readFileSync("data.json", "utf-8"));

app.use(express.static(path.join(__dirname, "public")));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.get("/", (req, res) => {
    // const planet = "Mercury";
    res.render("home", { planet: planets[0], planets });
});

app.get("/:name", (req, res) => {
    const planetName = req.params.name;
    const planet = planets.find(p => p.name.toLowerCase() == planetName.toLowerCase());
    // console.log(planet);
    res.render("home", { planet, planets });
});

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
