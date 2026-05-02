var main =document.querySelector("main")
main.addEventListener("mousemove",(elam)=>{
   document.body.style.setProperty("--x",elam.clientX+"px")
   document.body.style.setProperty("--y",elam.clientY+"px")
    
})