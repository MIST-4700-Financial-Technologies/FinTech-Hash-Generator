# SHA-256 Hash Generator

A small browser-based app for a FinTech class exercise about cryptographic hashes, Bitcoin mining, and nonces.

Students can enter any text, generate its SHA-256 hash, and then repeatedly change the input to see how small changes produce completely different hashes. In the class exercise, students try to guess a number between 1 and 50 from the hash and then experiment with adding a nonce to the input.

## Run Locally

Open `index.html` in a browser. No build step or dependencies are required.

## Classroom Use

1. Pick a secret number from 1 to 50.
2. Generate the SHA-256 hash for that number.
3. Share the hash with students and ask them to find the original number by trial.
4. Add a nonce to the input, such as `27-1`, `27-2`, or `27-3`, and show how the hash changes.
5. Define a mining target, such as a hash that starts with `00`, and have students search for a nonce that satisfies it.

## Technical Notes

The app uses the browser's built-in Web Crypto API for SHA-256 hashing. It hashes the exact text in the input box, including spaces and line breaks.
