let a = prompt("enter first number")

let b = prompt("enter second number")

if (isNaN(a) || isNaN(b)) {
    throw SyntaxError("Sorry this is not allowed")
}

let sum = parseInt(a) + parseInt(b)

function main() {

    // console.log("The sum is : ", sum)
    let x = 2;
    try {
        console.log(sum * x)
        return true;
    } catch (error) {
        console.log("Error hai bhai error")
        return false;
    }
    finally {

        console.log("files are disconnected connections are closed")
    }


}

let c = main()
console.log(c)