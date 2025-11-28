// const LIBRARY_DATABASE = {
//   Section_1: {
//     Geography: {
//       "Book 1": {
//         title: "Volcanoes and Earthquakes",
//         author: "Author 1",
//         publicationYear: 2020,
//         cover: "assets/bookcovers/Volcanoes&Earthquakes.png"
//       },
//       "Book 2": {
//         title: "Mountains and Rivers",
//         author: "Author 2",
//         publicationYear: 2021,
//         cover: "assets/bookcovers/mountains&rivers.jpg"
//       },
//     },
//     History: {
//       "Book 3": {
//         title: "Ancient Civilizations and Empires",
//         author: "Author 3",
//         publicationYear: 2022,
//         cover: "assets/bookcovers/AncientCivilizations&Empires.jpg"
//       },
//       "Book 4": {
//         title: "War and Revolution",
//         author: "Author 4",
//         publicationYear: 2023,
//         cover: "assets/bookcovers/war&revolution.jpg"
//       },
//     },
//   },
//   Section_2: {
//     Science: {
//       "Book 5": {
//         title: "Atoms and Molecules",
//         author: "Author 5",
//         publicationYear: 2024,
//         cover: "assets/bookcovers/Atoms&Molecules.jpg"
//       },
//       "Book 6": {
//         title: "Cells and Organisms",
//         author: "Author 6",
//         publicationYear: 2025,
//         cover: "assets/bookcovers/Cells&Organisms.jpg"
//       },
//     },
//     Mathematics: {
//       "Book 7": {
//         title: "Algebra and Functions",
//         author: "Author 7",
//         publicationYear: 2026,
//         cover: "assets/bookcovers/Algebra&Functions.jpg"
//       },
//       "Book 8": {
//         title: "Geometry and Vector Analysis",
//         author: "Author 8",
//         publicationYear: 2027,
//         cover: "assets/bookcovers/Geometry&VectorAnalysis.jpg"
//       },
//     },
//   },
//   Section_3: {
//     Sports: {
//       "Book 9": {
//         title: "Table Tennis",
//         author: "Author 9",
//         publicationYear: 2028,
//         cover: "assets/bookcovers/TableTennis.jpg"
//       },
//       "Book 10": {
//         title: "Football",
//         author: "Author 10",
//         publicationYear: 2029,
//         cover: "assets/bookcovers/Football.jpg"
//       },
//     },
//   },
// };

