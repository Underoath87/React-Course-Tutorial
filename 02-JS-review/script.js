// const data = [
//   {
//     id: 1,
//     title: 'The Lord of the Rings',
//     publicationDate: '1954-07-29',
//     author: 'J. R. R. Tolkien',
//     genres: [
//       'fantasy',
//       'high-fantasy',
//       'adventure',
//       'fiction',
//       'novels',
//       'literature',
//     ],
//     hasMovieAdaptation: true,
//     pages: 1216,
//     translations: {
//       spanish: 'El señor de los anillos',
//       chinese: '魔戒',
//       french: 'Le Seigneur des anneaux',
//     },
//     reviews: {
//       goodreads: {
//         rating: 4.52,
//         ratingsCount: 630994,
//         reviewsCount: 13417,
//       },
//       librarything: {
//         rating: 4.53,
//         ratingsCount: 47166,
//         reviewsCount: 452,
//       },
//     },
//   },
//   {
//     id: 2,
//     title: 'The Cyberiad',
//     publicationDate: '1965-01-01',
//     author: 'Stanislaw Lem',
//     genres: [
//       'science fiction',
//       'humor',
//       'speculative fiction',
//       'short stories',
//       'fantasy',
//     ],
//     hasMovieAdaptation: false,
//     pages: 295,
//     translations: {},
//     reviews: {
//       goodreads: {
//         rating: 4.16,
//         ratingsCount: 11663,
//         reviewsCount: 812,
//       },
//       librarything: {
//         rating: 4.13,
//         ratingsCount: 2434,
//         reviewsCount: 0,
//       },
//     },
//   },
//   {
//     id: 3,
//     title: 'Dune',
//     publicationDate: '1965-01-01',
//     author: 'Frank Herbert',
//     genres: ['science fiction', 'novel', 'adventure'],
//     hasMovieAdaptation: true,
//     pages: 658,
//     translations: {
//       spanish: '',
//     },
//     reviews: {
//       goodreads: {
//         rating: 4.25,
//         ratingsCount: 1142893,
//         reviewsCount: 49701,
//       },
//     },
//   },
//   {
//     id: 4,
//     title: "Harry Potter and the Philosopher's Stone",
//     publicationDate: '1997-06-26',
//     author: 'J. K. Rowling',
//     genres: ['fantasy', 'adventure'],
//     hasMovieAdaptation: true,
//     pages: 223,
//     translations: {
//       spanish: 'Harry Potter y la piedra filosofal',
//       korean: '해리 포터와 마법사의 돌',
//       bengali: 'হ্যারি পটার এন্ড দ্য ফিলোসফার্স স্টোন',
//       portuguese: 'Harry Potter e a Pedra Filosofal',
//     },
//     reviews: {
//       goodreads: {
//         rating: 4.47,
//         ratingsCount: 8910059,
//         reviewsCount: 140625,
//       },
//       librarything: {
//         rating: 4.29,
//         ratingsCount: 120941,
//         reviewsCount: 1960,
//       },
//     },
//   },
//   {
//     id: 5,
//     title: 'A Game of Thrones',
//     publicationDate: '1996-08-01',
//     author: 'George R. R. Martin',
//     genres: ['fantasy', 'high-fantasy', 'novel', 'fantasy fiction'],
//     hasMovieAdaptation: true,
//     pages: 835,
//     translations: {
//       korean: '왕좌의 게임',
//       polish: 'Gra o tron',
//       portuguese: 'A Guerra dos Tronos',
//       spanish: 'Juego de tronos',
//     },
//     reviews: {
//       goodreads: {
//         rating: 4.44,
//         ratingsCount: 2295233,
//         reviewsCount: 59058,
//       },
//       librarything: {
//         rating: 4.36,
//         ratingsCount: 38358,
//         reviewsCount: 1095,
//       },
//     },
//   },
// ];

// function getBooks() {
//   return data;
// }

// function getBook(id) {
//   return data.find((d) => d.id === id);
// }

