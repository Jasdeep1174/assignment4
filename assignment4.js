// Jasdeep Sandhu
// Assignment 4: JavaScript Function Practice
// This file contains four JavaScript functions and their tests.

// Function 1: Find the maximum of three numbers
function calculateMax(a, b, c) {
    // Start with the first number so negative numbers are handled correctly.
    let largest = a;

    if (b > largest) {
        largest = b;
    }

    if (c > largest) {
        largest = c;
    }

    return largest;
}

// Function 2: Find the minimum of three numbers
function calculateMin(a, b, c) {
    // Start with the first number so the result is always based on the supplied values.
    let smallest = a;

    if (b < smallest) {
        smallest = b;
    }

    if (c < smallest) {
        smallest = c;
    }

    return smallest;
}

// Function 3: Add an article before a word
function addArticle(word) {
    // Convert only the first letter to lowercase for comparison, preserving the original word.
    let firstLetter = word[0].toLowerCase();

    if (firstLetter === "a" || firstLetter === "e" || firstLetter === "i" || firstLetter === "o" || firstLetter === "u") {
        return "an " + word;
    }

    return "a " + word;
}

// Function 4: Count occurrences of a letter
function checkForCharOccurrence(text, letter) {
    let count = 0;

    // Examine each character using its index and count exact, case-sensitive matches.
    for (let i = 0; i < text.length; i++) {
        if (text[i] === letter) {
            count++;
        }
    }

    // Return the total after examining the entire string.
    return count;
}

// Maximum function tests
console.log("Maximum test 1: Expected 31, Actual:", calculateMax(13, 31, 26));
console.log("Maximum test 2: Expected 8, Actual:", calculateMax(8, 3, 5));
console.log("Maximum test 3: Expected 12, Actual:", calculateMax(4, 6, 12));
console.log("Maximum test 4: Expected 7, Actual:", calculateMax(7, 7, 2));
console.log("Maximum test 5: Expected -3, Actual:", calculateMax(-8, -3, -6));
console.log("Maximum test 6: Expected 4, Actual:", calculateMax(4, 4, 4));
console.log("Maximum test 7: Expected 0, Actual:", calculateMax(-5, 0, -2));

// Minimum function tests
console.log("Minimum test 1: Expected 13, Actual:", calculateMin(13, 31, 26));
console.log("Minimum test 2: Expected 3, Actual:", calculateMin(8, 3, 5));
console.log("Minimum test 3: Expected 2, Actual:", calculateMin(4, 6, 2));
console.log("Minimum test 4: Expected 2, Actual:", calculateMin(7, 7, 2));
console.log("Minimum test 5: Expected -8, Actual:", calculateMin(-8, -3, -6));
console.log("Minimum test 6: Expected 4, Actual:", calculateMin(4, 4, 4));
console.log("Minimum test 7: Expected 2, Actual:", calculateMin(2, 9, 2));

// Article function tests
console.log("Article test 1: Expected an egg, Actual:", addArticle("egg"));
console.log("Article test 2: Expected a car, Actual:", addArticle("car"));
console.log("Article test 3: Expected an Apple, Actual:", addArticle("Apple"));
console.log("Article test 4: Expected a Book, Actual:", addArticle("Book"));
console.log("Article test 5: Expected an umbrella, Actual:", addArticle("umbrella"));
console.log("Article test 6: Expected an island, Actual:", addArticle("island"));
console.log("Article test 7: Expected an Orange, Actual:", addArticle("Orange"));

// Letter count function tests
console.log("Letter count test 1: Expected 4, Actual:", checkForCharOccurrence("mississippi", "s"));
console.log("Letter count test 2: Expected 3, Actual:", checkForCharOccurrence("banana", "a"));
console.log("Letter count test 3: Expected 0, Actual:", checkForCharOccurrence("hello", "z"));
console.log("Letter count test 4: Expected 2, Actual:", checkForCharOccurrence("Apple", "p"));
console.log("Letter count test 5: Expected 1, Actual:", checkForCharOccurrence("AaA", "a"));
console.log("Letter count test 6: Expected 0, Actual:", checkForCharOccurrence("", "a"));
console.log("Letter count test 7: Expected 2, Actual:", checkForCharOccurrence("AaA", "A"));
console.log("Letter count test 8: Expected 1, Actual:", checkForCharOccurrence("x", "x"));
// AI learning and research references
// I used ChatGPT to explain programming concepts, organize the assignment,
// research string operations, and review my code for errors.
// I wrote my own four function implementations using the concepts learned.
// I checked my understanding by testing the functions with the assignment's
// sample inputs and additional inputs, comparing expected and actual results.

// Learning references:
// CNIB AI Apprenticeship, Weeks 7 and 8 lesson notes and practice files.

// MDN - Conditional statements:
// https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Conditionals

// MDN - Useful string methods, including indexing, length, slicing and case conversion:
// https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Useful_string_methods

// MDN - Loops and iteration:
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Loops_and_iteration

// MDN - Return statements:
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/return