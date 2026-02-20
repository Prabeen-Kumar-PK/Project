class Library{
    // adding books
    // list of all books
    // issuing books
    // returning books
    // learn how much you read books
    constructor(){
        this.books = [];
        
    }

    addBook(books){
        this.books.push([...books]);
    }

    listAllBooks(){
        this.books.forEach(book =>{
            console.log(book)
        })
    }

    issueBook(book){
        let index = this.books.indexOf(book);   
        this.books.splice(index,1);
        console.log(`The book \"${book}\" issued .`)

    }

    returnBook(book){
        this.books.push(book);
        console.log(`You have returned the book \"${book}\"  .`)
        this.listAllBooks()
    }

}

// let bbsLibrary = new Library()
// bbsLibrary.addBook("Build, Don't Talk")
// bbsLibrary.addBook("Eat that Frog")
// bbsLibrary.addBook("Think and Grow Rich")
// bbsLibrary.addBook("Plays Well With Others")
// bbsLibrary.addBook("Atomic Habits")
// bbsLibrary.addBook("Mindset")
// // bbsLibrary.listAllBooks()
// bbsLibrary.issueBook("Plays Well With Others")
// bbsLibrary.listAllBooks()
// bbsLibrary.returnBook("Plays Well With Others")


class Book{
    constructor(name, isbn, author, price){
        this.name = name;
        this.isbn = isbn;
        this.author = author;
        this.price = price;
        this.readStatus = false;
    }

    info(){
        console.log(`${this.readStatus ? "📖":"📕"} Name: ${this.name}, ISBN: ${this.isbn}, Author: ${this.author}, Price: ${this.price} .You have ${this.readStatus ? "read" : "not read"} this book.Now this book is available at amazon`)
    }

    changeReadStatus(){
        this.readStatus = !this.readStatus;
    }

}
let bdt =new Book("Build, Don't Talk","9780143459682","Raj Shamani",399)
console.log(bdt)

let eatThatFrog = new Book("Eat That Frog", "9781523095131","Brian Tracy",456)
console.log(eatThatFrog)

let thinkAndGrowRich = new Book("Think and Grow Rich","97815230954578","Nepolean Hill", 345)
console.log(thinkAndGrowRich)


let bbsLibrary = new Library()
// bbsLibrary.addBook(bdt)
// bbsLibrary.addBook(eatThatFrog)
// bbsLibrary.addBook(thinkAndGrowRich)
bbsLibrary.addBook([bdt,eatThatFrog,thinkAndGrowRich
    
])

bbsLibrary.listAllBooks()