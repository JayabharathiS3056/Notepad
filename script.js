// TODAY 22/05/2025(THURSDAY) 
//  THIS IS OUR BOOKSKY PROJECT
// Coding starts here

// selecting button,popupbox,overlay
var popupbox=document.querySelector(".popupbox")
var overlay=document.querySelector(".overlay")
var addbtn =document.querySelector(".addbtn")
addbtn.addEventListener("click",function(){
    popupbox.style.display="block"
     overlay.style.display="block"
})

// selecting discardbtn
var discard=document.getElementById("discardpop")
discard.addEventListener("click",function(event){
    event.preventDefault()
     popupbox.style.display="none"
     overlay.style.display="none"
})

// selecting overall container,addbookpop,titleinput,authorinput,textinput
var container=document.querySelector(".container")
var addbook=document.getElementById("addbookpop")
var booktitle=document.getElementById("titleinput")
var bookauthor=document.getElementById("authorinput")
var booktext=document.getElementById("textinput")

addbook.addEventListener("click",function(event){
    event.preventDefault()
    var div=document.createElement("div")
    div.setAttribute("class","book-cont")
    div.innerHTML=`<h2>${booktitle.value}</h2> 
    <h5>${bookauthor.value}</h5>
    <p>${booktext.value}</p>
    <button onclick="deletebook(event)">Delete</button>`
    container.append(div)
    popupbox.style.display="none"
     overlay.style.display="none"
})


function deletebook(event)
{
    event.target.parentElement.remove()
}