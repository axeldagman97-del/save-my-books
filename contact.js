/*
const input = document.getElementById("item-input");
const button = document.getElementById("add-button");
const itemList = document.getElementById("item-list");

button.addEventListener("click", () => {
    let itemText = input.value.trim();
 
    if (itemText !=="") {
        const listItem = document.createElement("li");
        listItem.textContent = itemText;
        itemList.appendChild(listItem);
        input.value = "";
    }
});



function performMathOperation(tal) {
    console.log ("Avrundat:", Math.round(tal));
    console.log("Uppåt (ceil):", Math.ceil(tal));
    console.log("Nedåt (floor):", Math.floor(tal));
}

performMathOperation(4.3);

*/

function generateRandomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
console.log('Slumptal mellan 1 och 5000:', generateRandomNumber(1, 5000));

$('#changeText').hover(
  function () {
    $(this).css('color', 'blue');
  },
  function () {
    $(this).css('color', 'black');
  }
);

$('#changeText').on('click', function () {
  $('p').text('texten har ändrats med jQuery!');

  $('p').css('background-color', 'yellow');
});
