let input = document.querySelector("input")
let buttons = document.querySelectorAll('button')
let string = "";
let arr = Array.from(buttons)
arr.forEach(button =>{
    button.addEventListener("click", (e)=>{
        if(e.target.innerHTML == "="){
            string = eval(string)
            input.value = string;
        }else if(e.target.innerHTML == "AC"){
            string = ''
            input.value = string;
        }else if(e.target.classList.contains("fa-delete-left") ||e.target.closest("button")?.querySelector(".fa-delete-left")){
            string = string.substring(0,string.length-1);
            input.value = string;
        }else if (e.target.innerHTML === '±') {
             if (input.value !== '0' && input.value !== '') {
                if (input.value.startsWith('-')) {
                input.value = input.value.substring(1); 
                string = string.substring(1);
               } else {
                 input.value = '-' + input.value; 
                 string = '-' + string;
                      }
          }
} else{
            string+=e.target.innerHTML;
            input.value = string;
        }


        
        
    })
})
window.addEventListener('load', ()=>{
    input.value = 0;
})

let btn = document.querySelector('.function')
console.dir(btn)