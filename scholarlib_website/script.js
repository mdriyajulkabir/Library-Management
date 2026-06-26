
const books = [{"title": "The Great Gatsby", "author": "F. Scott Fitzgerald", "category": "English Literature", "language": "English", "status": "Available"}, {"title": "To Kill a Mockingbird", "author": "Harper Lee", "category": "English Literature", "language": "English", "status": "Available"}, {"title": "Pride and Prejudice", "author": "Jane Austen", "category": "Classic Novel", "language": "English", "status": "Available"}, {"title": "1984", "author": "George Orwell", "category": "Dystopian Fiction", "language": "English", "status": "Issued"}, {"title": "Animal Farm", "author": "George Orwell", "category": "Political Satire", "language": "English", "status": "Available"}, {"title": "Hamlet", "author": "William Shakespeare", "category": "Drama", "language": "English", "status": "Available"}, {"title": "Macbeth", "author": "William Shakespeare", "category": "Drama", "language": "English", "status": "Issued"}, {"title": "A Brief History of Time", "author": "Stephen Hawking", "category": "Science", "language": "English", "status": "Available"}, {"title": "Clean Code", "author": "Robert C. Martin", "category": "Computer Science", "language": "English", "status": "Available"}, {"title": "Introduction to Algorithms", "author": "Cormen, Leiserson, Rivest, Stein", "category": "Computer Science", "language": "English", "status": "Issued"}, {"title": "Database System Concepts", "author": "Silberschatz, Korth, Sudarshan", "category": "Database", "language": "English", "status": "Available"}, {"title": "Computer Networking", "author": "James Kurose, Keith Ross", "category": "Networking", "language": "English", "status": "Available"}, {"title": "Artificial Intelligence: A Modern Approach", "author": "Russell & Norvig", "category": "AI", "language": "English", "status": "Available"}, {"title": "The Pragmatic Programmer", "author": "Andrew Hunt, David Thomas", "category": "Programming", "language": "English", "status": "Available"}, {"title": "Calculus", "author": "James Stewart", "category": "Mathematics", "language": "English", "status": "Issued"}, {"title": "Physics for Scientists and Engineers", "author": "Serway & Jewett", "category": "Physics", "language": "English", "status": "Available"}, {"title": "Преступление и наказание", "author": "Фёдор Достоевский", "category": "Russian Literature", "language": "Russian", "status": "Available"}, {"title": "Война и мир", "author": "Лев Толстой", "category": "Russian Literature", "language": "Russian", "status": "Issued"}, {"title": "Анна Каренина", "author": "Лев Толстой", "category": "Russian Literature", "language": "Russian", "status": "Available"}, {"title": "Евгений Онегин", "author": "Александр Пушкин", "category": "Poetry", "language": "Russian", "status": "Available"}, {"title": "Мастер и Маргарита", "author": "Михаил Булгаков", "category": "Novel", "language": "Russian", "status": "Issued"}, {"title": "Отцы и дети", "author": "Иван Тургенев", "category": "Classic Novel", "language": "Russian", "status": "Available"}, {"title": "Ревизор", "author": "Николай Гоголь", "category": "Drama", "language": "Russian", "status": "Available"}, {"title": "Чайка", "author": "Антон Чехов", "category": "Drama", "language": "Russian", "status": "Available"}, {"title": "Герой нашего времени", "author": "Михаил Лермонтов", "category": "Novel", "language": "Russian", "status": "Available"}, {"title": "Детство", "author": "Лев Толстой", "category": "Autobiographical Fiction", "language": "Russian", "status": "Available"}, {"title": "Русский язык для студентов", "author": "И. Иванова", "category": "Language Learning", "language": "Russian", "status": "Available"}, {"title": "История России", "author": "А. Орлов", "category": "History", "language": "Russian", "status": "Issued"}, {"title": "Основы программирования", "author": "С. Кузнецов", "category": "Programming", "language": "Russian", "status": "Available"}, {"title": "Базы данных", "author": "В. Петров", "category": "Database", "language": "Russian", "status": "Available"}];

