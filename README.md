# Eclipse Engine

Eclipse Engine is an interactive solar eclipse observatory. Fly around the Earth–Moon system, follow the Moon’s shadow across the rotating Earth, and watch daylight change from a fixed observing site.

![Eclipse Engine showing the Moon’s shadow cone, a textured Earth, and a total eclipse at the observing site](docs/orbit.webp)

## Features

- Compare **total**, **annular**, and **near-miss** scenarios.
- Switch between **Orbit**, **Earth**, and **Sun** views. Drag to rotate the Orbit and Earth cameras and scroll or pinch to zoom.
- Scrub three hours on either side of peak alignment or play the eclipse at three speeds.
- Read the fraction of the solar disc obscured, trace the shadow’s path, and export a PNG of the viewport.

## Run locally

Download or clone the repository, then open `index.html` in a modern browser. The app works offline and needs no installation, account, or API key.

Use **1**, **2**, and **3** to change views, **Space** to play or pause, and **R** to reset the camera. The in-app **Field guide** explains the eclipse phases and controls.

## How it works

The app uses HTML, CSS, vanilla JavaScript, and Canvas 2D. It projects a rotating, textured Earth from the camera’s position and computes the area where the Sun’s apparent disc overlaps the Moon’s at the observing site. It intersects the shadow axis with a spherical Earth to draw the ground track.

The scenarios illustrate the geometry of eclipses. Orbital distances and the Sun’s size are compressed in the Orbit view.

## Test

The geometry tests use the Node.js test runner. With Node.js 18 or newer, run:

```sh
node --test tests/model.test.cjs
```

## Publish with GitHub Pages

Push the repository to GitHub. Under **Settings → Pages**, choose **Deploy from a branch**, select **main** and **/ (root)**, then save. The root `index.html` is the entry point.

## Credits and license

- Earth surface and cloud imagery by Reto Stöckli and the NASA Earth Observatory team. [Blue Marble](https://science.nasa.gov/earth/earth-observatory/the-blue-marble-true-color-global-imagery-at-1km-resolution/)
- Earth night imagery by NASA Earth Observatory. [Black Marble flat maps](https://science.nasa.gov/earth/earth-observatory/earth-at-night/maps/)
- Lunar imagery by NASA’s Scientific Visualization Studio. [CGI Moon Kit](https://svs.gsfc.nasa.gov/4720/)
- Space Grotesk and Instrument Serif are distributed under the SIL Open Font License. The license texts are embedded in `index.html`.

The original simulator code is available under the [MIT License](LICENSE). The imagery and fonts retain their respective terms.
