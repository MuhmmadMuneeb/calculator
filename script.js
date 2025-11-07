let display = document.querySelector(".result")
let btn = document.querySelectorAll(".key");
let arr = Array.from(btn)
// console.log(arr)
let string = '';
arr.forEach(element => {
    element.addEventListener('click',()=>{
        // console.log(element)
        if(element.innerHTML=== '='){
            string = eval(string)
            display.innerHTML=string;
            console.log(string)
        }
        else if(element.innerHTML==='AC'){
            string=''
            display.innerHTML=string
        }
        else if(element.innerHTML==='Del'){
            string=string.slice(0,-1)
            display.innerHTML=string
        }
        else{
            string +=element.innerHTML
            display.innerHTML=string

            console.log(string)
        }
    })
    
});
