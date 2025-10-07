const form = document.querySelector("form");
const addItemInput = document.getElementById("add-item-input");
const button = document.getElementById("btn-add-button");
const itemsContainer = document.querySelector(".items");
const alertBox = document.querySelector(".alert");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const texto = addItemInput.value.trim();

  if (texto === "") {
    alert("Digite um item antes de adicionar!");
    return;
  }

  const itemHTML = `
    <div class="item">
      <label class="checkbox">
        <input type="checkbox" />
        <span class="checkmark"></span>
        <span class="sr-only">${texto}</span>
      </label>
      <span>${texto}</span>
      <button type="button" class="delete-button">
        <img src="./assets/trash.svg" alt="Remover item" />
      </button>
    </div>
  `;

  itemsContainer.insertAdjacentHTML("beforeend", itemHTML);

  addItemInput.value = "";
});

button.addEventListener("click", () => {
  const texto = addItemInput.value;
});

itemsContainer.addEventListener("click", (event) => {
  if (event.target.closest(".delete-button")) {
    const item = event.target.closest(".item");
    item.remove();
    alertBox.style.display = "flex";

    setTimeout(() => {
      alertBox.style.display = "none";
    }, 1700);
  }
});

alertBox.addEventListener("click", (event) => {
  if (event.target.closest("#button-alert")) {
    alertBox.style.display = "none";
  }
});
