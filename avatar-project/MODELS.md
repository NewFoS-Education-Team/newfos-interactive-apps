# Phoebe model review notes
All three instruments are conceptual models of established physics, not validated reproductions of NewFoS apparatus. No researcher approval implied.

## Interference
See REVIEW.md. Sample 931 uniformly spaced points across 8π dimensionless time. Peak and RMS are sampled statistics. Tests: p=180,b=1,r=1 gives near zero; p=0,b=1,r=1 gives peak near 2; p=180,b=.5,r=1 gives peak near .5.

## Phase encoding
Symbols 0 and 1 are mapped to 0 and 180 degrees. Idealized detector statistic cos(φ−reference) plus deterministic disturbance n sin(13.7i+1.2); negative maps to 1, otherwise 0. This is not encryption or hardware simulation. No stochastic claims. Boundary checks: reference 0 and n=0 recovers all bits; reference 180 and n=0 inverts all bits; near quadrature is ambiguous. The fixed threshold resolves numerical ties as a teaching convention.

## Quadratic mixing
x=a cos(2πf1 t)+b cos(2πf2 t); y=x+kx². Frequencies in relative units; all phases zero. Coefficients at f1,f2 are a,b; DC=k(a²+b²)/2; harmonics 2f1,2f2 have coefficients ka²/2,kb²/2; difference and sum each kab. Merge coincident frequencies before taking absolute value. No dispersion, damping, coupling dynamics or calibration. Check k=0 gives original tones only; f1=3,f2=5,k=1,a=b=1 gives DC 1, f2−f1=2 amplitude 1, sum 8 amplitude 1, second harmonics 6 and 10 amplitude .5. Coincident frequencies including DC must merge. Review whether this is appropriate scaffolding for actual phi-bit research before making that connection.

## Review workflow
Reviewer records name, date, instrument, issue, correction, and approval status in REVIEW.md or GitHub review. Test keyboard navigation, mobile rendering, iframe storage behavior, accessible result summaries, and scientific wording. Advanced instruments remain unimplemented pending source/model review.
