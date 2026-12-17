const textTytul = document.getElementById("texttytul");
const myDatePicker = document.getElementById("myDatePicker");
const myButton = document.getElementById("myButton");
const myListView = document.getElementById("myListview");
function myButton_Click() {
    const tytul = textTytul.value.trim();
    const termin = myDatePicker.value;
    if (!tytul) {
        alert("Podaj tytuł!");
        return;
    }
    const item = document.createElement("li");
    item.textContent = termin ? `${tytul} - ${termin}` : tytul;
    myListView.appendChild(item);
    textTytul.value = "";
    myDatePicker.value = "";
    textTytul.focus();
}
myButton.addEventListener("click", myButton_Click);
export {};
