async function sleep() {
    new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve(45)
        }, 1000);
    })
}

function sum(a , b , c ) {
    return a + b + c;
}

(async function main() {
    console.log(a1)
    // let a  = await sleep()
    // console.log(a)
    // let b  = await sleep()
    // console.log(b);

    // [x , y, ...rest] = [1 , 2 , 3 ,4 , 5 ,6 , 7]
    // console.log(x, y, rest)


    let obj = {
        a: 1,
        b: 33,
        c: 32
    }

    let { a, b } = obj
    console.log(a, b)

    let arr = [1, 5, 6]
    console.log(arr[0] + arr[1] + arr[2])
    
    var a1 = 5

})()


