const express = require('express')
const app = express()
const port = 3000

app.use(express.static('public'))


//app.get or app.post or app.put or app.delete(path, handler)
app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/about', (req, res) => {
  res.send('Hello World! about')
})

app.get('/blog', (req, res) => {
  res.send('Hello World! blog')
})

app.get('/contact', (req, res) => {
  res.send('Hello World! contact')
})
app.get('/support', (req, res) => {
  res.send('Hello World! support')
})
app.get('/blog/:slug', (req, res) => {
  console.log(req.params)//will return output slug intro-to-vivek
  console.log(req.query)//will return output slug intro-to-vivek
  //logic to fetch {slug} from the db 
  res.send(`Hello ${req.params.slug}`)
})
// app.get('/intro-to-js', (req, res) => {
//   //logic to fetch intro-to-js from the db 
//   res.send('Hello World! js')
// })
// app.get('/intro-to-python', (req, res) => {
//   //logic to fetch intro-to-python from the db 
//   res.send('Hello World! python')
// })

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
