# Malayalam Subtitle Maker · മലയാളം സബ്ടൈറ്റിൽ മേക്കർ

Turn a Malayalam script into a timed subtitle file (SRT or VTT), in your browser.
There is nothing to install, no account, and your video is never uploaded.

സ്ക്രിപ്റ്റ് പേസ്റ്റ് ചെയ്താൽ സമയം ചേർത്ത സബ്ടൈറ്റിൽ ഫയൽ കിട്ടും. ഒന്നും ഇൻസ്റ്റാൾ ചെയ്യേണ്ട.

## Use it

1. Open `index.html` in a browser.
2. Paste the script that is spoken in your video.
3. Add the video, or type its length (for example `0:45`).
4. Press **സബ്ടൈറ്റിൽ ഉണ്ടാക്കുക** (Make subtitles).
5. Optional: press **സമയം ശരിയാക്കുക** (Fix timing) and tap as each line starts.
6. Download the SRT file and import it into your video editor.

The button at the top switches the page between Malayalam and English.

## How it works

- The script is split at sentence ends, then into short lines at word breaks.
- Letters are counted as Malayalam readers see them (`ക്ഷ` is not several letters).
- Each line gets time in proportion to its length, with a short pause after a sentence.

This is an estimate, not speech recognition. Use **Fix timing** when you need
the lines to match the voice exactly.

## Tests

```
node test.js
```

## Contributing

Bug reports and ideas are welcome as GitHub issues, in Malayalam or English.

## License

MIT. See [LICENSE](LICENSE).
