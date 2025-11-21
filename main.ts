/**
 * @author Nicholas Sun
 * @version 1.0.0
 * @date 2025-11-21
 * @fileoverview This program converts a cents amount into change.
 */

// Declaring variables
const centsAsString : string = prompt("Enter a number of cents:") || "0";
let cents : number = parseInt(centsAsString);

// Calculation

// String converts the number, and parseInt converts it again and then rounds the number down. This will be used again.
let toonies : number = parseInt(String(cents/200));
cents = cents % 200;

let loonies: number = parseInt(String(cents / 100));
cents = cents % 100;

let quarters: number = parseInt(String(cents / 25));
cents = cents % 25;

let dimes: number = parseInt(String(cents / 10));
cents = cents % 10;

let nickels: number = parseInt(String(cents / 5));
cents = cents % 5;

// Printing
console.log(`Your change is: ${toonies} toonies, ${loonies} dollars, ${quarters} quarters, ${dimes} dimes, ${nickels} nickels, and ${cents} cents.`);
