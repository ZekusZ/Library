let BOOKS = [
  {
    title: "Algebra and Functions",
    author: "Author 1",
    publicationYear: 2020,
    section: "Section 1",
    category: "Category 1",
  },
  {
    title: "Basketball and Volleyball",
    author: "Author 2",
    publicationYear: 2021,
    section: "Section 1",
    category: "Category 2",
  },
  {
    title: "Biology and Life Sciences",
    author: "Author 3",
    publicationYear: 2022,
    section: "Section 2",
    category: "Category 3",
  },
  {
    title: "Digital Electronics",
    author: "Author 4",
    publicationYear: 2023,
    section: "Section 2",
    category: "Category 4",
  },
  {
    title: "Hardened steel and Metals",
    author: "Author 5",
    publicationYear: 2024,
    section: "Section 2",
    category: "Category 5",
  },
  {
    title: "Hardware and Networking",
    author: "Author 6",
    publicationYear: 2025,
    section: "Section 2",
    category: "Category 6",
  },
  {
    title: "Mobile Apps Development",
    author: "Author 7",
    publicationYear: 2026,
    section: "Section 3",
    category: "Category 7",
  },
  {
    title: "Robotics and Automation",
    author: "Author 8",
    publicationYear: 2027,
    section: "Section 3",
    category: "Category 8",
  },
];

const inputField = document.getElementById("bookInput");
const searchButton = document.getElementById("searchButton");
const resultsDiv = document.getElementById("searchResults");

//////////////////// 1st book matching the search input ////////////////////

const searchBook = (title) => {
  for (const book of BOOKS) {
    if (book.title.toLowerCase().includes(title.toLowerCase())) {
      return book;
    }
  }
};

searchButton.addEventListener("click", () => {
  const userInput = inputField.value.trim();
  resultsDiv.innerHTML = "";
  const result = searchBook(userInput);

  if (!userInput) {
    resultsDiv.innerHTML = "Please enter a book title to search.";
  } else if (result) {
    resultsDiv.innerHTML = `
      <p>Section: ${result.section}</p>
      <p>Category: ${result.category}</p>
      <p>Title: ${result.title}</p>
      <p>Author: ${result.author}</p>
      <p>Publication Year: ${result.publicationYear}</p>
    `;
  } else {
    resultsDiv.innerHTML = "Book not found.";
  }
});

//////////////////// All books matching the search input ////////////////////

// const searchAuthor = (author) => {
//   const matches = BOOKS.filter(book =>
//     book.author.toLowerCase().includes(author.toLowerCase())
//   );
//   return matches;
// };

// const searchTitle = (title) => {
//   const matches = BOOKS.filter(book =>
//     book.title.toLowerCase().includes(title.toLowerCase())
//   );
//   return matches;
// };



// searchButton.addEventListener("click", () => {
//   const userInput = inputField.value.trim();
//   resultsDiv.innerHTML = "";
//   const result1 = searchTitle(userInput);
//   const result2 = searchAuthor(userInput);

//   if (!userInput) {
//     resultsDiv.innerHTML = "Please enter a book title to search.";
//   } else if (result1.length > 0) {
//     resultsDiv.innerHTML = result1.map(book => `
//       <div class="book-result">
//         <p>Section: ${book.section}</p>
//         <p>Category: ${book.category}</p>
//         <p>Title: ${book.title}</p>
//         <p>Author: ${book.author}</p>
//         <p>Publication Year: ${book.publicationYear}</p>
//       </div>
//     `);
//   } else if (result2.length > 0) {
//     resultsDiv.innerHTML = result2.map(book => `
//       <div class="book-result">
//         <p>Section: ${book.section}</p>
//         <p>Category: ${book.category}</p>
//         <p>Title: ${book.title}</p>
//         <p>Author: ${book.author}</p>
//         <p>Publication Year: ${book.publicationYear}</p>
//       </div>
//     `);
//   } else {
//     resultsDiv.innerHTML = "Book not found.";
//   }
// });

//////////////////// Binary search by book title ////////////////////

// const searchBook = (title) => {
//   let left = 0;
//   let right = BOOKS.length - 1;

//   while (left <= right) {
//     const mid = Math.floor((left + right) / 2);
//     if (BOOKS[mid].title.toLowerCase().includes(title.toLowerCase())) {
//       return BOOKS[mid];
//     } else if (BOOKS[mid].title.toLowerCase() < title.toLowerCase()) {
//       left = mid + 1;
//     } else {
//       right = mid - 1;
//     }
//   }
//   return null;
// };

// searchButton.addEventListener("click", () => {
//   const userInput = inputField.value.trim();
//   resultsDiv.innerHTML = "";
//   const result = searchBook(userInput);

//   if (!userInput) {
//     resultsDiv.innerHTML = "Please enter a book title to search.";
//     return;
//   } else if (result) {
//     resultsDiv.innerHTML = `
//       <p>Section: ${result.section}</p>
//       <p>Category: ${result.category}</p>
//       <p>Title: ${result.title}</p>
//       <p>Author: ${result.author}</p>
//       <p>Publication Year: ${result.publicationYear}</p>
//     `;
//   } else {
//     resultsDiv.innerHTML = "Book not found.";
//   }
// });