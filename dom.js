let paragraphTag = document.getElementsByTagName("p");
let container = document.querySelector(".container"); // Lấy thẻ <div class="container">
let titleElement = document.querySelector("#title"); // Lấy thẻ <h1> có id là "title"
console.log(titleElement.textContent);


titleElement.innerText = "Nguyễn Phú Quí - khóa Web 25A";
container.appendChild(titleElement); // Thêm thẻ <h1> vào thẻ <div class="container">

let spanElement = document.createElement("span");
spanElement.innerHTML = "<span>Hello</span>";
container.appendChild(spanElement); // Thêm thẻ <span> vào thẻ <div class="container">


let btnAdd = document.getElementById("btn-add");
let containerLast = document.querySelector(".container-last");
console.log(btnAdd);
let list = [];


let inputField = document.getElementById("input");
inputField.addEventListener("input", () => {
  console.log(inputField.value); // In ra giá trị của ô input khi người dùng nhập
});

btnAdd.addEventListener("click", () => {
  let newElement = document.createElement("p");
  newElement.innerText = inputField.value;
  list.push(inputField.value); // Thêm giá trị vào mảng list
  containerLast.appendChild(newElement); // Thêm thẻ <p> mới vào thẻ <div class="container-last">
  inputField.value = ""; // Xóa nội dung ô input sau khi thêm
});


function bindingEvent() {
  list.forEach((item) => {
    let newElement = document.createElement("p");
    newElement.innerText = item;
    containerLast.appendChild(newElement); // Thêm thẻ <p> mới vào thẻ <div class="container-last">
  });
}
document.addEventListener("DOMContentLoaded", () => {});



let a = [];
a.push(1);
console.log(a); // In ra mảng a
a.push(2);
console.log(a); // In ra mảng a sau khi thêm phần tử mới
a.push(3);
console.log(a);
a.unshift(4);
console.log(a);

