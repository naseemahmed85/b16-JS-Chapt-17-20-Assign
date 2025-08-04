// Q1. Declare and initialize an empty multidimensional array. (Array of arrays)

const multiArray = [[], [], []];
    document.write("Empty multidimensional array: " + JSON.stringify(multiArray));



// Q2. Declare and initialize a multidimensional array representing the following matrix:


const matrix = [
      [0, 1, 2, 3],
      [1, 0, 1, 2],
      [2, 1, 0, 1]
    ];

    // Display matrix in browser
    for (let i = 0; i < matrix.length; i++) {
      document.write(matrix[i].join(" ") + "<br>");
    }


// Q3. Write a program to print numeric counting from 1 to 10.


for (let i = 1; i <= 10; i++) {
      document.write(i + "<br>");
    }


// Q4.  Write a program to print multiplication table of any number using for loop. Table number & length should be taken as an input from user.


// Get inputs from user
    const tableNum = parseInt(prompt("Enter the table number:"));
    const tableLength = parseInt(prompt("Enter the table length:"));

    // Check valid input
    if (!isNaN(tableNum) && !isNaN(tableLength) && tableLength > 0) {
      document.write(`<h3>Table of ${tableNum}</h3>`);
      for (let i = 1; i <= tableLength; i++) {
        document.write(`${tableNum} x ${i} = ${tableNum * i}<br>`);
      }
    } else {
      document.write("<p>Invalid input! Please refresh and try again.</p>");
    }



// Q5. Write a program to print items of the following array using for loop:
// fruits = [“apple”, “banana”, “mango”, “orange”, “strawberry”]


const fruits = ["apple", "banana", "mango", "orange", "strawberry"];

    // Print each fruit
    for (let i = 0; i < fruits.length; i++) {
      document.write(fruits[i] + "<br>");
    }


// Q6. Generate the following series in your browser. See example output.
// a. Counting: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15
// b. Reverse counting: 10, 9, 8, 7, 6, 5, 4, 3, 2, 1
// c. Even: 0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20
// d. Odd: 1, 3, 5, 7, 9, 11, 13, 15, 17, 19
// e. Series: 2k, 4k, 6k, 8k, 10k, 12k, 14k, 16k, 18k, 20k


// a. Counting 1 to 15
    const countingArr = [];
    for (let i = 1; i <= 15; i++) countingArr.push(i);
    document.getElementById("counting").textContent = countingArr.join(", ");

    // b. Reverse counting 10 to 1
    const reverseArr = [];
    for (let i = 10; i >= 1; i--) reverseArr.push(i);
    document.getElementById("reverse").textContent = reverseArr.join(", ");

    // c. Even 0 to 20
    const evenArr = [];
    for (let i = 0; i <= 20; i += 2) evenArr.push(i);
    document.getElementById("even").textContent = evenArr.join(", ");

    // d. Odd 1 to 19
    const oddArr = [];
    for (let i = 1; i < 20; i += 2) oddArr.push(i);
    document.getElementById("odd").textContent = oddArr.join(", ");

    // e. Series 2k,4k,...,20k
    const seriesArr = [];
    for (let i = 2; i <= 20; i += 2) seriesArr.push(i + "k");
    document.getElementById("series").textContent = seriesArr.join(", ");




// Q7. You have an array
// A = [“cake”, “apple pie”, “cookie”, “chips”, “patties”] Write a program to enable “search by user input” in an array.
// After searching, prompt the user whether the given item is found in the list or not. Example:



const A = ["cake", "apple pie", "cookie", "chips", "patties"];

    // Get user input
    const userInput = prompt("Welcome to ABC Bakery. What do you want to order?");

    if (userInput) {
      // Convert input to lowercase for case-insensitive search
      const searchItem = userInput.toLowerCase();
      const index = A.indexOf(searchItem);

      if (index !== -1) {
        alert(`${userInput} is available at index ${index} in our bakery.`);
      } else {
        alert(`We are sorry. ${userInput} is not available in our bakery.`);
      }
    } else {
      alert("You didn't enter any item.");
    }





// Q8. Write a program to identify the largest number in the given array.
// A = [24, 53, 78, 91, 12].


const B = [24, 53, 78, 91, 12];

    // Find the largest using Math.max
    const largest = Math.max(...B);

    document.write("Array items: " + B.join(", ") + "<br>");
    document.write("The largest number is: " + largest);



// Q9. Write a program to identify the smallest number in the given array.
// A = [24, 53, 78, 91, 12]


const C = [24, 53, 78, 91, 12];

    // Find the smallest using Math.min
    const smallest = Math.min(...C);

    document.write("Array items: " + C.join(", ") + "<br>");
    document.write("The smallest number is: " + smallest);



// Q10.   Write a program to print multiples of 5 ranging 1 to 100.



for (let i = 5; i <= 100; i += 5) {
      document.write(i + (i < 100 ? ", " : ""));
    }


    