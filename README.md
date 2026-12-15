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
2. Upload everything in this folder (the contents, not the zip and not the folder itself) to the repository root, so `index.html`, `css`, `js` and `assets` are listed on the repository's front page.
3. Go to Settings > Pages, choose "Deploy from a branch", branch `main`, folder `/ (root)`, and save.
4. The site appears at `https://<your-username>.github.io/<repository-name>/` after a minute or two.

## Changing art or text

- Replace a file in `assets/` with a new image under the same name, or
- Edit the hero entries in `js/heroes.js` (text) and the `IMG` paths at the top of that file.

## Troubleshooting GitHub Pages

- **"Choose a Jekyll theme" or only the README shows:** GitHub can't find `index.html` at the top level of the repository. Open the repository's front page: it must list `index.html`, `css`, `js` and `assets` directly. If you see the zip file, or a folder that contains them, upload the contents again to the top level.
- **Theme prompt anyway:** `_config.yml` already selects a theme, and the site works without changing anything else. The theme does not restyle `index.html`.
- **Hidden files:** `.nojekyll` is a hidden file and some uploads skip it. The site works with or without it.
- **Still unpublished:** Settings > Pages > Source must be "Deploy from a branch", with branch `main` and folder `/ (root)`. Check the Actions tab for a failed "pages build and deployment" run.
