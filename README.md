# Perceive Paradox

A two-page website by Xiaosu Shang for the Web Design final project. It introduces my first-person puzzle game idea and provides a small, interactive 2D sketch of its observation rule.

The rule is that a visible object is solid; a fully hidden object is represented as code. Its position and motion continue in either state. The website demonstrates this distinction without presenting the sketch as the full game or the VecPerceiver engine.

## Getting Started

Open `index.html` in a browser, then select **Try the mechanic**. All styles, scripts, and images are included locally. There are no packages to install or build steps to run.

For a local HTTP preview, run the following from the project folder if Python 3 is installed:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000/`. Stop the preview with Control-C.

### Full feature list

- Project overview with the observation rule, island setting, and author introduction.
- A second page containing an interactive SVG experiment.
- A slider that moves the viewing window.
- A checkbox that covers or uncovers the view.
- Solid and code representations determined by whether any part of the object is visible.
- Continuous movement and bouncing at the ends of the track in either representation.
- Start/Pause, Step, and Reset controls. Step advances the simulation by one quarter of a second.
- A position, velocity, representation, and simulation-time readout.
- Motion that starts only by user choice and pauses when the tab becomes hidden.
- Shared navigation, current-page indication, and a contact email link.
- Desktop columns that become a single column at 700 pixels and below.
- Keyboard controls, visible focus, a skip link, descriptive image text, and status announcements.
- Local SVG illustration and favicon, with no external fonts, libraries, or image requests.

## Using the sketch

1. Select **Start motion** to move the object. The same button pauses it.
2. Move **Viewing window position** with the slider or its arrow keys.
3. Select **Cover the view** to switch the object to code while it keeps moving.
4. While paused, select **Step** to inspect a single movement.
5. Select **Reset** to restore the original position, speed, viewing window, and uncovered state.

The dashed outline and text label distinguish the code state without relying only on color. A short explanation and suggestions appear below the experiment. Without JavaScript, the project description is still readable and the experiment controls remain disabled.

## Design and implementation

The site uses HTML, CSS Grid, Flexbox, native SVG, and plain JavaScript. White, dark text, and a brown accent form the palette. Georgia headings and Arial body text provide a simple type hierarchy.

The content draws on my earlier personal-site notes about Perceive Paradox and VecPerceiver. The game, engine, island transport, cards, and notebook remain ideas or work in progress. This submission is the website and browser sketch, rather than a playable release of the first-person game. Its layout and diagrams were created for this final project.

```text
final/
  index.html              Project overview
  mechanic.html           Interactive sketch page
  styles.css              Shared layout and styles
  mechanic.js             Observation and motion controls
  assets/
    observation.svg       Overview illustration
    mark.svg              Favicon
  PROMPT_LOG.md            User prompt and work achieved
  FEATURES.md              Component and delivery checklist
  README.md                Setup, features, and project summary
  .gitignore              Excludes local operating-system metadata
```

## Verification

- JavaScript syntax, HTML nesting, IDs, labels, local links, image references, and SVG syntax were checked.
- The simulation logic was checked for continued movement in code state, track bounds, animation updates, Step, pause, hidden-tab pause, and Reset.
- Both pages were inspected in the in-app browser at desktop and mobile widths. The 375-pixel and 1280-pixel layouts had no horizontal overflow.
- The in-app preview confirmed range input, covering, movement in code state, pause, deterministic Step, and Reset. Its console contained no errors or warnings.
- Safari was used to check navigation, the local illustration, covering, Step, and Reset. Continuous animation was verified in the in-app preview; Safari's background capture did not advance animation frames during the automated check.
- A second review on December 14 checked the overview and mechanic at 320 pixels, and the mechanic at 700, 701, and 1440 pixels. No horizontal overflow was found. Keyboard focus, state changes, continuous code-state motion, pause, and Reset passed; there were no in-app console errors or warnings. Text contrast is 14.96:1 for dark text on white and 5.87:1 for the brown accent on white.

## Publishing and submission

Upload the `final` folder to `public_html` on i6. The intended URL is:

`https://i6.cims.nyu.edu/~xs2612/final/`

i6 publication is not complete. On December 14, both public HTML URLs returned HTTP 403. The server is reachable, but the available SSH login was rejected. The account holder needs to upload the project or correct its public web permissions. Open both pages at the public URL and check the sketch once more before submitting the link to Brightspace.

The submission archive is `final.zip`. It contains this folder, including all three required Markdown files, and excludes Git history and operating-system metadata.

The project source has also been committed to [GitHub](https://github.com/sxss1weL/perceive-paradox-web-final) for the optional GitHub credit. The repository is separate from the previous assignments.

## Development record

Codex assisted with the implementation, documentation, and checks, as permitted by the final-project instructions. `PROMPT_LOG.md` records the final-project prompts and outcomes; `FEATURES.md` records the completed components and remaining publication step.
