const fs = require("fs")

console.log(fs)
console.log("starting")
// fs.writeFileSync("vivek.txt","Vivek is a good boy")
fs.writeFile("vivek2.txt","Vivek is a good boy" , ()=>{
    console.log("done")
    fs.readFile("vivek2.txt", (error, data)=>{
        console.log(error, data)
    })
    fs.appendFile("vivek.txt","vivekrobo",  (e, d)=>{
        console.log(d)
    })
})
console.log("ending")