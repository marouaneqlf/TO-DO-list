
let input = document.querySelector(".input");
let submit = document.querySelector(".add");
let afichher = document.querySelector(".tasks");
let arrayoftasks = [];
//chek ela local storage wesh khwya ola 3mra
if(localStorage.getItem("tasks")){
    arrayoftasks = JSON.parse(localStorage.getItem("tasks"));
} 
// submit tasck
submit.addEventListener("click",()=>{ 
    // chek input khwya ola 3mra ila knt 3mra 
    // ila clickina khwi lina input men text lqdim
if(input.value !== "" ){// add tasks to arrays
    addtaskToarray(input.value); // ay haja tktbat atmche lhad l function 
    input.value = "";
} 
});

// dekchi li ay ketbo client anchdoha nhtoha f array dylna
function addtaskToarray(texttask){
// task data : 
const task = {
 id: Date.now(),  // tarikh ela chkel id
 title : texttask ,  // par default y3ni maatinah hta qima  radi y3mr nichan dekchi li f input hit khchina dekchi f function 
 competed : false,
};
// push this task in array :
arrayoftasks.push(task); // arrys deja khwya ila drna push atkhed awl qima hit hia asln khwya
// add tasks to page : appel function
addelementtopage(arrayoftasks); // parameter dyl function c pas grave ndiroha hna hit kyn scoop global ay qraha
// add tasks to localstorage: appel function
adddatatolocalstorage(arrayoftasks);// khchina function li feha data f function dyal locastorage
};

function addelementtopage(){
    // nkhwiw dev men data lqdima bash my tkhrbqch lena  mea loop
    afichher.innerHTML ="";
    // looping ela array of tasks
    arrayoftasks.forEach((task)=>{
        let div = document.createElement("div");
        div.className  = "valuetasks";
        div.setAttribute("data-id",task.id); // jabnah men objet 
        div.appendChild(document.createTextNode(task.title)); // radi yjib title men objet omen ba3d textnode radi tkhchih f div
        console.log(div);
        // creat delzet botton
        let span = document.createElement("span");
        span.className ="del";
        // append botton l div
        span.append(document.createTextNode("delete​"));
        div.append(span);
        // add task div to div
        afichher.appendChild(div);
    });
};

 function adddatatolocalstorage(arrayoftasks){// function deja feha les donnes omdeclarinha lfoq
  window.localStorage.setItem("tasks",JSON.stringify(arrayoftasks));
 };

 function getdatatolocalstorage(){
   let data = window.localStorage.getItem("tasks");
   if(data){
    let fixdata = JSON.parse(data);
   addelementtopage(fixdata); 
   }
 } 

 // delet tsks elementt
 afichher.addEventListener("click",(e)=>{
    if(e.target.classList.contains("del")){
         // remove from localstorage
        deletfromlocalstorage(e.target.parentElement.getAttribute("data-id"));
        //remove from page
        e.target.parentElement.remove(); 
    }
 });
 // filter delet
 function deletfromlocalstorage(taskid){
    arrayoftasks = arrayoftasks.filter((task)=> task.id != taskid)
    adddatatolocalstorage(arrayoftasks);
 }