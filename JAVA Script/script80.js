// let obj = {
//     a : 1,
//     b : "vivek"
// }

// console.log(obj)

// let animal = {
//     eats : true
// };


// let rabbit = {
//     jumps : true
// };
 
// rabbit.__proto__ = animal;

class Animal{
   
    constructor(name){
        this.name = name
        console.log("object is created")
    }
   
    jumps(){
        console.log("kood raha hun")
    }
   
    sleeps(){
        console.log("so raha hun")
    }
}

class lion extends Animal{

}

let a = new Animal("bunny");
console.log(a)

let l = new lion("sheru")
console.log(l)