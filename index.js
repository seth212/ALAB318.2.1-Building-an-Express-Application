import express from "express";

import path from "path";
import { dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));

// Part 2 - Installed Middleware to log every request

import morgan from "morgan"; 

const app = express();
const port = 3000

app.use(morgan("dev"));

// Setting view engine

app.set("view engine", "ejs");

app.use(express.static(path.join(__dirname, "public")));

// Send a simple "success" response

app.post("/submit", (req, res) => {

    console.log(req.body);

    res.send("Success!");

})



// Create at least two different view templates for your chosen view engine

app.get('/', (req, res) => { 
    res.render('home', { title: 'App', message: 'Welcome!' }); });
app.get('/about', (req, res) => { 
    res.render('about', { title: 'App', message: 'Welcome!' }); });

// Within your routes, include at least one instance of a route parameter that modifies what is rendered to the client.
app.get("/download", (req, res) => {
  const filePath = path.join(__dirname, "public", "images", "car.jpg");

  res.download(filePath);
});


app.get("/:name", (req, res) => {
  res.render("about", {
    name: req.params.name
  });
});

// Tell server which port to listen on
app.listen(port, () => {

  console.log(`Server is running on port ${port}`);

});

