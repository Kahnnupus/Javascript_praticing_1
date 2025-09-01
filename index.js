const InputItem = document.getElementById('input-item');
const ItemDaLista = document.getElementById('lista-de-compras');  
const addButton = document.getElementById('adicionar-item');
let counter = 0;

addButton.addEventListener('click', (evento) => {
    evento.preventDefault();
    if (InputItem.value === "") {
        alert("Por favor, insira um item na lista.");
        return;
    }
    const itemlista = document.createElement('li');
    const containerItemLista = document.createElement('div');
    containerItemLista.classList.add("lista-item-container");
    const inputCheckbox = document.createElement("input");
    inputCheckbox.type = "checkbox";
    inputCheckbox.id = "checkbox" + counter++;
    const nomeProduto = document.createElement('p');
    nomeProduto.innerText = InputItem.value;

    
    containerItemLista.appendChild(inputCheckbox);
    containerItemLista.appendChild(nomeProduto);
    itemlista.appendChild(containerItemLista);
    ItemDaLista.appendChild(itemlista);


});