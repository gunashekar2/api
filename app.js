const express = require('express');
const path = require('path');
const app = express();
const port = process.env.PORT || 8085;
const fs = require('fs');


//----exercise-1---//

app.get('/api/exercise1', (req, res) => {
    console.log("HI")
    res.sendFile(path.join(__dirname, 'lib', 'index.html'));
});

//-----exercise-2----//
app.get('/api/exercise2', (req, res) => {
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
                <title>Table</title>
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

//----------exercise 3-----------//
// app.get('/', (req,res) => {
//     res.send(`Append the following to url to get the required response: /home - for home page /about - for about page /contact - for contact page`)
// })
app.get('/api/exercise3/pages/home' , (req, res) => {
    //res.sendFile(path.join(__dirname, 'lib', 'home.html'));
      res.sendFile(path.join(__dirname, 'lib', 'home.html'));
})

app.get('/api/exercise3/pages/about', (req,res) => {
    res.sendFile(path.join(__dirname, 'lib', 'about.html'))
})
app.get('/api/exercise3/pages/contact', (req, res) => {
    res.sendFile(path.join(__dirname, 'lib', 'contact.html'))
})
console.log(path.join(__dirname, 'lib', 'contact.html'));


//------------exercise 4------//

app.use(express.static(path.join(__dirname, 'public')))

app.listen(9000, () => {
    console.log(`Server listening at port 9000`);
});
