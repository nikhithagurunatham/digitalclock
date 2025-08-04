//console.log("welcome to JS")
// const box = document.getElementById("box")
// const heading = document.createElement("h1")
// heading.innerText="this is heading 1"
// const heading2 = document.createElement("h1")
// heading2.innerText="this is heading 2"
// box.appendChild(heading)
// box.appendChild(heading2)
//setTimeout(function,delay)
// const time = setTimeout(()=>{
//     clearInterval(interval)
// },5000)
// const interval=setInterval(()=>{
//     console.log("u can see me after 3 sec")
// },4000)

const time = document.getElementById("timer")
setInterval(()=>{
const sec =new Date().getSeconds()
const min = new Date().getMinutes()
const hrs =new Date().getHours()
time.innerText=`${hrs}:${min}:${sec}` 
},1000)