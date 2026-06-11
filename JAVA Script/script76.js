// async function getData(){
//     return new Promise((resolve, reject)=>{
//         setTimeout(()=>{
//             resolve(455);
//         }, 3500);
//     })
// }
async function getData(){
    let x = await fetch('https://jsonplaceholder.typicode.com/todos/1')
    let data = await x.json()
    console.log(data)
}
  
async function main(){

    console.log("Loading modules")
    
    console.log("Load something else")
    
    console.log("Load data")
    
    let data = await getData()
    
    console.log("data")    
    
    console.log("task 2") 
    
    console.log("process data")
}

main()

// data.then((v)=>{

// console.log("data")    
// console.log("task 2") 

// console.log("process data")
    
// })

