const form = document.querySelector(".item-form");
const input = document.querySelector("#item-input");
const itemCount = document.querySelector(".item-count");
const shoppingList = document.querySelector(".shopping-list");
const clearButton = document.querySelector(".clear-button");

form.addEventListener("submit", (event) => {
 event.preventDefault();

 