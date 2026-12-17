const textTytul = document.getElementById("texttytul") as HTMLInputElement;
const myDatePicker = document.getElementById("myDatePicker") as HTMLInputElement;
const myButton = document.getElementById("myButton") as HTMLButtonElement;
const myListView = document.getElementById("myListview") as HTMLUListElement;

function myButton_Click(): void {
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