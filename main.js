let books = [];

//DOM//

const bookForm = document.querySelector('#book-form');
const titleInput = document.querySelector('#title');
const authorInput = document.querySelector('#author');
const bookList = document.querySelector('#book-list');
const formMessage = document.querySelector('#form-message');
const emptyMessage = document.querySelector('#empty-message');
const searchInput = document.querySelector('#search');

//== Events ==

bookForm.addEventListener('submit', handleAddBook);
searchInput.addEventListener('input', handleSearch);
bookList.addEventListener('click', handleListClick);

//Functions ===

function handleAddBook(e) {
  e.preventDefault();

  const title = titleInput.value.trim(); //.trim tar bort mellanrum i "string" .value contains default value or a value user types.
  const author = authorInput.value.trim();

  if (title === '' || author === '') {
    showMessage('Alla fält måste fyllas i', 'error');
    return;
  }

  const newBook = {
    id: Date.now(),
    title,
    author,
  };

  books.push(newBook);
  renderBooks(books);

  bookForm.reset();
  showMessage('Book added', 'Success');
}

function showMessage(text, type) {
  formMessage.textContent = text;
  formMessage.className = type;
}

function renderBooks(bookArray) {
  bookList.innerHTML = '';

  if (bookArray.length === 0) {
    emptyMessage.style.display = 'block';
    return;
  } else {
    emptyMessage.style.display = 'none';
  }
  bookArray.forEach((book) => {
    const li = document.createElement('li');
    li.dataset.id = book.id;

    li.innerHTML = `
    <strong>${book.title}</strong> - ${book.author}
    <button class="delete-btn"> Ta bort </button>
    `;

    bookList.appendChild(li);
  });
}

function handleListClick(e) {
  if (e.target.classList.contains('delete-btn')) {
    const id = Number(e.target.closest('li').dataset.id);

    books = books.filter((book) => book.id !== id);
    renderBooks(books);
  }
}

function handleSearch(e) {
  const searchTerm = e.target.value.toLowerCase();

  const filteredBooks = books.filter(
    (book) =>
      book.title.toLowerCase().includes(searchTerm) ||
      book.author.toLowerCase().includes(searchTerm)
  );

  renderBooks(filteredBooks);
}

const welcomeMessage = document.querySelector('#welcome-message');

setTimeout(() => {
  if (welcomeMessage) {
    welcomeMessage.textContent = 'WELCOME TO YOUR DIGITAL LIBRARY!';
    welcomeMessage.className = 'SUCCESS';
  }
}, 5000);

//klickräknare

let count = 0;

const NrButton = document.getElementById('klick-knapp');
const display = document.getElementById('resultat');
const rekordDisplay = document.getElementById('rekord');

document.addEventListener('DOMContentLoaded', () => {
  const sparatMax = localStorage.getItem('maxTal');

  if (sparatMax) {
    document.getElementById('rekord').textContent =
      ' Högsta Rekord: ' + sparatMax;
  }
});

NrButton.addEventListener('click', () => {
  let tal = Math.floor(Math.random() * 5000) + 1;
  let sparatRekord = localStorage.getItem('maxTal');
  let rekordSiffra = sparatRekord ? parseInt(sparatRekord) : 0;

  display.textContent = ' Du fick talet: ' + tal;

  if (tal > rekordSiffra) {
    localStorage.setItem('maxTal', tal);
    rekordDisplay.textContent = ' Rekordet är: ' + rekordSiffra;
  }
  display.style.color =
    tal > 250 ? 'var(--pastel-pink)' : 'var(--terminal-text)';
});

//Hämta användardata från API och visa i lista.
const apiBtn = document.getElementById('apiBtn');
const userList = document.getElementById('user-list');

apiBtn.addEventListener('click', () => {
  fetch('https://jsonplaceholder.typicode.com/users')
    .then((response) => {
      if (!response.ok) {
        throw new Error('Nätverksfel:' + response.statusText);
      }
      return response.json();
    })

    .then((users) => {
      userList.innerHTML = '';
      users.forEach((user) => {
        const li = document.createElement('li');
        li.textContent = `Användarnamn: ${user.name}, E-post: ${user.email}`;
        userList.appendChild(li);
      });
    })

    .catch((error) =>
      console.error('Fel vid hämtning av användardata:', error)
    );
});

//TA bort API listan från att visas

const removeUserList = document.getElementById('removeUserList');
removeUserList.addEventListener('click', () => {
  userList.innerHTML = '';
});

