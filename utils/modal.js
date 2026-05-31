const modal = document.getElementById("modal");
const exitButton = modal.querySelector("span");
const modalText = modal.querySelector("p");

exitButton.addEventListener("click", removeModal);

function removeModal() {
  modal.style.display = "none";
}

function showModal(text) {
  modalText.innerText = text;
  modal.style.display = "flex";
}

export { showModal, removeModal };
