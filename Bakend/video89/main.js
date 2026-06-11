const express = require('express')
const birds = require('./routes/blog')


const { rootCertificates } = require('node:tls')
const app = express()
const port = 3000

app.use(express.static("public"))
app.use('/blog', blog)


app.get('/', (req, res) => {    
    console.log("Hey its a get request!!")
    res.send('Hello World! Vivek')
})

app.post('/', (req, res) => {
    console.log("Hey its a post request!!")
    res.send('Hello World! Post')
})

app.put('/', (req, res) => {
    console.log("Hey its a put request!!")
    res.send('Hello World! Vivek')
})

app.get('/index.html', (req, res) => {
    console.log("Hey its index.html")
    res.sendFile('templates/index.html', {root:__dirname})
})
app.get("/api", (req, res) => {
    res.json({a: 1, b:2, c:3, d:4})
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
