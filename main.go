/**
 * @author Nicholas Sun
 * @version 1.0.0
 * @date 2025-11-21
 * @fileoverview This program converts a cents amount into change.
 */

package main

import (
	"bufio"
	"fmt"
	"os"
	"strconv"
	"strings"
)

func main() {
	// Declaring variables
	var centsAsString string
	var cents int

	// Input
	reader := bufio.NewReader(os.Stdin)
	fmt.Print("Enter a number of cents: ")
	centsAsString, _ = reader.ReadString('\n')
	centsAsString = strings.TrimSpace(centsAsString)
	cents, _ = strconv.Atoi(centsAsString)

	// Calculation
	var toonies = cents / 200 // Interger division will always round down in go. Unfortunately, const cannot be used as it will return an error.
	cents = cents % 200

	var loonies = cents / 100
	cents = cents % 100

	var quarters = cents / 25
	cents = cents % 25

	var dimes = cents / 10
	cents = cents % 10

	var nickels = cents / 5
	cents = cents % 5

	// Printing
	fmt.Printf("Your change is %d toonies, %d dollars, %d quarters, %d dimes, %d nickels, and %d cents.\n", toonies, loonies, quarters, dimes, nickels, cents)
}
