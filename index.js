let tasks=[];
let input =document.getElementById('taskInput');

let addBtn = document.getElementById("addBtn");

addBtn.addEventListener("click",function(){
  if(input.value=="")
    return;
  tasks.push(input.value);
  input.value="";
show();
})

function show(){

  let sho=document.getElementById("taskList")
  let li=document.createElement("li");
  li.textContent=tasks[tasks.length-1];
  li.dataset.text = tasks[tasks.length-1]
  li.className="task";
  let check=document.createElement("input");
check.type="checkbox";

          li.appendChild(check);

    sho.appendChild(li);
    
   

      li.appendChild(delet(li));
        li.appendChild(editt(li));
       
      
           
}

function delet(li){
const dele=document.createElement("button");
  dele.textContent="Delete";
   dele.style.color="white";
   dele.addEventListener("click",function(){
  li.remove();
   });
   return dele;
}


function editt(li){
const edi=document.createElement("button");
edi.textContent="Edit";
edi.style.color="white";
edi.addEventListener("click",function()
{
  input.value=li.dataset.text;
  li.remove();
})
return edi;
}