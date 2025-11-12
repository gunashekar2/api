
const express = require('express');
const app = express();
const fs = require('fs');
const path = require('path');


app.get('/', (req,res) => {
    res.send(`Append the following to url to get the required response: /home - for home page /about - for about page /contact - for contact page`)
})

app.get('/home' , (req, res) => {
    //res.sendFile(path.join(__dirname, 'lib', 'home.html'));
    const data = fs.readFileSync('./lib/home.html', "utf-8")
    res.end(data)
})

app.get('/about', (req,res) => {
    res.sendFile(path.join(__dirname, 'lib', 'about.html'))
})
app.get('/contact', (req, res) => {
    res.sendFile(path.join(__dirname, 'lib', 'contact.html'))
})

app.listen(80, () => {
    console.log("Server running at port: 80");
})