const LIBRARY_DATABASE = {
  Section_1: {
    Geography: {
      "Book 1": {
        title: "Volcanoes",
        author: "Robert Decker",
        publicationYear: 2018,
        cover: "assets/bookcovers/volcanoes.jpg",
      },
      "Book 2": {
        title: "Rivers of the World",
        author: "James Penn",
        publicationYear: 2017,
        cover: "assets/bookcovers/Rivers of the World.jpg",
      },
      "Book 3": {
        title: "Advanced Geography",
        author: "Paul Guinness",
        publicationYear: 2020,
        cover: "assets/bookcovers/Advanced Geography.jpg",
      },
    },
    History: {
      "Book 4": {
        title: "Sapiens: A Brief History of Humankind",
        author: "Yuval Noah Harari",
        publicationYear: 2011,
        cover: "assets/bookcovers/Sapiens A Brief History of Humankind.jpg",
      },
      "Book 5": {
        title: "Guns, Germs, and Steel",
        author: "Jared Diamond",
        publicationYear: 1997,
        cover: "assets/bookcovers/Guns, Germs, and Steel.jpg",
      },
      "Book 6": {
        title: "The Silk Roads",
        author: "Peter Frankopan",
        publicationYear: 2015,
        cover: "assets/bookcovers/The Silk Roads.jpg",
      },
    },
    Culture: {
      "Book 7": {
        title: "The Story of Art",
        author: "E. H. Gombrich",
        publicationYear: 1950,
        cover: "assets/bookcovers/The Story of Art.jpg",
      },
      "Book 8": {
        title: "Ways of Seeing",
        author: "John Berger",
        publicationYear: 1972,
        cover: "assets/bookcovers/Ways of Seeing.jpg",
      },
      "Book 9": {
        title: "The Art Book",
        author: "Phaidon Editors",
        publicationYear: 1994,
        cover: "assets/bookcovers/The Art Book.jpg",
      },
    },
    Travel: {
      "Book 10": {
        title: "Lonely Planet: Japan",
        author: "Lonely Planet",
        publicationYear: 2020,
        cover: "assets/bookcovers/Lonely Planet Japan.jpg",
      },
      "Book 11": {
        title: "Lonely Planet: Egypt",
        author: "Lonely Planet",
        publicationYear: 2019,
        cover: "assets/bookcovers/Lonely Planet Egypt.jpg",
      },
      "Book 12": {
        title: "National Geographic Destinations",
        author: "National Geographic",
        publicationYear: 2018,
        cover: "assets/bookcovers/National Geographic Destinations.jpg",
      },
    },
  },

  Section_2: {
    Science: {
      "Book 13": {
        title: "A Brief History of Time",
        author: "Stephen Hawking",
        publicationYear: 1988,
        cover: "assets/bookcovers/A Brief History of Time.jpg",
      },
      "Book 14": {
        title: "Cosmos",
        author: "Carl Sagan",
        publicationYear: 1980,
        cover: "assets/bookcovers/cosmos.jpg",
      },
      "Book 15": {
        title: "The Selfish Gene",
        author: "Richard Dawkins",
        publicationYear: 1976,
        cover: "assets/bookcovers/The Selfish Gene.jpg",
      },
    },
    Biology: {
      "Book 16": {
        title: "The World of Biology",
        author: "John Hudson Tiner",
        publicationYear: 1859,
        cover: "assets/bookcovers/The World of Biology.jpg",
      },
      "Book 17": {
        title: "The Immortal Life of Henrietta Lacks",
        author: "Rebecca Skloot",
        publicationYear: 2010,
        cover: "assets/bookcovers/The Immortal Life of Henrietta Lacks.jpg",
      },
      "Book 18": {
        title: "Life on Earth",
        author: "David Attenborough",
        publicationYear: 1979,
        cover: "assets/bookcovers/Life on Earth.jpg",
      },
    },
    Physics: {
      "Book 19": {
        title: "The Elegant Universe",
        author: "Brian Greene",
        publicationYear: 1999,
        cover: "assets/bookcovers/The Elegant Universe.jpg",
      },
      "Book 20": {
        title: "Seven Brief Lessons on Physics",
        author: "Carlo Rovelli",
        publicationYear: 2014,
        cover: "assets/bookcovers/Seven Brief Lessons on Physics.jpg",
      },
      "Book 21": {
        title: "Astrophysics for People in a Hurry",
        author: "Neil deGrasse Tyson",
        publicationYear: 2017,
        cover: "assets/bookcovers/Astrophysics for People in a Hurry.jpg",
      },
    },
    Chemistry: {
      "Book 22": {
        title: "The Disappearing Spoon",
        author: "Sam Kean",
        publicationYear: 2010,
        cover: "assets/bookcovers/The Disappearing Spoon.jpg",
      },
      "Book 23": {
        title: "Napoleon’s Buttons",
        author: "Penny Le Couteur",
        publicationYear: 2003,
        cover: "assets/bookcovers/Napoleon’s Buttons.jpg",
      },
      "Book 24": {
        title: "Periodic Tales",
        author: "Hugh Aldersey-Williams",
        publicationYear: 2011,
        cover: "assets/bookcovers/Periodic Tales.jpg",
      },
    },
  },

  Section_3: {
    Sports: {
      "Book 25": {
        title: "Table Tennis",
        author: "Richard McAfee",
        publicationYear: 2016,
        cover: "assets/bookcovers/TableTennis.jpg",
      },
      "Book 26": {
        title: "Football",
        author: "Rob Lloyd Jones",
        publicationYear: 2012,
        cover: "assets/bookcovers/Football.jpg",
      },
      "Book 27": {
        title: "The Science of Running",
        author: "Steve Magness",
        publicationYear: 2013,
        cover: "assets/bookcovers/The Science of Running.jpg",
      },
    },
    Fitness: {
      "Book 28": {
        title: "Strength Training Anatomy",
        author: "Frédéric Delavier",
        publicationYear: 2001,
        cover: "assets/bookcovers/Strength Training Anatomy.jpg",
      },
    },
    Martial_Arts: {
      "Book 29": {
        title: "The Art of War",
        author: "Sun Tzu",
        publicationYear: -500,
        cover: "assets/bookcovers/The Art of War.jpg",
      },
      "Book 30": {
        title: "Brazilian Jiu-Jitsu Basics",
        author: "Gene Simco",
        publicationYear: 2003,
        cover: "assets/bookcovers/Brazilian Jiu-Jitsu Basics.jpg",
      },
      "Book 31": {
        title: "Karate-Do: My Way of Life",
        author: "Gichin Funakoshi",
        publicationYear: 1975,
        cover: "assets/bookcovers/Karate-Do My Way of Life.jpg",
      },
    },
  },

  Section_4: {
    Superheroes: {
      "Book 32": {
        title: "Batman: Year One",
        author: "Frank Miller",
        publicationYear: 1987,
        cover: "assets/bookcovers/Batman Year One.jpg",
      },
      "Book 33": {
        title: "Spider-Man: Blue",
        author: "Jeph Loeb",
        publicationYear: 2002,
        cover: "assets/bookcovers/Spider-Man Blue.jpg",
      },
      "Book 34": {
        title: "Watchmen",
        author: "Alan Moore",
        publicationYear: 1986,
        cover: "assets/bookcovers/Watchmen.jpg",
      },
    },

    Manga_Shonen: {
      "Book 35": {
        title: "Naruto Vol. 1",
        author: "Masashi Kishimoto",
        publicationYear: 1999,
        cover: "assets/bookcovers/Naruto Vol. 1.jpg",
      },
      "Book 36": {
        title: "One Piece Vol. 1",
        author: "Eiichiro Oda",
        publicationYear: 1997,
        cover: "assets/bookcovers/One Piece Vol. 1.jpg",
      },
      "Book 37": {
        title: "My Hero Academia Vol. 1",
        author: "Kohei Horikoshi",
        publicationYear: 2014,
        cover: "assets/bookcovers/My Hero Academia Vol. 1.jpg",
      },
    },

    Manga_Seinen: {
      "Book 38": {
        title: "Berserk Vol. 1",
        author: "Kentaro Miura",
        publicationYear: 1989,
        cover: "assets/bookcovers/Berserk Vol. 1.jpg",
      },
      "Book 39": {
        title: "Vagabond Vol. 1",
        author: "Takehiko Inoue",
        publicationYear: 1998,
        cover: "assets/bookcovers/Vagabond Vol. 1.jpg",
      },
      "Book 40": {
        title: "Monster Vol. 1",
        author: "Naoki Urasawa",
        publicationYear: 1994,
        cover: "assets/bookcovers/Monster Vol. 1.jpg",
      },
    },

    Graphic_Novels: {
      "Book 41": {
        title: "Maus",
        author: "Art Spiegelman",
        publicationYear: 1986,
        cover: "assets/bookcovers/Maus.jpg",
      },
      "Book 42": {
        title: "Persepolis",
        author: "Marjane Satrapi",
        publicationYear: 2000,
        cover: "assets/bookcovers/Persepolis.jpg",
      },
      "Book 43": {
        title: "The Walking Dead Vol. 1",
        author: "Robert Kirkman",
        publicationYear: 2003,
        cover: "assets/bookcovers/The Walking Dead Vol. 1.jpg",
      },
    },
  },
};

