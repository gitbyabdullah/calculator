let display = document.getElementById("display");
let buttons = document.querySelectorAll("button");

buttons.forEach(function(btn){

    btn.addEventListener("click", function(){

        let value = btn.innerText;

        if(value === "C"){
            display.value = "";
        }
        else if(value === "="){
            display.value = eval(display.value);
        }
        else{
            display.value += value;
        }

    });

});
