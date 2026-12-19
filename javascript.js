// Creates Array
const myLibrary = [];

// Creates the constructor
function Book(title, author, pages, read) {
    // to throw an error if Book is ever used without new
    if (!new.target) {
        throw Error("You must use the 'new' operator to call the constructor")
    }
    // to make sure the id is unique
    let id = crypto.randomUUID();
    do {
        id = crypto.randomUUID();
    } while (myLibrary.some(book => book.id === id));
    this.id = id;
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
    this.info = function() {
        return `${this.title} by ${this.author}, ${this.pages} pages, ${this.read}`
    }
}

// function to create a new book, also add it to the array myLibrary
function addBookToLibrary(title, author, pages, read) {
    const book = new Book(title, author, pages, read);
    myLibrary.push(book);
    return book;
}

//add a few placeholders books
addBookToLibrary("The Hobbit", "Tolkien", 312, "not read");
addBookToLibrary("The Hobbit", "Tolkien", 312, "not read");
addBookToLibrary("The Hobbit", "Tolkien", 312, "read");
addBookToLibrary("The Hobbit", "Tolkien", 312, "read");
addBookToLibrary("The Hobbit", "Tolkien", 312, "not read");
addBookToLibrary("The Hobbit", "Tolkien", 312, "not read");
addBookToLibrary("The Hobbit", "Tolkien", 312, "not read");
addBookToLibrary("The Hobbit", "Tolkien", 312, "not read");
addBookToLibrary("The Hobbit", "Tolkien", 312, "not read");


// function that displays the books on the page
function displayBooks () {
    for (let i = 0; i < myLibrary.length; i++) {
            const gridBox = document.createElement("div");
            gridBox.className = "grid-box";

            const bookTitle = document.createElement("p");
            bookTitle.textContent = `Book Title: ${myLibrary[i].title}`;
            bookTitle.className = "title";

            const bookAuthor = document.createElement("p");
            bookAuthor.textContent = `Author: ${myLibrary[i].author}`;
            bookAuthor.className = "author";

            const bookPages = document.createElement("p");
            bookPages.textContent = `Pages: ${myLibrary[i].pages}`;
            bookPages.className = "pages";

            //creates the check box
            const bookReadDiv = document.createElement("div");
            const bookReadInput = document.createElement("input");
            const bookReadLabel = document.createElement("label");
            bookReadInput.type = "checkbox";
            bookReadInput.id = `read-${myLibrary[i].id}`;
            bookReadLabel.htmlFor = `read-${myLibrary[i].id}`;
            bookReadLabel.className = "bookReadLabel";
            // adds the book id as an attribute of the input
            bookReadInput.dataset.bookId = myLibrary[i].id;
            bookReadInput.className = "readInput";

            //if the book is read, check the box
            if (`${myLibrary[i].read}` === "read") {
                bookReadInput.checked = true;
                bookReadLabel.textContent = "Read";
            } else {
                bookReadLabel.textContent = "Not Read";
            }

            //adds the elements to the page
            document.querySelector(".grid-container").appendChild(gridBox);
            const boxes = document.querySelectorAll(".grid-box");
            boxes[i].appendChild(bookTitle);
            boxes[i].appendChild(bookAuthor);
            boxes[i].appendChild(bookPages);
            boxes[i].appendChild(bookReadDiv)
            bookReadDiv.appendChild(bookReadInput);
            bookReadDiv.appendChild(bookReadLabel);

            // adds the delete button
            const bookDeleteButton = document.createElement("button");
            boxes[i].appendChild(bookDeleteButton);
            bookDeleteButton.className = "bookDeleteButton";
            // adds the book id as an attribute of the button
            bookDeleteButton.dataset.bookId = myLibrary[i].id;
            // adds the image to the button
            const deleteImage = document.createElement("img");
            deleteImage.src = "images/delete.svg";
            deleteImage.className = "deleteImage";
            bookDeleteButton.appendChild(deleteImage);
    }
};

const form = document.querySelector(".formGridContainer");
const gridContainer = document.querySelector(".grid-container");

// the form adds a new book in the library
form.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const title = formData.get("title");
    const author = formData.get("author");
    const pages = formData.get("pages");
    const checked = form.elements.namedItem("read").checked;
    if (checked) {
        addBookToLibrary(title, author, pages, "read");
    } else {
        addBookToLibrary(title, author, pages, "not read");
    }

    const dialog = document.querySelector("#addBookDialog");

    //clear the form
    form.reset();
    // close th dialog
    dialog.close();
    //clear the books
    gridContainer.replaceChildren();
    //display the books again
    displayBooks ();
});

//event listener for delete and read checkbox
//event listener on the whole grid container to target also the new buttons created with the form
gridContainer.addEventListener("click", (event) => {
    //targets the closest html element with class ".bookDeleteButton", allow to click on the image
    const bookToDeleteButton = event.target.closest(".bookDeleteButton");

    //targets the read input
    const bookReadInput = event.target.closest(".readInput");

    //if click on delete button or the image inside
    if (bookToDeleteButton || gridContainer.contains(bookToDeleteButton)) {
        //store the data-book-id value of the targeted button
        const bookToDeleteId = bookToDeleteButton.dataset.bookId;

        //find the index of that button object in myLibrary
        const index = myLibrary.findIndex((book) => book.id === bookToDeleteId);

        //if index exist, delete the object from the library
        if (index !== -1) {
            myLibrary.splice(index, 1);
        }
        //delete the html book box
        bookToDeleteButton.closest(".grid-box").remove();

    //if click on checkbox
    } else if (bookReadInput) {
        //store the book if in bookId
        const bookId = bookReadInput.dataset.bookId;
        //store the book my Library index in index
        const index = myLibrary.findIndex((book) => book.id = bookId);

        const bookReadLabel = document.querySelector(`label[for="read-${bookId}"]`);
        //if index exist
        if (index != -1) {
            //if the click check the box
            if (event.target.checked) {
                //update myLibrary[index].read to read
                myLibrary[index].read = "read";
                bookReadLabel.textContent = "Read";
            //if the click uncheck the box
            } else {
                //update myLibrary[index].read to not read
                myLibrary[index].read = "not read"
                bookReadLabel.textContent = "Not Read";
                console.log(bookReadLabel)
            }
        }
    }
});

//allow dialog to close by clicking outside of it 
const dialog = document.querySelector("#addBookDialog");
dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
        dialog.close();
    }
});

//display the placeholder books
displayBooks ()



