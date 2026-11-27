# GAP registration form mockup

Mockup of the new GNAT Academic Program registration form, with the three
membership levels (Community, Educator, Partner). Static site. It does not
send or store anything.

## Preview on your machine

```
python3 -m http.server 8000
```

Then open http://localhost:8000

## Put it online (GitHub Pages, free)

Step 1. Create the local repository.

```
git init -b main && git add . && git commit -m "GAP registration form mockup"
```

Step 2. Create the GitHub repository and push.

```
gh repo create GNAT-Academic-Program/gap-form --public --source=. --push
```

Step 3. Turn on GitHub Pages for the main branch.

```
gh api -X POST repos/GNAT-Academic-Program/gap-form/pages -f "source[branch]=main" -f "source[path]=/"
```

About one minute later the page is live at:

https://gnat-academic-program.github.io/gap-form/

Every push to `main` updates that page.

## Share links

The link can open with a level already selected.

- Community: https://gnat-academic-program.github.io/gap-form/?tier=community
- Educator: https://gnat-academic-program.github.io/gap-form/?tier=educator
- Partner: https://gnat-academic-program.github.io/gap-form/?tier=partner

## Editing

See `AGENTS.md` for the file layout and the rules for the IDE agent.
