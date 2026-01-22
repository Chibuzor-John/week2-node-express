
/***** SOLUTION-4c -- ".env for PORT" *****/
require("dotenv").config();

const express = require("express");
const app = express();
const path = require("path");
const PORT = process.env.PORT || 3000;

/***** SOLUTION-4ai -- "JSON parsing" *****/
app.use(express.json());

/*****SOLUTION-7 -- "Custom-Middleware" *****/
app.use((req, res, next) => {
    console.log(`${req.host} ${req.path} ${req.status} - ${new Date()}`);
    next();
});

/***** SOLUTION-1 -- "GET /" *****/
app.get('/', (req, res) => {
    res.send("My Week 2 API!");
});

/***** SOLUTION-2 -- "POST /user" *****/
app.post('/user', (req, res) => {
    const { name, email } = req.body;
    if ( !name || !email ) return res.status(400).send( "Name and Email Required" ); // SOLUTION-4b -- "error handling(400 for missing data)"
    res.json(`Hello ${name}!`);
});

/*****SOLUTION-3 -- "GET /user/:id" *****/
app.get('/user/:id', (req, res) => {
    const id = req.params.id;
    res.send(`User ${id} profile.`);
});

/***** SOLUTION-4aii -- "JSON parsing" *****/
app.post("/info", (req, res) => {
    res.json({ message: req.body })
})

/***** SOLUTION-5 -- "JSON parsing" *****/
app.use(express.static(path.join(__dirname, 'public')))
app.get("/index", (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.htm'))
})


app.listen( PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
