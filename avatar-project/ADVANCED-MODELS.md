# Advanced Phoebe instruments: review draft

All three are educational mathematical models. None reproduces the acoustic apparatus or published phase-cache algorithm. Research citations are connections for reviewers, not validation of these models.

## Shared drive and logical records
Physical phase vector = (d,2d,3d) modulo 360 degrees. Multipliers are illustrative, not fitted. Recording copies only a selected coordinate into a persistent logical record. At d=90 degrees, physical phases are 90,180,270; updating B alone records 0,180,0. The distinction between recording and physical control must remain explicit. Ask project 1 reviewers whether this analogy helps or misleads, and what mapping would better represent actual research.

## Gates
Real amplitudes in ordered basis 00,01,10,11. X and Z act on first index, H maps (a,b,c,d) to ((a+c),(b+d),(a-c),(b-d))/sqrt(2). CNOT permutes 10 and 11. All preserve squared norm; global signs do not imply distinct physical quantum states. No quantum measurement or acoustic control mapping. Compare HZ and ZH carefully: these need not differ only by a global sign for general states. Related DOI 10.1038/s41598-022-18314-5.

## Period finding
For offered coprime pairs, enumerate a^j mod m starting at 1 until repeat. Indicator equals 1 for residue 1. DFT magnitude = |sum x_j exp(-2πijk/N)|/N. Largest positive-frequency bin need not uniquely identify fundamental; harmonics and finite-window leakage are expected. Period is reported from exact residue enumeration, not inferred from spectrum. No factorization or performance claim. Related DOI 10.1038/s44172-026-00623-6.

## Review checks
Run node advanced-models.test.cjs; test switching, hint and explanation interactions, keyboard navigation and small screens. Project 1 and applied mathematics reviewers should verify conceptual boundaries, equations and terminology before release.
