class Book {
    id: string;
    title: string;
    author: string;
    price: number;
    year: number;

    constructor(id: string, title: string, author: string, price: number, year: number) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.price = price;
        this.year = year;
    }

    getDetails(): string {
        return `${this.title} by ${this.author}, published in ${this.year}`
    }
}

class Library {
    private books: Book[] = [];

    addBook(book: Book): void {
        this.books.push(book);
    }

    removeBook(id: string): void {
        this.books = this.books.filter(book => book.id !== id);
    }

    findBookById(id: string): Book | undefined {
        return this.books.find(book => book.id === id);
    }

    listAllBooks(): void {
        this.books.forEach(book => {
            console.log(`${book.title} - ${book.author} (${book.price} Ft)`);
        });
    }
}

class User {
    userId: string;
    name: string;
    email: string;

    constructor(userId: string, name: string, email: string) {
        this.userId = userId;
        this.name = name;
        this.email = email;
    }

    borrowBook(library: Library, bookId: string): void {
        const book = library.findBookById(bookId);

        if (book) {
            console.log(`${this.name} kikölcsönözte: ${book.title}`);
            library.removeBook(bookId);
        } else {
            console.log("A könyv nem található.");
        }
    }
}