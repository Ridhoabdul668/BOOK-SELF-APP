// main.js

const STORAGE_KEY = "BOOKSHELF_APPS";
let books = [];

// 🔹 Cek dukungan localStorage
function isStorageExist() {
  if (typeof Storage === undefined) {
    alert("Browser kamu tidak mendukung local storage");
    return false;
  }
  return true;
}

// 🔹 Simpan data ke localStorage
function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
  document.dispatchEvent(new Event("ondatasaved"));
}

// 🔹 Ambil data dari localStorage
function loadData() {
  const serializedData = localStorage.getItem(STORAGE_KEY);
  if (serializedData !== null) {
    books = JSON.parse(serializedData);
  }
  document.dispatchEvent(new Event("ondataloaded"));
}

// 🔹 Buat ID unik
function generateId() {
  return +new Date();
}

// 🔹 Buat objek buku
function generateBookObject(id, title, author, year, isComplete) {
  return { id, title, author, year: Number(year), isComplete };
}

// 🔹 Cari buku berdasarkan ID
function findBook(bookId) {
  return books.find((book) => book.id === bookId);
}

// 🔹 Cari index buku berdasarkan ID
function findBookIndex(bookId) {
  return books.findIndex((book) => book.id === bookId);
}

// 🔹 Render daftar buku
function refreshDataFromBooks() {
  const incompleteBookList = document.getElementById("incompleteBookList");
  const completeBookList = document.getElementById("completeBookList");

  incompleteBookList.innerHTML = "";
  completeBookList.innerHTML = "";

  for (const book of books) {
    const bookElement = makeBookElement(book);
    if (!book.isComplete) {
      incompleteBookList.append(bookElement);
    } else {
      completeBookList.append(bookElement);
    }
  }
}

// 🔹 Buat elemen buku
function makeBookElement(book) {
  const bookTitle = document.createElement("h3");
  bookTitle.setAttribute("data-testid", "bookItemTitle");
  bookTitle.innerText = book.title;

  const bookAuthor = document.createElement("p");
  bookAuthor.setAttribute("data-testid", "bookItemAuthor");
  bookAuthor.innerText = `Penulis: ${book.author}`;

  const bookYear = document.createElement("p");
  bookYear.setAttribute("data-testid", "bookItemYear");
  bookYear.innerText = `Tahun: ${book.year}`;

  const actionContainer = document.createElement("div");

  // Tombol pindah rak
  const completeButton = document.createElement("button");
  completeButton.setAttribute("data-testid", "bookItemIsCompleteButton");
  completeButton.innerText = book.isComplete ? "Belum selesai dibaca" : "Selesai dibaca";

  completeButton.addEventListener("click", () => {
    book.isComplete = !book.isComplete;
    saveData();
    refreshDataFromBooks();
  });

  // Tombol hapus
  const deleteButton = document.createElement("button");
  deleteButton.setAttribute("data-testid", "bookItemDeleteButton");
  deleteButton.innerText = "Hapus Buku";

  deleteButton.addEventListener("click", () => {
    const bookIndex = findBookIndex(book.id);
    if (bookIndex !== -1) {
      books.splice(bookIndex, 1);
      saveData();
      refreshDataFromBooks();
    }
  });

  // Tombol edit (opsional, bisa dikembangkan)
  const editButton = document.createElement("button");
  editButton.setAttribute("data-testid", "bookItemEditButton");
  editButton.innerText = "Edit Buku";
  editButton.addEventListener("click", () => {
    alert("Fitur edit bisa kamu kembangkan sendiri 😉");
  });

  actionContainer.append(completeButton, deleteButton, editButton);

  const container = document.createElement("div");
  container.setAttribute("data-bookid", book.id);
  container.setAttribute("data-testid", "bookItem");
  container.append(bookTitle, bookAuthor, bookYear, actionContainer);

  return container;
}

// 🔹 Tambah buku dari form
function addBook() {
  const title = document.getElementById("bookFormTitle").value;
  const author = document.getElementById("bookFormAuthor").value;
  const year = document.getElementById("bookFormYear").value;
  const isComplete = document.getElementById("bookFormIsComplete").checked;

  const id = generateId();
  const bookObject = generateBookObject(id, title, author, year, isComplete);

  books.push(bookObject);
  saveData();
  refreshDataFromBooks();
}

// 🔹 Cari buku berdasarkan judul
function searchBook(keyword) {
  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(keyword.toLowerCase())
  );

  const incompleteBookList = document.getElementById("incompleteBookList");
  const completeBookList = document.getElementById("completeBookList");

  incompleteBookList.innerHTML = "";
  completeBookList.innerHTML = "";

  for (const book of filteredBooks) {
    const bookElement = makeBookElement(book);
    if (!book.isComplete) {
      incompleteBookList.append(bookElement);
    } else {
      completeBookList.append(bookElement);
    }
  }
}

// 🔹 Event listener utama
document.addEventListener("DOMContentLoaded", () => {
  const bookForm = document.getElementById("bookForm");
  const searchForm = document.getElementById("searchBook");

  bookForm.addEventListener("submit", (event) => {
    event.preventDefault();
    addBook();
    bookForm.reset();
  });

  searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const keyword = document.getElementById("searchBookTitle").value;
    searchBook(keyword);
  });

  if (isStorageExist()) {
    loadData();
  }
});

document.addEventListener("ondataloaded", refreshDataFromBooks);
