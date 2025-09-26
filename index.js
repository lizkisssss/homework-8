const bookmarkInput = document.getElementById('bookmarkInput');
const addBookmarkBtn = document.getElementById('addBookmarkBtn');
const bookmarkList = document.getElementById('bookmarkList');
const BOOKMARKS_KEY = 'bookmarks';

function loadBookmarks() {
    const bookmarksJSON = localStorage.getItem(BOOKMARKS_KEY);
    return bookmarksJSON ? JSON.parse(bookmarksJSON) : [];
}

function saveBookmarks(bookmarks) {
    localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarks));
}

function renderBookmarks() {
    const bookmarks = loadBookmarks();
    bookmarkList.innerHTML = '';

    if (bookmarks.length === 0) {
        bookmarkList.innerHTML = '<li style="justify-content: center;">Список закладок порожній.</li>';
        return;
    }

    bookmarks.forEach((url, index) => {
        const listItem = document.createElement('li');
        
        const link = document.createElement('a');
        link.href = url;
        link.target = '_blank';
        link.textContent = url;
        listItem.appendChild(link);

        const actionsDiv = document.createElement('div');
        actionsDiv.style.display = 'flex';

        const editBtn = document.createElement('button');
        editBtn.className = 'edit';
        editBtn.textContent = 'Ред.';
        editBtn.addEventListener('click', () => editBookmark(index));
        actionsDiv.appendChild(editBtn);

        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete';
        deleteBtn.textContent = 'Видал.';
        deleteBtn.addEventListener('click', () => deleteBookmark(index));
        actionsDiv.appendChild(deleteBtn);

        listItem.appendChild(actionsDiv);
        bookmarkList.appendChild(listItem);
    });
}

addBookmarkBtn.addEventListener('click', () => {
    const url = bookmarkInput.value.trim();
    if (url) {
        const bookmarks = loadBookmarks();
        if (!bookmarks.includes(url)) {
             bookmarks.push(url);
             saveBookmarks(bookmarks);
             renderBookmarks();
             bookmarkInput.value = '';
        } else {
             alert('Ця закладка вже існує!');
        }
    } else {
        alert('Будь ласка, введіть URL!');
    }
});

function deleteBookmark(index) {
    if (confirm('Ви впевнені, що хочете видалити цю закладку?')) {
        const bookmarks = loadBookmarks();
        bookmarks.splice(index, 1);
        saveBookmarks(bookmarks);
        renderBookmarks();
    }
}

function editBookmark(index) {
    const bookmarks = loadBookmarks();
    const oldUrl = bookmarks[index];
    const newUrl = prompt('Редагувати URL:', oldUrl);

    if (newUrl !== null && newUrl.trim() !== '') {
        const trimmedNewUrl = newUrl.trim();
        if (trimmedNewUrl !== oldUrl) {
            if (bookmarks.slice(0, index).includes(trimmedNewUrl) || bookmarks.slice(index + 1).includes(trimmedNewUrl)) {
                alert('Ця закладка вже існує!');
                return;
            }
            bookmarks[index] = trimmedNewUrl;
            saveBookmarks(bookmarks);
            renderBookmarks();
        }
    } else if (newUrl !== null) {
        alert('URL не може бути порожнім.');
    }
}

document.addEventListener('DOMContentLoaded', renderBookmarks);

const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const saveBtn = document.getElementById('saveBtn');
const FORM_KEY = 'formData';

function loadFormData() {
    const formDataJSON = localStorage.getItem(FORM_KEY);
    if (formDataJSON) {
        const formData = JSON.parse(formDataJSON);
        usernameInput.value = formData.username || '';
        passwordInput.value = formData.password || '';
    }
}

saveBtn.addEventListener('click', () => {
    const formData = {
        username: usernameInput.value.trim(),
        password: passwordInput.value.trim()
    };
    localStorage.setItem(FORM_KEY, JSON.stringify(formData));
    alert('Дані форми успішно збережено!');
});

document.addEventListener('DOMContentLoaded', loadFormData);

const productsData = [
    { name: 'Ноутбук Pro', price: '1200 USD', description: 'Потужний ноутбук для професіоналів.' },
    { name: 'Смартфон X', price: '850 USD', description: 'Флагманський смартфон з чудовою камерою.' },
    { name: 'Бездротові навушники', price: '150 USD', description: 'Комфортні навушники з шумозаглушенням.' },
    { name: 'Монітор 4K', price: '450 USD', description: 'Монітор з високою роздільною здатністю для деталізації.' },
    { name: 'Клава механічна', price: '90 USD', description: 'Надійна механічна клавіатура для геймерів.' },
];

const productListContainer = document.getElementById('productListContainer');
const searchBar = document.getElementById('searchBar');

async function loadTemplate() {
    try {
        const response = await fetch('src/template.hbs'); 
        if (!response.ok) {
             console.warn('Не вдалося завантажити шаблон із src/template.hbs. Спроба завантажити з template.hbs.');
             const fallbackResponse = await fetch('template.hbs');
             if (!fallbackResponse.ok) throw new Error('Не вдалося завантажити шаблон');
             return fallbackResponse.text();
        }
        return response.text();
    } catch (error) {
        console.error('Помилка завантаження шаблону:', error);
        return `{{#each products}}<div class="product-item"><h2>{{this.name}}</h2><p>Price: {{this.price}}</p></div>{{/each}}`;
    }
}

let template;

async function renderProducts(products) {
    if (!template) {
        const source = await loadTemplate();
        template = Handlebars.compile(source);
    }
    
    const html = template({ products: products });
    productListContainer.innerHTML = html;
}

searchBar.addEventListener('input', (event) => {
    const searchTerm = event.target.value.toLowerCase().trim();
    
    const filteredProducts = productsData.filter(product => 
        product.name.toLowerCase().includes(searchTerm) || 
        product.description.toLowerCase().includes(searchTerm)
    );

    renderProducts(filteredProducts);
});

document.addEventListener('DOMContentLoaded', () => {
    renderProducts(productsData);
});