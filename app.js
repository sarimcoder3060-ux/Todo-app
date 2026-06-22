let input = document.querySelector(".input")
let btn = document.getElementById("btn")
let list = document.querySelector(".list")
let btn2 = document.getElementById("btn2")

function addHandler() {

    if(!input.value){
        alert("Enter task")
        return;
    }

    let bar = document.createElement("li")
    bar.innerText = input.value
    bar.id += input.value
    
    

    let del = document.createElement("span")
    let edit = document.createElement("span")
    let opt = document.createElement("div")
    opt.className = "opt"
    del.innerText = "Delete"
    edit.innerText = "Edit"
    del.className = "delete"
    edit.className = "edit"
    opt.appendChild(edit)
    opt.appendChild(del)
    bar.appendChild(opt)
    list.appendChild(bar)

    //set attributes

    del.setAttribute("onclick" , "singleDelete(this)")
    edit.setAttribute("onclick","editButton(this)")




    input.value = ""    
}

function deleteAll(){
  list.innerHTML = ""
  
}

function singleDelete(e){
   let li = e.parentNode.parentNode
   list.removeChild(li)

}
function editButton(e){
    let li = e.parentNode.parentNode
    input.value = li.id
    list.removeChild(li)

   
}

btn.addEventListener("click",addHandler)
btn2.addEventListener("click",deleteAll)