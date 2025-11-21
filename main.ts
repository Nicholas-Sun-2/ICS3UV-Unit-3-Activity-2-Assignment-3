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
const toonies : number = parseInt(String(cents/200));
cents = cents % 200;

const loonies: number = parseInt(String(cents / 100));
cents = cents % 100;

const quarters: number = parseInt(String(cents / 25));
cents = cents % 25;

const dimes: number = parseInt(String(cents / 10));
cents = cents % 10;

const nickels: number = parseInt(String(cents / 5));
cents = cents % 5;

// Printing
console.log(`Your change is: ${toonies} toonies, ${loonies} dollars, ${quarters} quarters, ${dimes} dimes, ${nickels} nickels, and ${cents} cents.`);
