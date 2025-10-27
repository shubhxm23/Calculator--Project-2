let inputBox = document.querySelector("#inputBox");
let buttons = document.querySelectorAll("button");

let expression = "";
buttons.forEach(button =>{
    button.addEventListener("click",function(e){
        const value = e.target.innerHTML;

        if(value === "="){
            try{
                expression = eval(expression) || "";
                inputBox.value = expression;
            }
            catch{
                inputBox.value = "ERROR";
                expression = '';
            }
        }

        else if(value === "AC"){
            expression = "" ; 
            inputBox.value = expression;
        }

        else if(value === "DEL"){
            expression = expression.slice(0,-1);
            inputBox.value = expression;
        }

        else{
            expression = expression + value;
            inputBox.value = expression;
        }
    })
})







