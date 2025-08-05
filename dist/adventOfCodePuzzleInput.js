"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = getData;
const node_localstorage_1 = require("node-localstorage");
const node_fetch_1 = __importDefault(require("node-fetch"));
/**
 * Gets Advent of Code puzzle input, with caching.
 * @param {number} challengeDay - The challenge day number (1-25).
 * @param {string} userCookie - Your session cookie.
 * @param {number|string} [challengeYear=new Date().getFullYear()] - The challenge year.
 * @param {string} [cacheDir='./scratch'] - Directory for local cache.
 * @returns {Promise<string>} The puzzle input.
 * @throws {TypeError|Error} If arguments are invalid or fetch fails.
 */
async function getData(challengeDay, userCookie, challengeYear = new Date().getFullYear(), cacheDir = "./scratch") {
    // Initialize local storage for caching puzzle input
    const localStorage = new node_localstorage_1.LocalStorage(cacheDir);
    // Construct the Advent of Code input URL for the given day and year
    const url = `https://adventofcode.com/${challengeYear}/day/${challengeDay}/input`;
    // Create a unique cache key for this day and year
    const cacheKey = `year${challengeYear}day${challengeDay}_input`;
    // Check if the input is already cached locally
    const cachedPuzzleInput = localStorage.getItem(cacheKey);
    if (cachedPuzzleInput) {
        // Return cached data if available
        return cachedPuzzleInput;
    }
    // Fetch the puzzle input from Advent of Code using the provided session cookie
    const response = await (0, node_fetch_1.default)(url, {
        method: "GET",
        headers: {
            Cookie: userCookie,
        },
    });
    // Throw an error if the fetch was unsuccessful
    if (!response.ok) {
        throw new Error(`Failed to fetch puzzle input for day ${challengeDay}, year ${challengeYear}: ${response.status} ${response.statusText}`);
    }
    // Read the response text (puzzle input)
    const puzzleInput = await response.text();
    // Cache the fetched input for future use
    localStorage.setItem(cacheKey, puzzleInput);
    // Return the puzzle input
    return puzzleInput;
}
