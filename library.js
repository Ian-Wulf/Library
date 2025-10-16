class Library {
    static #myLibrary = [];

    static get getLibrary() { return Library.#myLibrary }

    static addBook(title, author, pubDate, read) {
        const newBook = new Book(title, author, Book.reformatDate(pubDate), read);
        Library.#myLibrary.push(newBook);
    }

    static removeBook(bookID) {
        let booktoRemove = Library.#myLibrary.findIndex(book => book.id === bookID);
        Library.#myLibrary.splice(booktoRemove, 1);
    }
}

class Book {
    constructor (title, author, pubDate, read) {
        this.id = crypto.randomUUID(); // unique identifier
        this.title = title;
        this.author = author;
        this.pubDate = pubDate;
        this.read = read;
    }

    toggleRead() {
        if(this.read === "read") {
            this.read = "not read";
        } else {
            this.read = "read";
        }
    }

    static #checkDateFormat(date) {
        return date.match(/(\d\d\d\d)\-([0-1]\d)\-([0-3]\d)/);
    }

    static reformatDate(date) {
        if (Book.#checkDateFormat(date)) {
            const month = date.substring(5, 7);
            const day = date.substring(8);
            const year = date.substring(0, 4);

            return `${month}-${day}-${year}`;
        } 
    }
}

class Display {
    static #body = document.querySelector("body");

    static #addBooksToGrid(grid) {
        let myLibrary = Library.getLibrary;
        myLibrary.forEach(function(book) {
            let card = document.createElement("div");
            card.classList.add("bookCard");
            // Adding book info
            for(const key in book) {
                if(book.hasOwnProperty(key) && key !== "id") {
                    let info = document.createElement("div");
                    info.classList.add("info");
                    let property = document.createElement("p");
                    let value = document.createElement("p");

                    property.innerHTML = `${key.toUpperCase()}:`;
                    value.innerHTML = `${book[key]}`;

                    switch(key) {
                        case "title":
                        property.classList.add("title");
                        value.classList.add("title-value");
                        break;
                    case "author":
                        property.classList.add("author");
                        value.classList.add("author-value");
                        break;
                    case "pubDate":
                        property.classList.add("pubDate");
                        property.innerHTML = "RELEASE:"
                        value.classList.add("pubDate-value");
                        break;
                    case "read":
                        property.classList.add("read");
                        value.classList.add("read-value");
                        value.innerHTML = value.innerHTML.toUpperCase();
                        break;
                    }

                    info.appendChild(property);
                    info.appendChild(value);
                    card.appendChild(info);
                }
            }

            // Row for read toggle and remove book buttons
            let lastRow = document.createElement("div");
            lastRow.classList.add("lastRow");
            card.appendChild(lastRow);

            let changeRead = document.createElement("button");
            changeRead.setAttribute("type", "button");
            changeRead.setAttribute("id", "toggle-read");

            if (book.read === "read") {
                changeRead.innerHTML = "unread";
            } else if (book.read === "not read") {
                changeRead.innerHTML = "read";
            }

            changeRead.addEventListener("click", function() {
                book.toggleRead();
                Display.displayBooks();
            });

            lastRow.appendChild(changeRead);

            let removeBtn = document.createElement("button");
            removeBtn.setAttribute("type", "button");
            removeBtn.setAttribute("id", "remove");
            removeBtn.innerHTML = "remove";

            removeBtn.addEventListener("click", function() {
                Library.removeBook(book.id);
                Display.displayBooks();
            });

            lastRow.appendChild(removeBtn);
            
            grid.appendChild(card);
        });
    }

    static displayBooks() {  
        let grid = document.querySelector(".grid");
        // Establishes initial card display
        if (!grid) {
            grid = document.createElement("div");
            grid.classList.add("grid");
            Display.#body.appendChild(grid);
        }

        grid.innerHTML = "";

        Display.#addBooksToGrid(grid);
    }
}

const newBookButton = document.getElementById("new-book");
const dialog = document.getElementById("dialog");
const submitBtn = document.getElementById("submit-button");
const closeBtn = document.getElementById("close-button");

newBookButton.addEventListener('click', function() {
    dialog.classList.add("dialog");
    dialog.showModal();
});

closeBtn.addEventListener('click', function() {
    let form = document.querySelector(".newbookform");
    
    dialog.close();
    dialog.classList.remove("dialog");
    form.reset();
});

submitBtn.addEventListener('click', function() {
    let form = document.querySelector(".newbookform");

    const title = document.getElementById("title").value;
    const author = document.getElementById("author").value;
    const pubDate = document.getElementById("pubDate").value;

    const read = document.getElementById("read");
    const notRead = document.getElementById("not-read");
    let readStatus = "";

    if (read.checked) {
        readStatus = "read";
    } else if (notRead.checked) {
        readStatus = "not read";
    } 

    Library.addBook(title, author, pubDate, readStatus);
    Display.displayBooks();

    dialog.close();
    dialog.classList.remove("dialog");
    form.reset();
});

Library.addBook('Lord of the Rings: The Fellowship of the Ring', 'J.R.R. Tolkien', '07-29-1954', 'read');
Library.addBook('Halo: First Strike','Eric Nylund','12-02-2003','read');
Library.addBook("Ender's Game",'Orson Scott Card','01-15-1985','read');


Display.displayBooks();