const addButton: HTMLButtonElement|null = document.querySelector('#todoAddButton');
const inputTextField: HTMLInputElement|null = document.querySelector('#todoNazwa');
const dateInputField: HTMLInputElement|null = document.querySelector('#todoData');
const todosContainer: HTMLDivElement = document.querySelector('#todoContainer')!;

if(addButton && inputTextField && dateInputField && todosContainer) {
    addButton?.addEventListener('click', (e: PointerEvent) => {
        if(inputTextField.value.trim() == '') {
            return;
        }
        todosContainer!.innerHTML += "<p>"+inputTextField.value+" "+dateInputField.value+"</p>";
        inputTextField.value = '';
    });
}