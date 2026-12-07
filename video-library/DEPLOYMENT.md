# Video Library v20 deployment

Prepared on December 7, 2026 from the supplied `Video Library v20.html`. The supplied file is authoritative; older catalog entries were not restored.

Source SHA-256: `33cdd19471d8f1fd535d2f888668a70a5eb55f750251b9282db6c8259764086d`.

## Deployment changes

- Extracted 142 cover images, six animation sprite sheets and one logo into relative, content-hashed `assets/` paths. All 149 asset files are byte-identical to the supplied embedded assets and to files already in the repository. No lossy conversion was applied.
- Retained the previous deployment's three small-screen width fixes (search, card grid and avatar grid) and asynchronous image decoding. Lazy loading remains enabled.
- Removed 23 unused cover files belonging to the recordings omitted by v20. Git history retains the previous version.
- Repaired the footer's HTTP 404 privacy link to the [current University Privacy Statement](https://privacy.arizona.edu/privacy-statement).
- Preserved the supplied visual design, catalog, metadata, transcript index, routing, notices and application features. No deployment configuration, root files or other applications changed.

The HTML is 3,657,996 bytes, down from the supplied standalone file's 13,687,191 bytes (73.3% smaller). The extracted assets total 7,522,810 bytes and can be independently cached and loaded as needed. No build step, external JavaScript framework or Drupal dependency is required. Serve through HTTPS for Web Crypto and clipboard functionality.

## Comparison with the deployed version

The live GitHub Pages HTML was fetched and verified byte-for-byte against `main` at `0df2a0c0977d574b9e1ae7cf1c3e4ced261059e3`.

| Catalog measure | Previous deployment | v20 |
| --- | ---: | ---: |
| Recordings | 165 | 142 |
| Listed duration | 149 h 3 min | 140 h 10 min |
| Research Experience and Mentoring | 58 | 58 |
| Community College Workshop | 72 | 72 |
| Student-Centered Leadership Training | 35 | 12 |
| Extracted assets | 172 | 149 |
| HTML bytes | 3,974,487 | 3,657,996 |

There are no new recording IDs. The 23 omitted recordings are leadership project ideation/check-in sessions, including the Jinli Chen DEIB project check-in. Removed IDs: `03001`–`03016`, `03020`, `03029`, `03031`, `03033`, `03035`, `03037`, `03039`. This selection is preserved from v20; no accidental loss was found in the conversion.

Every retained record's descriptive metadata is unchanged from the old catalog. Encrypted recording references were regenerated in v20, but all 142 decrypt to the same Box file IDs as before. The search index is smaller and is preserved exactly from v20. No search algorithm, filter, visual feature or interactive feature was added or removed by v20 relative to the prior application code. The three collections, session-type filters, metadata and transcript search, scattered matches, detail pages, speaker corrections, citations, key moments, related links, access requests and avatars remain available.

## Validation

Automated checks used Microsoft Edge (Chromium) with isolated browser storage and local HTTP servers. A cross-origin iframe used a separate hostname to exercise embedding independently of the host page.

- Compared all 142 records with the authoritative source and decoded all extracted image bytes for equality; preserved the transcript index exactly.
- Validated all 142 decrypted recording references against the previous version and all detail titles/routes and new-tab Box link targets.
- Loaded all 149 image/sprite assets successfully; no missing assets or application JavaScript errors.
- Checked home and detail layouts at 320, 375, 768, 1024 and 1440 pixels; no horizontal overflow. Inspected screenshots at mobile and desktop sizes.
- Checked collection counts, session-type subfilters, empty-state reset, metadata/people search, transcript matches, multiword matching and scattered results against the standalone v20 file.
- Checked cross-origin iframe search, filters and detail navigation, including tablet/mobile overflow checks.
- Checked APA/BibTeX citation switching/copying, chapter time copying and cite-worthy moment filtering.
- Checked speaker correction persistence after reload and search updates using a temporary test name in isolated storage; no test edits are present in the shipped catalog.
- Checked access-request email composition and its fallback panel without sending email, plus back navigation and unknown-record handling.
- Scanned for common API key, access token, password and private-key patterns; none found. The pre-existing client-side Box-link obfuscation key is not an authentication credential and does not protect the catalog from readers.

## External links and limitations

The public-link check found one broken footer link, repaired above. The research PDF for Kraseman's SAW-device work initially timed out but passed a repeat HTTP check. An automated request to DOI `10.1029/2025EA004509` returned HTTP 403. The DOI matches both [Wiley's published article](https://agupubs.onlinelibrary.wiley.com/doi/full/10.1029/2025EA004509) and [the University of Arizona publication record](https://experts.arizona.edu/en/publications/geometric-phase-sensing-of-environmental-conditions-using-ambient/), so it was preserved. Other checked public references resolved successfully.

Recording URLs are syntactically valid, decrypt correctly and match existing links. An unauthenticated Box reference redirected to login as expected. Authenticated playback and permissions for all 142 recordings have **not** been verified. This application links to Box in new tabs; it does not embed video players or host video files.

The catalog contains participant names, summaries derived from transcripts and research descriptions. Public inclusion in this branch and draft PR was explicitly approved after this was flagged. Keep `noindex, nofollow` and the educational-use notices. These are not access controls: Box permissions enforce recording access, while catalog content and the browser-readable search data are publicly available. Existing public Git history also retains the older catalog and covers.

Browser-local speaker corrections are not shared with other viewers or written back to GitHub. Embedded browsers may partition or block local storage; the supplied application handles unavailable storage. An HTML copy saved separately must be kept alongside its `assets/` directory. Safari/Firefox and the actual Drupal editing/publishing pipeline were not tested.

## Drupal iframe

Expected production URL after approval, merge and successful Pages deployment:

https://newfos-education-team.github.io/newfos-interactive-apps/video-library/

```html
<iframe
  src="https://newfos-education-team.github.io/newfos-interactive-apps/video-library/"
  title="NewFoS Video Library"
  width="100%"
  height="1000"
  style="display:block;width:100%;max-width:100%;border:0;"
  loading="lazy"
  allow="clipboard-write">
</iframe>
```

Use a Drupal text format that allows iframes and the listed attributes. Keep normal iframe scrolling enabled; the catalog and detail pages are taller than the iframe. Adjust the height to suit the Drupal page. Do not add a restrictive sandbox that blocks scripts, same-origin storage/Web Crypto, new tabs or mailto navigation. The app does not contain an automatic iframe-resize protocol.

The current production URL continues serving the previous version until this PR is approved and merged. A draft PR does not create a branch preview site. After deployment, verify the actual Drupal iframe and an authorized Box playback session before announcing the update.