const inputField = document.getElementById("bookInput");
const searchButton = document.getElementById("searchButton");
const resultsDiv = document.getElementById("searchResults");

// const searchBook = (title) => {
//   for (const section in LIBRARY_DATABASE) {
//     for (const category in LIBRARY_DATABASE[section]) {
//       for (const bookNumber in LIBRARY_DATABASE[section][category]) {
//         const book = LIBRARY_DATABASE[section][category][bookNumber];
//         if (book.title.toLowerCase().includes(title.toLowerCase())) {
//           return { section, category, bookNumber, book };
//         }
//       }
//     }
//   }
// };

// searchButton.addEventListener("click", () => {
//   const userInput = inputField.value.trim();
//   resultsDiv.innerHTML = "";
//   const result = searchBook(userInput);

//   if (!userInput) {
//     resultsDiv.innerHTML = "Please enter a book title to search.";
//   } else if (result) {
//     resultsDiv.innerHTML = `
//       <p>Section: ${result.section}</p>
//       <p>Category: ${result.category}</p>
//       <p>Book Number: ${result.bookNumber}</p>
//       <p>Title: ${result.book.title}</p>
//       <p>Author: ${result.book.author}</p>
//       <p>publication Year: ${result.book.publicationYear}</p>
//     `;
//   } else {
//     resultsDiv.innerHTML = "Book not found.";
//   }
// });

