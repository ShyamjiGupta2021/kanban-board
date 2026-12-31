// // alert("Starting JavaScript")
// // prompt("enter your name")
// console.log('hello world')

// const a  = document.querySelector("#x")
// a.innerText = 'hello'
// console.log(a)

// function btn(){
//     console.log("button clicked")

// }

// a.addEventListener('click', btn)

// const b = document.querySelector('h1')
// b.style.backgroundColor = "pink"
// console.log(b)

// function clchange(){
//     b.style.backgroundColor="red"
// }

// b.addEventListener("mouseover", clchange)
// b.addEventListener("mouseleave", (ch)=>{b.style.backgroundColor='pink'})
// console.log(document)

// const x = document.querySelector("body")
// const y = document.createElement("header")
// x.append(y) 
// y.innerText="hello world"
// console.log(x)


// while(true){
// a = prompt("enter your age!")
// if(a=="bye"){
//     break
// }
// if(a>=18){
//     alert("congrats! you are eligible for driving licence")
// }
// else if(a<0){
//     console.error("invalaid age!")
//     alert("invalaid age!")
// }
// else{
//     alert("sorry! but you are not eligible")
// }
// }


// a = document.querySelector("main")
// let div = a.createElement("div")
// div.outerText = "<h1> hello!</h1>"
// a.append(div)
// console.log(document)


let a = document.querySelector("#x");
let b = document.getElementsByClassName('c');


a.addEventListener("click", ()=>{
    let x = document.createElement("div");
    x.id = "task-" + Date.now();
    x.className = 'task';
    x.style.height = "10%";
    x.style.width ='90%';
    x.style.backgroundColor = 'white';
    x.style.margin= '10px 0px 5px 2%';
    x.style.border='solid black 2px';
    x.style.borderRadius = '50px';
    x.style.boxShadow = ' 5px 5px black'
    x.draggable = true;


    let y = prompt("enter your task!")   
    let z = document.createElement("h3")
    z.innerText = y;
    z.style.fontFamily="cursive"
    x.appendChild(z);
    x.style.display = 'flex'
    x.style.justifyContent = 'center'
    x.style.alignItems = 'center'


    document.querySelector("#c1").appendChild(x)

    
// dragStart!
    x.addEventListener("dragstart", (e) => {
        console.log("dragstart");
        e.dataTransfer.setData("text/plain", e.target.id);
    });

// dragEnd

    x.addEventListener("dragend", () => {
        console.log("dragend");
    });


    for(coln of b){
        coln.addEventListener('dragover',(e)=>{
            console.log('dragover');
            e.preventDefault();
        })
        coln.addEventListener('dragenter',()=>{
            console.log('dragenter');
        })
        coln.addEventListener('dragleave',()=>{
            console.log('dragleave');
        })
        coln.addEventListener('drop',(e)=>{
             e.preventDefault();

            console.log("drop");

            let taskId = e.dataTransfer.getData("text/plain");

            let draggedTask = document.getElementById(taskId);

            if (draggedTask) {
                e.currentTarget.appendChild(draggedTask);
            }
        })
    }

})










