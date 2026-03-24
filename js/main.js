const inc = document.getElementById("inc");
const dec = document.getElementById("dec");
const res = document.getElementById("res");
const counter = document.getElementById("count");
const buy = document.getElementById("buy");

 let count = 0;

inc.addEventListener("click", function (e){
    e.preventDefault();
    count++;
    counter.textContent = count;
})


dec.addEventListener("click", function (e){
    e.preventDefault();
    if(count > 0){
        count--;
    }
    counter.textContent = count;
})

res.addEventListener("click", function(e){
    e.preventDefault();
    count = 0;
    counter.textContent = count;
    
})

buy.addEventListener("click", function(){
    alert("Sizni Yangi Porsche 911 Turbo S bilan tabriklaymiz va tez orada container orqali yetkazamiz");
})