const searchBook = Object.entries(LIBRARY_DATABASE).flatMap(
  ([section, categories]) =>
    Object.entries(categories).flatMap(([category, books]) =>
      Object.entries(books).map(([bookNumber, book]) => ({
        section,
        category,
        bookNumber,
        ...book,
      }))
    )
);

searchButton.addEventListener("click", () => {
  const userInput = inputField.value.trim().toLowerCase();
  resultsDiv.innerHTML = "";
  const result = searchBook.filter((book) =>
    book.title.toLowerCase().includes(userInput.toLowerCase())
  );

  if (!userInput) {
    resultsDiv.innerHTML = "Please enter a book title to search.";
    return;
  }

  if (userInput.length < 3) {
    resultsDiv.innerHTML = "Please enter at least 3 characters.";
    return;
  }

  // if (result.length > 0) {
  //   resultsDiv.innerHTML = result.map((book) => `
  //     <p>Title: ${book.title}</p>
  //     <p>Author: ${book.author}</p>
  //     <p>publication Year: ${book.publicationYear}</p>
  //     <p>Section: ${book.section}</p>
  //     <p>Category: ${book.category}</p>
  //     <p>Book Number: ${book.bookNumber}</p>
  //   `);
  // } else {
  //   resultsDiv.innerHTML = "Book not found.";
  // }

  if (result.length > 0) {
    resultsDiv.innerHTML = result
      .map(
        (book) => `
    <div class="book-card" style="background-image: url('${book.cover}')">
      <div class="book-info">
        <h2>${book.title}</h2>
        <p>${book.author}</p>
        <p>Section: ${book.section}</p>
        <p>Category: ${book.category}</p>
        <p>Book Number: ${book.bookNumber}</p>
      </div>
    </div>
    `
      )
      .join("");
  } else {
    resultsDiv.innerHTML = "Book not found.";
  }
});

inputField.addEventListener("input", () => {
  const userInput = inputField.value.trim().toLowerCase();
  resultsDiv.innerHTML = "";
  const result = searchBook.filter((book) =>
    book.title.toLowerCase().includes(userInput.toLowerCase())
  );

  if (userInput.length < 3) return;

  // if (result.length > 0) {
  //   resultsDiv.innerHTML = result.map((book) => `
  //     <p>Title: ${book.title}</p>
  //     <p>Author: ${book.author}</p>
  //     <p>publication Year: ${book.publicationYear}</p>
  //     <p>Section: ${book.section}</p>
  //     <p>Category: ${book.category}</p>
  //     <p>Book Number: ${book.bookNumber}</p>
  //   `);
  // } else {
  //   resultsDiv.innerHTML = "No books found.";
  // }

  if (result.length > 0) {
    resultsDiv.innerHTML = result
      .map(
        (book) => `
    <div class="book-card" style="background-image: url('${book.cover}')">
      <div class="book-info">
        <h2>${book.title}</h2>
        <p>${book.author}</p>
        <p>Section: ${book.section}</p>
        <p>Category: ${book.category}</p>
        <p>Book Number: ${book.bookNumber}</p>
      </div>
    </div>
    `
      )
      .join("");
  } else {
    resultsDiv.innerHTML = "Book not found.";
  }
});