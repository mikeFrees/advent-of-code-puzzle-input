/**
 * Gets Advent of Code puzzle input, with caching.
 * @param {number} challengeDay - The challenge day number (1-25).
 * @param {string} userCookie - Your session cookie.
 * @param {number|string} [challengeYear=new Date().getFullYear()] - The challenge year.
 * @param {string} [cacheDir='./scratch'] - Directory for local cache.
 * @returns {Promise<string>} The puzzle input.
 * @throws {TypeError|Error} If arguments are invalid or fetch fails.
 */
export default function getData(challengeDay: number, userCookie: string, challengeYear?: number | string, cacheDir?: string): Promise<string>;
