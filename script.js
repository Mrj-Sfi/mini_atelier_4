const itemForm = document.querySelector(".item-form");
const itemInput = document.querySelector("#item-input");
const itemCount = document.querySelector(".item-count");
const shoppingList = document.querySelector(".shopping-list");
const clearButton = document.querySelector(".clear-button");


itemForm.addEventListener("submit", (event) => {
 event.preventDefault();
 if (itemInput.value === "") {
 return;
 }
 const shop = document.createElement("li");
 shop.textContent = itemInput.value;
shoppingList.appendChild(shop);
 itemInput.value = "";
});