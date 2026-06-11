let arr = [1, 13 ,15,20,17]
// let newArr = []
// for (let index = 0; index < arr.length; index++) {
//     const element = arr[index];
//     newArr.push(element**2)
// }
// console.log(newArr)


let newArr = arr.map((e,index,arr)=>{
    return e**2
})
console.log(newArr)


const GreaterThanSeven = (e)=>{
    if(e>15){
        return true
    }
    return false
}
console.log(newArr.filter(GreaterThanSeven))

Array.from("Vivek")