console.log("Hey I am Functions Tutorial")

// function qualities(Name) {
//     console.log("Hey! " + Name + " you are beautiful")
//     console.log("Hey! " + Name + " you are great")
//     console.log("Hey! " + Name + " you are intelligent")
//     console.log("Hey! " + Name + " you are smart")
// }
// qualities("Toxic")

function sum(a, b, c=5){
    // console.log(a+b)
    return  a + b +c
}
result1 = sum(2,3, 1)
result2 = sum(9,8)
result3 = sum(22,37)
console.log("The sum of these two is: ", result1, result2, result3)

const func1 = (x)=>{
    console.log("I am an Arrow function", x)
}
func1(23);
func1(56);
func1(87);
func1(54);