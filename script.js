const btn =  document.getElementById("addBtn");
btn.onclick = function(){
   const n1 = Number(document.getElementById("num1").value);
   const n2 = Number(document.getElementById("num2").value);

    const sum = n1 + n2;

    document.getElementById("result").innerText = "Result: " + sum;
};
const sub =  document.getElementById("subBtn");
sub.onclick = function(){
   const n1 = Number(document.getElementById("num1").value);
   const n2 = Number(document.getElementById("num2").value);

    const sub = n1 - n2;

    document.getElementById("result").innerText = "Result: " + sub;
};
const div =  document.getElementById("divBtn");
div.onclick = function(){
   const n1 = Number(document.getElementById("num1").value);
   const n2 = Number(document.getElementById("num2").value);

   const resTag = document.getElementById("result");
   if(document.getElementById("num1").value === ""){
    resTag.innerText = "Please Enter The Number!";
    resTag.style.color ="red";

   }else if(n2 === 0){
    resTag.innerText = "plese, dont devide with 0";
       resTag.style.color ="red";
   }else{
     const div = n1/n2;
     resTag.innerText = "Result: " + div;
     resTag.style.color = "green";
   }

   
};
const mul =  document.getElementById("mulBtn");
mul.onclick = function(){
   const n1 = Number(document.getElementById("num1").value);
   const n2 = Number(document.getElementById("num2").value);

    const mul = n1 * n2;

    document.getElementById("result").innerText = "Result: " + mul;
};

const restBtn = document.getElementById("resBtn");
restBtn.onclick = function(){
   document.getElementById("num1").value = "";
   document.getElementById("num2").value = "";

   const resTag = document.getElementById("result");
   resTag.innerText = "Result:0";
   resTag.style.color = "black"; 
   alert("All clear!")



};


