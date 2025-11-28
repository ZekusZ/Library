// Problem statement:
// User will enter a book name, We need to find the book position, Position is the index of the book.
// There are multiple sections each section with multiple categories and each category contain multiple books.

// Pseudocode:
// Create Input for the user to enter the book name
// Create search button for the user to click
// On click of the search button, call the search function
// >> Read input value
// >> Search the book in the library database
// >> >> ...
// >> If book is not found, output "Book not found"

// Input: Book 5
// Output: Section 2 Category 3 author: Author 5 publicationYear: 2024

// TASK #1:

// Structure of the library database:
// Section 1:
//  >> Category 1:
//      >> Book 1
//      >> Book 2
//  >> Category 2:
//      >> Book 3
//      >> Book 4
// Section 2:
//  >> Category 3:
//      >> Book 5
//      >> Book 6
//  >> Category 4:
//      >> Book 7
//      >> Book 8
// Section 3:
//  >> Category 5:
//      >> Book 9
//      >> Book 10

// const LIBRARY_DATABSE = {
//     Section_1: {
//         "Category 1": {
//             "Book 1": {
//                 "title": "Book 1",
//                 "author": "Author 1",
//                 "publicationYear": 2020
//             },
//             "Book 2": {
//                 "title": "Book 2",
//                 "author": "Author 2",
//                 "publicationYear": 2021
//             }
//         },
//         "Category 2": {
//             "Book 3": {
//                 "title": "Book 3",
//                 "author": "Author 3",
//                 "publicationYear": 2022
//             },
//             "Book 4": {
//                 "title": "Book 4",
//                 "author": "Author 4",
//                 "publicationYear": 2023
//             }
//         }
//     },
//     "Section 2": {
//         "Category 3": {
//             "Book 5": {
//                 "title": "Book 5",
//                 "author": "Author 5",
//                 "publicationYear": 2024
//             }
//         },
//         "Category 4": {
//             "Book 7": {
//                 "title": "Book 7",
//                 "author": "Author 7",
//                 "publicationYear": 2026
//             },
//             "Book 8": {
//                 "title": "Book 8",
//                 "author": "Author 8",
//                 "publicationYear": 2027
//             }
//         }
//     },
//     "Section 3": {
//         "Category 5": {
//             "Book 9": {
//                 "title": "Book 9",
//                 "author": "Author 9",
//                 "publicationYear": 2028
//             }
//         }
//     }
// }

// TASK #2;
// const BOOKS = [
//     {
//         "title": "Book 1",
//         "author": "Author 1",
//         "publicationYear": 2020,
//         "section": "Section 1",
//         "category": "Category 1",
//     },
//     {
//         "title": "Book 2",
//         "author": "Author 2",
//         "publicationYear": 2021,
//         "section": "Section 1",
//         "category": "Category 2"
//     },
//     {
//         "title": "Book 3",
//         "author": "Author 3",
//         "publicationYear": 2022,
//         "section": "Section 2",
//         "category": "Category 3"
//     },
//     {
//         "title": "Book 4",
//         "author": "Author 4",
//         "publicationYear": 2023,
//         "section": "Section 2",
//         "category": "Category 4"
//     },
//     {
//         "title": "Book 5",
//         "author": "Author 5",
//         "publicationYear": 2024,
//         "section": "Section 2",
//         "category": "Category 5"
//     },
//     {
//         "title": "Book 6",
//         "author": "Author 6",
//         "publicationYear": 2025,
//         "section": "Section 2",
//         "category": "Category 6"
//     },
//     {
//         "title": "Book 7",
//         "author": "Author 7",
//         "publicationYear": 2026,
//         "section": "Section 3",
//         "category": "Category 7"
//     },
//     {
//         "title": "Book 8",
//         "author": "Author 8",
//         "publicationYear": 2027,
//         "section": "Section 3",
//         "category": "Category 8"
//     }
// ]
