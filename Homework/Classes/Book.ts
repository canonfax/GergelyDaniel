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