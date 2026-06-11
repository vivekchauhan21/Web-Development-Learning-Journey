console.log("Vivek")

// let bhupendrajogis = document.getElementsByClassName("box")

// console.log(bhupendrajogis)

// bhupendrajogis[2].style.backgroundColor = "purple"

// document.getElementById("redbox").style.backgroundColor = "red"

// document.querySelector(".box").style.backgroundColor = "green";

console.log(document.querySelectorAll(".box"))

document.querySelectorAll(".box").forEach(e=>{
    e.style.backgroundColor = "green";
})
