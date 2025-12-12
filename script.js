let btn = document.querySelector("button");
let grow = 0;
let h2 = document.querySelector("h2");
let inner = document.querySelector(".inner");

let bottxt = document.querySelector(".bottxt");
let span = document.querySelector(".bottxt p span");

btn.addEventListener("click",function(){
    btn.style.pointerEvents = "none"; 
    let timePerPercent = 30 + Math.floor(Math.random()*40);
    let inter = setInterval(()=>{
        grow++;
        // console.log(grow);
        h2.innerHTML = `${grow}%`;
        inner.style.width = `${grow}%`;
    },timePerPercent);
    setTimeout(()=>{
        clearInterval(inter);
        btn.innerHTML = "Downloaded";
        btn.style.opacity = 0.7;
        
        bottxt.style.display = "block"
        span.innerHTML = `${timePerPercent/10}`
    }, timePerPercent * 100); //because we want it to go till 100%
});

