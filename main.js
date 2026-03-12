let name = document.querySelector("#name");
let price = document.querySelector("#price");
let city = document.querySelector("#city");
let btn = document.querySelector("#btn");

let container = document.querySelector(".container");

btn.addEventListener("click", () => {
  let obj = {
    name: name.value,
    price: price.value,
    city: city.value,
    id: Date.now(),
  };

  let data = JSON.parse(localStorage.getItem("user")) || [];
  data.push(obj);
  localStorage.setItem("user", JSON.stringify(data));

  name.value = "";
  price.value = "";
  city.value = "";
});

function readTask() {
  container.innerHTML = "";
  let data = JSON.parse(localStorage.getItem("user")) || [];
  data.forEach((el) => {
    console.log(el.name);
    let name1 = document.createElement("h3");
    let price1 = document.createElement("h4");
    let city1 = document.createElement("h4");
    let btn = document.createElement("button");
    let div = document.createElement("div");

    name1.textContent = el.name;
    price1.textContent = el.price;
    city1.textContent = el.city;
    btn.textContent = "delete";

    btn.style.color = "orange";
    btn.style.background = "yellow";
    btn.style.borderRadius = "10px";
    btn.style.border = "none";
    btn.style.width = "100px";
    btn.style.height = "50px";

    div.style.width = "200px";
    div.style.height = "200px";
    div.style.borderRadius = "20px";
    div.style.border = "2px solid blue";
    div.style.background = "pink";

    div.style.textAlign = "center";

    container.style.display = "flex";
    container.style.gap = "30px";
    container.style.flexWrap = "wrap";
    container.style.margin = "50px";

    btn.addEventListener("click", () => {
      deleteTask(el.id);
    });
  });
}
readTask();
