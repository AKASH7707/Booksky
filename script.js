// Select elements
var popupOverlay = document.getElementById("popup-overlay");
var popupBox = document.getElementById("popup-box");
var addPopupButton = document.getElementById("add-popup-button");
var cancelPopup = document.getElementById("cancel-popup");
var addBook = document.getElementById("add-book");

var container = document.getElementById("container");
var bookTitleInput = document.getElementById("book-title-input");
var bookAuthorInput = document.getElementById("book-author-input");
var bookDescriptionInput = document.getElementById("book-description-input");

// Open popup
addPopupButton.addEventListener("click", function () {
  popupOverlay.style.display = "block";
  popupBox.style.display = "block";
});

// Close popup
cancelPopup.addEventListener("click", function (event) {
  event.preventDefault();
  popupOverlay.style.display = "none";
  popupBox.style.display = "none";
});

// Add book
addBook.addEventListener("click", function (event) {
  event.preventDefault();

  // Create book card
  var div = document.createElement("div");
  div.setAttribute("class", "book-container");
  div.innerHTML = `
      <h2>${bookTitleInput.value}</h2>
      <h5>${bookAuthorInput.value}</h5>
      <p>${bookDescriptionInput.value}</p>
      <button onclick="deleteBook(event)">Delete</button>
  `;

  container.append(div);

  // Reset & Close
  bookTitleInput.value = "";
  bookAuthorInput.value = "";
  bookDescriptionInput.value = "";
  popupOverlay.style.display = "none";
  popupBox.style.display = "none";
});

// Delete book
function deleteBook(event) {
  event.target.parentElement.remove();
}