////

// ===== Lappar (post-formulär -> pergamentlappar) =====

const form = document.getElementById('post-form');
const bodyInput = document.getElementById('body');
const notesBoard = document.getElementById('notes-board');

// Hämta sparade lappar från localStorage (eller tom lista första gången)
let notes = JSON.parse(localStorage.getItem('notes')) || [];
let topZ = 1; // används för att lägga lappen man drar överst

function saveNotes() {
  localStorage.setItem('notes', JSON.stringify(notes));
}

// Rita alla lappar på tavlan
function renderNotes() {
  notesBoard.innerHTML = '';
  notes.forEach((note) => notesBoard.appendChild(createNoteElement(note)));
}

// Skapa ett DOM-element för en lapp
function createNoteElement(note) {
  const noteEl = document.createElement('div');
  noteEl.className = 'note';
  noteEl.dataset.id = note.id;
  noteEl.style.left = note.x + 'px';
  noteEl.style.top = note.y + 'px';
  noteEl.style.transform = `rotate(${note.rotation}deg)`;

  const text = document.createElement('p');
  text.textContent = note.body; // textContent = säkert, ingen HTML körs

  const deleteBtn = document.createElement('button');
  deleteBtn.className = 'note-delete';
  deleteBtn.textContent = '✕';
  deleteBtn.title = 'Ta bort lapp';
  deleteBtn.addEventListener('click', () => {
    notes = notes.filter((n) => n.id !== note.id);
    saveNotes();
    noteEl.remove();
  });

  noteEl.append(deleteBtn, text);
  makeDraggable(noteEl, note);
  return noteEl;
}

// Drag and drop med pointer-events (fungerar med mus och touch)
function makeDraggable(noteEl, note) {
  noteEl.addEventListener('pointerdown', (e) => {
    if (e.target.classList.contains('note-delete')) return; // klick på ✕ ska inte dra

    noteEl.setPointerCapture(e.pointerId);
    noteEl.classList.add('dragging');
    noteEl.style.zIndex = ++topZ;

    // Var på lappen man tog tag (så den inte "hoppar")
    const offsetX = e.clientX - note.x;
    const offsetY = e.clientY - note.y;

    function onMove(ev) {
      const maxX = notesBoard.clientWidth - noteEl.offsetWidth;
      const maxY = notesBoard.clientHeight - noteEl.offsetHeight;
      // Håll lappen inom tavlan
      note.x = Math.min(Math.max(ev.clientX - offsetX, 0), maxX);
      note.y = Math.min(Math.max(ev.clientY - offsetY, 0), maxY);
      noteEl.style.left = note.x + 'px';
      noteEl.style.top = note.y + 'px';
    }

    function onUp() {
      noteEl.classList.remove('dragging');
      noteEl.removeEventListener('pointermove', onMove);
      noteEl.removeEventListener('pointerup', onUp);
      noteEl.removeEventListener('pointercancel', onUp);
      saveNotes(); // spara nya positionen
    }

    noteEl.addEventListener('pointermove', onMove);
    noteEl.addEventListener('pointerup', onUp);
    noteEl.addEventListener('pointercancel', onUp);
  });
}

// Skapa en ny lapp och lägg den på tavlan
function addNote(body) {
  const note = {
    id: Date.now(),
    body,
    x: 20 + (notes.length % 6) * 40, // sprid ut nya lappar lite
    y: 20 + (notes.length % 6) * 30,
    rotation: Math.random() * 6 - 3, // lite snett, mellan -3 och 3 grader
  };
  notes.push(note);
  saveNotes();
  notesBoard.appendChild(createNoteElement(note));
}

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const bodyValue = bodyInput.value.trim();
  if (bodyValue === '') return;

  fetch('https://jsonplaceholder.typicode.com/posts', {
    method: 'POST',
    headers: {
      'content-type': 'application/json', // Metadata som beskriver innehållet
    },
    body: JSON.stringify({
      body: bodyValue,
      userId: 1,
      // Datan som skickas konverteras till en JSON-sträng
    }),
  })
    .then((response) => response.json()) // Konverterar API-svaret till ett objekt
    .then((data) => {
      console.log('Framgång:', data); // Loggar bekräftelsen
      addNote(data.body); // Gör en lapp av det API:t skickade tillbaka
      form.reset();
    })
    .catch((error) => console.error('Error:', error)); //Fångar eventuella fel
});

// Visa sparade lappar när sidan laddas
renderNotes();