/*
// Destructuring

// const books = getBooks();
// books;

const book = getBook(3);
book;

// const title = book.title;
// const author = book.author;
// title;
// author;

const { title, author, publicationDate, genres, pages, hasMovieAdaptation } =
  book;

console.log(title, author, publicationDate, genres, pages);

// const primaryGenres = genres[0];
// const secondaryGenre = genres[1];
// const tertiaryGenre = genres[2];

const [primaryGenres, secondaryGenre, ...others] = book.genres;

// Spread operator and rest operator
console.log(primaryGenres, secondaryGenre, others);

const newGenres = [...genres, 'epic fallacy'];
console.log(newGenres);

const updateBook = {
  ...book,
  // Adding new property
  hasMoviePublication: '2012-2020',
  // Overwrite an existing property
  pages: 1210,
};

console.log(updateBook);

// Template Literals
const getYear = (str) => str.split('-')[0];
console.log(getYear(publicationDate));

const summary = `the book is, ${title}, that has ${pages} pages, and was published on ${getYear(publicationDate)}. that has ${hasMovieAdaptation ? '' : 'not'} been adapted movie`;
summary;

// Ternary operator and if else statement
const pagesRange = pages > 1000 ? 'Over Thousand' : 'Less than One thousand';
pages;
pagesRange;
console.log(`The book has ${pagesRange} pages`);

// Arrow Function
// function getYear(str) {
//   return str.split('-')[0];
// }

// Short Circuiting

// && operator
// if And operator first value is true return second value
// if false doesnt look in the second value

console.log(true && 'Some string');
console.log(false && ' Some string');
console.log(hasMovieAdaptation && 'This book has a movie');
// falsy value : 0, '', null, undefined
console.log('paul' && 'Some string');
console.log(0 && 'some string');

// Or operator ||
// if the first value is true return first value if false return second value
console.log(true || 'some string');
console.log(false || 'some string');

const translatedSpanish = book.translations.spanish || 'Not Translated';
console.log(translatedSpanish);

// console.log(book.reviews.librarything.reviewsCount);

// const reviewsCount = book.reviews.librarything.reviewsCount || 'no data';
// console.log(reviewsCount);

// Nullish coalescing return the second value if the first value is null and undefine not 0 and empty string
// if the data is o and empty string
// const count = book.reviews.librarything.reviewsCount ?? 'no data';
// console.log(count);

// Optional Chaining

function getTotalReviews(book) {
  const goodreads = book.reviews.goodreads.reviewsCount;
  const librarything = book.reviews.librarything?.reviewsCount;
  librarything;
  return goodreads + librarything;
}

console.log(getTotalReviews(book));
*/

/*
// ARRAY MAP METHOD

function getTotalReviews(book) {
  const goodreads = book.reviews.goodreads.reviewsCount;
  const librarything = book.reviews.librarything?.reviewsCount;
  librarything;
  return goodreads + librarything;
}

const books = getBooks();
books;

const array = [1, 2, 3, 4, 5, 6].map((num) => num * 2);
console.log(array);

const titles = books.map((book) => book.title);
console.log(titles);

const essentialData = books.map((book) => ({
  title: book.title,
  author: book.author,
  reviewsCount: getTotalReviews(book),
}));

console.log(essentialData);

// FILTER METHOD
const longPages = books
  .filter((book) => book.pages > 500)
  .filter((book) => book.hasMovieAdaptation);
console.log(longPages);

const bookAdventure = books
  .filter((book) => book.genres.includes('adventure'))
  .map((book) => book.title);

console.log(bookAdventure);

// REDUCE METHOD
const allPagesBook = books.reduce((acc, book) => acc + book.pages, 0);
allPagesBook;

// THE ARRAY SORT METHOD
const arr = [3, 1, 7, 6, 2, 9];
const sorted = arr.slice().sort((a, b) => b - a); // ascending sort
arr;
sorted;

const sortedByPages = books.slice().sort((a, b) => a.pages - b.pages);
sortedByPages;
console.log(sortedByPages);

// WORKING IN IMMUTABLE ARRAY
// add elements, delete elements and update elements of an array without changing the original array

// Adding object in the array
const newbooks = {
  id: 6,
  title: 'Harry Potter and the Chambers og Secret',
  author: 'J.K. Rowling',
};

const booksAfterAdd = [...books, newbooks];

console.log(booksAfterAdd);

// DELETE OBJECT FROM THE ARRAY BOOKS
const booksAfterDelete = booksAfterAdd.filter((book) => book.id !== 2);

console.log(booksAfterDelete);

// UPDATE BOOK OBJECT IN THE ARRAY
const bookUpdate = booksAfterDelete.map((book) =>
  book.id === 1 ? { ...book, pages: 3 } : book,
);

console.log(bookUpdate);

*/

// ASYNCHRONOUS JAVASCRIPT ===================>
fetch('https://jsonplaceholder.typicode.com/todos/1')
  .then((response) => response.json())
  .then((data) => console.log(data));

console.log('paul');

async function getTodos() {
  const res = await fetch('https://jsonplaceholder.typicode.com/todos/1');

  const data = await res.json();

  console.log(data);

  return data;
}

getTodos();

console.log('jonas');
