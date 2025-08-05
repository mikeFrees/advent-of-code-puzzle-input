# advent-of-code-puzzle-input

Fetches and caches Advent of Code puzzle input for a given day and year, using your session cookie.

## Installation

```sh
npm install advent-of-code-puzzle-input
```

## Usage

```js
import getData from "advent-of-code-puzzle-input";

// Example usage:
const input = await getData(1, "session=your_cookie_here", 2023);
// input is the puzzle input for day 1, 2023
```

### Parameters

- `challengeDay` (number): The challenge day (1-25).
- `userCookie` (string): Your Advent of Code session cookie (e.g., `"session=...;"`).
- `challengeYear` (number|string, optional): The year (default: current year).
- `cacheDir` (string, optional): Directory for local cache (default: `./scratch`).

## Caching

Puzzle input is cached locally using [node-localstorage](https://www.npmjs.com/package/node-localstorage).

## Requirements

- Node.js 14+
- Your Advent of Code session cookie

## License

MIT