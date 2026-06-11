let button = document.getElementById("btn")

button.addEventListener("dblclick", ()=>{
    // alert("I was clicked, yippi!!!")
    document.querySelector(".box").innerHTML = "<b>Yeah! you were clicked </b>enjoy your click!"
})
button.addEventListener("contextmenu", ()=>{
    // alert("I was clicked, yippi!!!")
alert("Dont hack us by right click")
})
button.addEventListener("keydown", (e)=>{
    // alert("I was clicked, yippi!!!")
    console.log(e.key, e.keyCode)
})