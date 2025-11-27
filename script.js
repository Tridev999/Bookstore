let recepie = document.getElementById("recepie");
let selected = document.getElementById("selected");
let Allbooks = document.getElementById("Allbooks");
let Addrecepie = document.getElementById("Addrecepie");
let store = JSON.parse(localStorage.getItem('object')) ?? [];
////////////////////////////////////////////////////
let form = document.getElementById("form");
let submit = document.getElementById("submit12");
let urlRecepie = document.getElementById("urlRecepie");
let rating = document.getElementById("rating");
let uname = document.getElementById("uname");
let cuisine = document.getElementById("cuisine");
let reviewCount = document.getElementById("reviewCount");
let container = document.getElementById("container");
//////////////////////////////////////////////////////
let review123 = document.getElementById("review123");
let revieworder = document.getElementById("revieworder");
const Lowtohigh12 = document.getElementById("Lowtohigh");
const ten = document.getElementById("ten");
const fifty = document.getElementById("fifty");
const hundred = document.getElementById("hundred");
///////////////////////////////////////////////////////
const deletecard = document.getElementById("delete");
const displayId = document.getElementById("displayId");
const idDelete = document.getElementById("idDelete");
const dbtn = document.getElementById("dbtn");
function display(recname) {
    // recname.forEach(product=>{
    //     store.push(product)
    // })
    let data = ``;
    recname.forEach(product => {
        data += `<div class="card">
                <div class="divimg">
                <img src=${product.image}>
                <span class="rating">${product.rating}&starf;</span>
                </div>
                <div id="desc">
                    <p class="name">${product.name}</p>
                    <p class="cusine">${product.cuisine}</p>
                    <p class="review_count">${product.reviewCount}</p>
                </div>
            </div>`
        recepie.innerHTML = data;
    })
    // recepie.innerHTML = data;
}
function fetchitems() {
    fetch("https://dummyjson.com/recipes")
        .then(res => res.json())
        .then(data => {
            display(data.recipes);
            return data;
        })
        .then(data => data.recipes.forEach(product => {
            store.push(product)
        }))
}
if (store.length === 0) {
    fetchitems();
}
else {
    display(store);
}
selected.addEventListener("change", () => {
    display(store.filter(product => product.cuisine == selected.value))
})
Allbooks.addEventListener("click", () => {
    // store.push(getting)
    display(store);
    recepie.style.display = "flex";
    revieworder.style.display = "none";
    form.style.display = "none";
})
review123.addEventListener("click", () => {
    revieworder.style.display = "block";
    // container.style.display = "none";
})
Lowtohigh12.addEventListener("click", () => {
    let dummy = [...store]
    dummy.sort((a, b) => a.reviewCount - b.reviewCount);
    display(dummy)
})
ten.addEventListener("click", () => {
    let dummy = store.filter(data => data.reviewCount < 10);
    display(dummy)
})
fifty.addEventListener("click", () => {
    let dummy = store.filter(data => data.reviewCount < 50);
    display(dummy)
})
hundred.addEventListener("click", () => {
    let dummy = store.filter(data => data.reviewCount < 100);
    display(dummy)
})
Addrecepie.addEventListener("click", () => {
    // obj = {
    //     name: "Biriyani"
    // }
    // store.push(obj)
    recepie.style.display = "none";
    form.style.display = "flex";

})
// let btn = document.getElementById("btn");
submit.addEventListener("click", (e) => {
    e.preventDefault();
    let newrecepie = { name: uname.value.trim(), cuisine: cuisine.value.trim(), image: urlRecepie.value.trim(), rating: rating.value.trim(), reviewCount: reviewCount.value.trim() }
    // window.location.replace("/")
    store.push(newrecepie)
    localStorage.setItem("object", JSON.stringify(store))
})
function carddel(store){
    let data = ``
    store.forEach(del => {
        data += `<p>${del.id}---------${del.name}</p>`
    })
    displayId.innerHTML = data;
}
let dummy1 = [...store]
deletecard.addEventListener("click", () => {
    inId.style.display = "Block";
    dbtn.style.display = "Block";
    idDelete.style.display = "Block";
    recepie.style.display = "none";
    revieworder.style.display = "none";
    carddel(store)
})
dbtn.addEventListener("click", (e) => {
    e.preventDefault();
    store = store.filter(obj=>obj.id!=inId.value);
    localStorage.setItem("object",JSON.stringify(store));
    carddel(store)
})

