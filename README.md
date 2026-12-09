# Stellar Parallax Viewer

Compare a nearby star from two points in Earth's orbit and estimate its distance from its apparent shift.

![Running demo](docs/demo.webp)

[Open the browser app](https://surfingcoder.com/apps/stellar-parallax-viewer/)

## Run locally

Run the following command in this repository and open [localhost:8000](http://localhost:8000).

    python -m http.server 8000

Move the distance slider to see the two apparent positions converge as the star gets farther away. The model uses synthetic positions and a baseline perpendicular to the line of sight. [NASA Science glossary](https://science.nasa.gov/universe/glossary/)

## Verify

The baseline defaults to the maximum perpendicular separation of 2 AU. Shorten it to see the apparent shift decrease without changing the annual parallax angle. **Use simulated shift** copies the current synthetic measurement into the estimator.

Run the following command with Node.js 22 or newer.

    node --test
