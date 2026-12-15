# Anime Hero Shooter (fan project)

Unofficial fan-made hobby project. All characters belong to their original creators.

A hero select page and a profile page for each hero (stats, abilities, passives, team-ups, playstyle).

## Files

- `index.html`: the page shell
- `css/styles.css`: all styling and hover effects
- `js/heroes.js`: hero data (stats, abilities, text) and the image paths
- `js/app.js`: page routing, hover particle effects and rendering
- `assets/cards/`: hero select card art (3:4)
- `assets/profiles/`: profile panel art (2:3)
- `assets/icons/`: ability icons and team-up icons (transparent PNG masks, tinted in the hero's color by the page)

## Preview locally

Serve the folder instead of double-clicking `index.html`, because browsers block the icon masks on `file://` pages:

    python3 -m http.server 8000

Then open http://localhost:8000

## Publish with GitHub Pages

1. Create a public repository on github.com.
2. Upload everything in this folder (the contents, not the zip) to the repository root.
3. Go to Settings > Pages, choose "Deploy from a branch", branch `main`, folder `/ (root)`, and save.
4. The site appears at `https://<your-username>.github.io/<repository-name>/` after a minute or two.

## Changing art or text

- Replace a file in `assets/` with a new image under the same name, or
- Edit the hero entries in `js/heroes.js` (text) and the `IMG` paths at the top of that file.
