document.addEventListener("DOMContentLoaded", () => {
    const genresDiv = document.getElementById("genres");
    const categoryFilter = document.getElementById("categoryFilter");
    const searchBox = document.getElementById("searchBox");
    const themeToggle = document.getElementById("themeToggle");
    const bookModal = document.getElementById("bookModal");
    const favBtn = document.getElementById("favBtn");
    
    let currentBook = null;
    let favorites = JSON.parse(localStorage.getItem("bookFavorites")) || [];

    // Populate Filter
    Object.keys(booksData).forEach(cat => {
        const opt = document.createElement("option");
        opt.value = cat; opt.innerText = cat;
        categoryFilter.appendChild(opt);
    });

    function loadBooks(genreFilter = "All", searchTerm = "") {
        genresDiv.innerHTML = "";
        searchTerm = searchTerm.toLowerCase();

        Object.keys(booksData).forEach(genre => {
            if (genreFilter !== "All" && genre !== genreFilter) return;
            
            const filtered = booksData[genre].filter(b => 
                b.title.toLowerCase().includes(searchTerm) || b.author.toLowerCase().includes(searchTerm)
            );

            if (filtered.length > 0) {
                const section = document.createElement("section");
                section.className = "genre";
                section.innerHTML = `<h2>${genre}</h2><div class="grid"></div>`;
                const grid = section.querySelector(".grid");

                filtered.forEach(book => {
                    const card = document.createElement("div");
                    card.className = "book-card";
                    card.innerHTML = `
                        <div class="book-frame"><img src="${book.img}" alt="${book.title}"></div>
                        <span>${book.title}</span>`;
                    card.onclick = () => openModal(book);
                    grid.appendChild(card);
                });
                genresDiv.appendChild(section);
            }
        });
    }

    function openModal(book) {
        currentBook = book;
        document.getElementById("modalImg").src = book.img;
        document.getElementById("modalTitle").innerText = book.title;
        document.getElementById("modalAuthor").innerText = `By ${book.author}`;
        document.getElementById("modalRating").innerText = `ARCHIVE RATING: ${book.rating}`;
        document.getElementById("modalDesc").innerText = book.desc;
        
        // Update Favorite Button Text
        const isFav = favorites.some(f => f.title === book.title);
        favBtn.innerText = isFav ? "❤️ In Favorites" : "🤍 Add to Favorites";
        
        bookModal.style.display = "flex";
    }

    // Favorites Logic
    favBtn.onclick = () => {
        const index = favorites.findIndex(f => f.title === currentBook.title);
        if (index === -1) {
            favorites.push(currentBook);
            favBtn.innerText = "❤️ In Favorites";
        } else {
            favorites.splice(index, 1);
            favBtn.innerText = "🤍 Add to Favorites";
        }
        localStorage.setItem("bookFavorites", JSON.stringify(favorites));
    };

    document.querySelector(".close").onclick = () => bookModal.style.display = "none";
    themeToggle.onclick = () => document.body.classList.toggle("dark");
    searchBox.oninput = () => loadBooks(categoryFilter.value, searchBox.value);
    categoryFilter.onchange = () => loadBooks(categoryFilter.value, searchBox.value);

    // Cursor Logic
    const dot = document.querySelector(".cursor-dot");
    const outline = document.querySelector(".cursor-outline");
    window.onmousemove = (e) => {
        dot.style.left = e.clientX + "px"; dot.style.top = e.clientY + "px";
        outline.animate({ left: e.clientX + "px", top: e.clientY + "px" }, { duration: 500, fill: "forwards" });
    };

    loadBooks();
});