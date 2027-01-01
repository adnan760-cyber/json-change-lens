# JSON Change Lens

Find added, removed and changed JSON paths. Hide values before sharing a report. Runs in a browser without an account, backend or build step.

## Try it in a minute

Download and extract the repository, then open **index.html** alongside core.js and ui.js. Edit the sample or choose Open file. The result updates as you type. Copy the result or download a .json file.

The demo has one addition, one deletion and one edit. Turn on **Hide values** to export only the operations and JSON Pointer paths. Check paths for sensitive key names before sharing.

Object key order is ignored. Arrays are compared by index. The empty path denotes the root. A whole subtree addition counts once. This report is descriptive, not an executable patch. Browser JSON parsing keeps the last duplicate key and can round large integers. Quote IDs that need exact precision.

## Privacy and limits

All processing happens in the current tab. There are no external scripts, uploads or analytics. File imports accept UTF-8 up to 3 MB each. Clipboard contents and downloaded files remain under your device's control. Refreshing resets the sample.

## Development

Run `node --test core.test.js` with Node.js 22 or later. Pure transformations live in core.js. The DOM and file operations live in ui.js. To contribute, open an issue with synthetic input, expected output and browser version, or include a regression test in a pull request.

Initial implementation created with AI assistance. MIT license.
