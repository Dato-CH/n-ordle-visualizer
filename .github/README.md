# N-ordle Visualizer

Turn a finished [Octordle](https://www.britannica.com/games/octordle), or a similar game of any size, into an image you can share, with or without letters.

1. Set the number of words and guesses.
2. Type the correct words, then your guesses.
3. Save, copy or share the image.

## Development

Open the folder in an editor with dev container support, such as Zed. Only Docker is needed on the host.

    npm run dev      # http://localhost:5173
    npm test
    npm run build

Pushing to `main` deploys to GitHub Pages. Set **Settings > Pages > Source** to **GitHub Actions** once.
