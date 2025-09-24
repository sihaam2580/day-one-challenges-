const cou = document.querySelector("#cou")
const  incr= document.querySelector("#incr")
const dec = document.querySelector("#dec")
const  re= document.querySelector("#re")
let startvalue = 0
incr.addEventListener("click", ()=>{
    startvalue ++
    cou.innerHTML = startvalue
})
dec.addEventListener("click", ()=>{
    if(startvalue>0){

        startvalue --
        cou.innerHTML = startvalue
    }
    
})
re.addEventListener("click", ()=>{
    startvalue = 0
    cou.innerHTML = startvalue
})