const menuBtn = document.getElementById('menuBtn');
const navbar = document.getElementById('navbar');
if(menuBtn){ menuBtn.addEventListener('click',()=> navbar.classList.toggle('show')); }

function getStore(key){ return JSON.parse(localStorage.getItem(key) || '[]'); }
function setStore(key,value){ localStorage.setItem(key, JSON.stringify(value)); }

function addToList(key, title){
  const list = getStore(key);
  if(!list.includes(title)) list.push(title);
  setStore(key, list);
  alert(title + ' added to ' + key.replace('scholar_', '').replace('_', ' ') + '.');
}

function renderBooks(targetId, customBooks = books){
  const target = document.getElementById(targetId);
  if(!target) return;
  target.innerHTML = customBooks.map((b, i)=>`
    <article class="book-card">
      <div class="book-cover">${b.title}</div>
      <span class="badge">${b.category}</span>
      <span class="badge">${b.language}</span>
      <h3>${b.title}</h3>
      <p><strong>Author:</strong> ${b.author}</p>
      <p class="status ${b.status === 'Available' ? 'available':'issued'}">${b.status}</p>
      <button class="small-btn" onclick="addToList('scholar_favourites','${b.title.replaceAll("'","\'")}')">❤ Favourite</button>
      <button class="small-btn" onclick="addToList('scholar_wishlist','${b.title.replaceAll("'","\'")}')">＋ Wishlist</button>
    </article>
  `).join('');
}

function filterBooks(){
  const search = (document.getElementById('searchBook')?.value || '').toLowerCase();
  const lang = document.getElementById('languageFilter')?.value || 'All';
  const filtered = books.filter(b => 
    (b.title.toLowerCase().includes(search) || b.author.toLowerCase().includes(search) || b.category.toLowerCase().includes(search)) &&
    (lang === 'All' || b.language === lang)
  );
  renderBooks('bookList', filtered);
}

function renderSavedList(key, targetId){
  const target = document.getElementById(targetId);
  if(!target) return;
  const titles = getStore(key);
  if(titles.length === 0){
    target.innerHTML = `<div class="empty"><h2>No books added yet</h2><p>Go to All Books and add books to this list.</p><a class="btn" href="books.html">Browse Books</a></div>`;
    return;
  }
  const selected = books.filter(b => titles.includes(b.title));
  target.innerHTML = selected.map(b=>`
    <article class="book-card">
      <div class="book-cover">${b.title}</div>
      <span class="badge">${b.category}</span>
      <span class="badge">${b.language}</span>
      <h3>${b.title}</h3>
      <p><strong>Author:</strong> ${b.author}</p>
      <p class="status ${b.status === 'Available' ? 'available':'issued'}">${b.status}</p>
    </article>
  `).join('');
}

function showPanel(panelName){
  document.querySelectorAll('.admin-section').forEach(s=>s.style.display='none');
  document.querySelectorAll('.sidebar button').forEach(b=>b.classList.remove('active'));
  document.getElementById(panelName).style.display='block';
  document.querySelector(`[data-panel="${panelName}"]`).classList.add('active');
}

function loginDemo(event){
  event.preventDefault();
  const role = document.getElementById('role').value;
  localStorage.setItem('scholar_role', role);
  alert('Signed in as ' + role + '. Opening role-based dashboard.');
  window.location.href = role === 'Admin' ? 'admin.html' : 'student-dashboard.html';
}

function signupDemo(event){
  event.preventDefault();
  alert('Account request submitted. In a real system, admin verification would activate the account.');
  window.location.href='login.html';
}

renderBooks('bookList');
renderSavedList('scholar_favourites', 'favouriteList');
renderSavedList('scholar_wishlist', 'wishlistList');
