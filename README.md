# Amer Karim — Bearing Life (عمر المدحرجات)

An Arabic machine-design page: the basic rating life of a rolling bearing in millions of revolutions, the same life in hours at a working speed, and the load that gives a wanted life. Shaft Torsion and Key and Keyway carry the torque; this page is what the bearings under the shaft will survive.

Live page: https://amerkarim996.github.io/Amer-Karim-Bearing-Life/

## What it does

**Card 1 — the basic rating life.** With dynamic load rating C and equivalent load P,

    L₁₀ = (C/P)^p

where p is 3 for ball bearings and 10/3 for roller bearings. A 30 kN bearing carrying 6 kN is a ratio of 5, so 125 million revolutions; the same ratio on a roller bearing gives 213.7 million, which the page shows when the type is switched.

**Card 2 — the life in hours.** At n rpm,

    L₁₀h = 10⁶ L₁₀ / (60 n)

and 125 million revolutions at 1500 rpm is 1388.89 hours, just under two months of continuous running.

**Card 3 — the load a wanted life allows.** Turned round,

    P = C / L₁₀^(1/p)

with L₁₀ the revolutions that the wanted hours and speed imply. Twenty thousand hours at 1500 rpm is 1800 million revolutions, so a 30 kN bearing may carry 2.466 kN.

## Refusals (all in Arabic)

- A bearing type other than BALL or ROLLER.
- A dynamic rating, an equivalent load, a speed or a wanted life of zero or less.
- Anything that is not a number.

## Limits

- The basic rating only. No life modification factor for lubrication, contamination or a very low speed, which is what ISO 281 adds on top and what a real selection uses.
- The equivalent load is an input. The page does not combine radial and axial loads with the X and Y factors, and it does not know the bearing's contact angle.
- No reliability other than 90 per cent: L₁₀ is by definition the life that nine bearings in ten survive, and the page does not give L₅ or L₁.
- No static rating check for a bearing that turns slowly or stands still, and no limit on the speed itself.
- The bearing type is treated as one number p. A real catalogue rating already carries the manufacturer's assumptions, and the page takes the figure on trust.

## Run it

    npm test

The suite runs on Node 18, 20 and 22 through GitHub Actions, and the page loads the same `lib.js` the tests load.

## Licence

MIT.