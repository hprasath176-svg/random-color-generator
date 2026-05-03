var box=document.getElementById("box")
var btn=document.getElementById("btn1")
btn.addEventListener("click",function(){
     let randomnumber=(Math.floor(Math.random()*16777216)).toString(16);
     document.body.style.backgroundColor="#"+randomnumber
     box.innerHTML="#"+randomnumber
})