let tasks = JSON.parse(localStorage.getItem("tasks")) || []

function renderTasks(){

let list = document.getElementById("taskList")

if(!list) return

list.innerHTML=""

tasks.forEach((task,i)=>{

let li = document.createElement("li")

li.innerHTML = task + " <button onclick='deleteTask("+i+")'>Delete</button>"

list.appendChild(li)

})

localStorage.setItem("tasks", JSON.stringify(tasks))

}

function addTask(){

let input = document.getElementById("taskInput")

if(!input) return

if(input.value.trim() === "") return

tasks.push(input.value)

input.value=""

renderTasks()

}

function deleteTask(i){

tasks.splice(i,1)

renderTasks()

}

renderTasks()



let products = [
{name:"Laptop",price:75000,category:"tech"},
{name:"Smartphone",price:30000,category:"tech"},
{name:"JavaScript Book",price:800,category:"books"},
{name:"CSS Mastery Book",price:600,category:"books"},
{name:"Headphones",price:2000,category:"accessories"},
{name:"Keyboard",price:1500,category:"accessories"}
]

let filteredProducts = [...products]

function displayProducts(){

let list = document.getElementById("productList")

if(!list) return

list.innerHTML=""

filteredProducts.forEach(p=>{

let div = document.createElement("div")

div.className="product"

div.innerHTML = `
<h3>${p.name}</h3>
<p>Category: ${p.category}</p>
<p>Price: ₹${p.price}</p>
`

list.appendChild(div)

})

}

function filterProducts(){

let category = document.getElementById("categoryFilter").value

filteredProducts = products.filter(p => category==="all" || p.category===category)

displayProducts()

}

function sortProducts(){

let type = document.getElementById("sortPrice").value

if(type==="low"){
filteredProducts.sort((a,b)=>a.price-b.price)
}

if(type==="high"){
filteredProducts.sort((a,b)=>b.price-a.price)
}

displayProducts()

}

displayProducts()