# The Laws of Thermodynamics — Interactive Visualization

An interactive, touch-friendly visualization of the four laws of thermodynamics, built as a
static website with no build step and no external dependencies. It works offline and deploys
directly to GitHub Pages.

**Live site:** [neilbeckwith.github.io/thermodynamics](https://neilbeckwith.github.io/thermodynamics/)

## Files

- `index.html` — page structure: four law panels plus a Sources section and the popup modal.
- `app.js` — all interactivity: the popup system and the four simulations.
- `styles.css` — all styling, responsive from phone (390px) to desktop.
- `README.md` — this file.

## What each panel does

### Zeroth law — thermal equilibrium
Three blocks at 90 °C, 30 °C and 60 °C. "Put in contact" buttons let a pair exchange heat until
their temperatures match. Equalising A with B and then B with C leaves A and C equal too — the
transitive property. Tapping a block opens a popup on thermal equilibrium; numbered dots open
popups on the transitive property and on why the zeroth law defines temperature.

### First law — energy conservation
A piston and cylinder with live readouts of heat in (Q), work done by the system (W) and change in
internal energy (ΔU). Buttons add or remove 10 J of heat and expand or compress the gas by 10 J of
work; the live equation ΔU = Q − W is recomputed after every interaction, and the piston and gas
colour move with the state. The physics sign convention (W is work done *by* the system) is stated
explicitly on the panel, with a popup explaining the chemistry convention (ΔU = Q + W).

### Second law — entropy
Hot and cold reservoirs with adjustable temperatures (sliders, kelvin). A spontaneous 10 J transfer
from hot to cold raises the total entropy by ΔS = Q/Tc − Q/Th, shown on an entropy meter. Trying to
move heat from cold to hot is blocked with the entropy decrease it would require. A heat-engine
diagram shows Qh = 100 J in, work out and waste heat, with the Carnot efficiency η = 1 − Tc/Th
recomputed live from the sliders.

### Third law — absolute zero
A cooling curve from 300 K in halving steps (300, 150, 75, …). Each step halves the remaining
temperature and the entropy falls as T³ (Debye's law); tapping any point shows that step, and the
curve never reaches 0 K. Popups cover absolute zero, residual entropy (ice, about 3.4 J mol⁻¹ K⁻¹),
unattainability, and the perfect crystal.

Every panel states its law plainly, shows its equation, and offers popups with a deeper
explanation plus a real-world example. Popups open one at a time and close with the × button,
by tapping outside, or with Escape.

## Sources

- Callen, H. B. (1985). *Thermodynamics and an Introduction to Thermostatistics* (2nd ed.). Wiley.
- Atkins, P., & de Paula, J. (2018). *Physical Chemistry* (11th ed.). Oxford University Press. Ch. 2 (First Law), Ch. 3 (Second and Third Laws).
- Schroeder, D. V. (2000). *An Introduction to Thermal Physics*. Addison Wesley Longman.
- Zemansky, M. W., & Dittman, R. H. (1997). *Heat and Thermodynamics* (7th ed.). McGraw-Hill.
- Fermi, E. (1956). *Thermodynamics*. Dover.

## Deploy

This is a static site: publish the directory as-is to GitHub Pages (repository root).
No build step, no server code, no CDN dependencies.
