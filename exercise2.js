const express = require('express');
const path = require('path')
const fs = require('fs');
const app = express();
app.use(express.static(path.join(__dirname, 'public')))



app.get('/', (req, res) => {
    res.setHeader('Content-type',
    'text/html');
    fs.readFile('./lib/users.txt', "utf-8", (err, data) => {
        if(err){
            console.log(err);
        }else {
            const users = data.split('\r');
            const headers = users[0];
            const details = users.slice(1).filter(line => line.trim() !== '');
            console.log(details)
            let tableHtml = `<!DOCTYPE html>
            <html lang="en">
            
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>Document</title>
                <!-- <link href="../public/styles.css" rel="stylesheet" /> -->
                <link rel="stylesheet" href="exercise2.css" />
            </head>
            
            <body>
                <table>
                    <tr>
            `
            
            const headings = headers.split('|')
            headings.forEach((h) => {
                tableHtml += `\n          <th>${h}</th>\n`
            })
            tableHtml += `</tr>`
            details.forEach((detail) => {
            
                tableHtml += `<tr>`
                const eachUser = detail.split('|')
                eachUser.forEach((userDetail) => {
                    tableHtml += `\n        <td>${userDetail}</td>\n`
                })
                tableHtml += `\n</tr>`           
            })
            
            tableHtml += `</table> 
            </body>
            </html>`
            console.log(tableHtml)
            res.send(tableHtml)
            
        }
        
    });
    
    
})

app.listen('80', () => {
    console.log("Server Listening at port 80")
})