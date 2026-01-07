function authors (booksByCategory) {
    let array = []

    for (category of booksByCategory) {
        for (item of category.books) {
            if (array.includes(item.author)) continue
            array.push(item.author)
        }
    }

    return array
}


const booksByCategory = [
    { // romance
        category: "Romance", 
        books: [
            {
                title: "O Sol Também é Uma Estrela",
                author: "Nicola Yoon",
            },
            {
                title: "O Noiva da Minha MelhorAmiga",
                author: "Emily Griffin",
            },
            {
                title: "Orgulho e Preconceito",
                author: "Jane Austen",
            },
        ]
    },
    { // fantasia
        category: "Fantasia",
        books: [
            {
                title: "Harry Potter e a Pedra Filosofal",
                author: "J.K. Rowling",
            },
            {
                title: "O Hobbit",
                author: "J.R.R. Tolkien",
            },
            {
                title: "Eragon",
                author: "Christopher Paolini",
            },
            {
                title: "O Nome do Vento",
                author: "Patrick Rothfuss",
            },
        ]
    },
    { // suspense
        category: "Suspense",
        books: [
            {
                title: "A Garota no Trem",
                author: "Paula Hawkins",
            },
            {
                title: "O Silência dos Inocentes",
                author: "Thomas Harris",
            },
        ]
    },
    { // FC
        category: "Ficção Científica",
        books: [
            {
                title: "Duna",
                author: "Frank Herbert",
            },
            {
                title: "Neuromancer",
                author: "William Gibson",
            },
            {
                title: "Fundação",
                author: "Issac Asimov",
            },
            {
                title: "1984",
                author: "George Orwell",
            },
            {
                title: "O Fim da Infância",
                author: "Arthur C. Clarke",
            },
        ]
    }
]

let allAuthors = {}
allAuthors = authors(booksByCategory)
console.log(allAuthors)