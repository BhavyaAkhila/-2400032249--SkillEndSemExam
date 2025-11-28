function openModal(title, date, description, image) {
  document.getElementById("modalTitle").textContent = title;
  document.getElementById("modalDate").textContent = "📅 " + date;
  document.getElementById("modalDesc").textContent = description;
  document.getElementById("modalImg").src = image;

  document.getElementById("modalBackdrop").style.display = "flex";
}

function closeModal() {
  document.getElementById("modalBackdrop").style.display = "none";
}

// Close modal when clicking outside box
function backdropClose(event) {
  if (event.target.id === "modalBackdrop") {
    closeModal();
  }
}
