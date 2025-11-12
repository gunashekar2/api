const express = require('express');
const app = express();
const fs = require('fs');
const path = require('path');


app.use(express.static(path.join(__dirname, 'public')))

app.listen(80, () => {
    console.log("Server running at port: 80");
})