# Happy Birthday Baba 🎂

A birthday website for Baba (G.M.A Halim), for 25 December.

```
index.html            the page
css/style.css         all styles
js/main.js            all behaviour + the EDIT HERE block
assets/images/        photo-01.jpg … photo-15.jpg
assets/video/         video1.mp4, video2.mp4, video3.mp4 (+ poster1–3.jpg)
assets/audio/         background.mp3
```

## Open it on your computer
1. Unzip the folder. Keep all the files and folders together.
2. Double-click `index.html` (Chrome works best).
3. Tap **"Tap to open your gift 🎁"** and the music starts.

The animations and fonts load from the internet. Without internet the page still works, with simpler animations.

## Edit the letters, captions and messages
Open `js/main.js` in any text editor (Notepad, VS Code). Everything you can change is at the top, inside `CONFIG`:

- **Mom's or Himel's letter:** find `id: 'mom'` (or `id: 'himel'`) and paste the letter between the quotes of `text: ''`. Put a blank line between paragraphs:
  ```js
  text: `Dear Baba,

  First paragraph...

  Second paragraph...`,
  ```
  Use backticks (`` ` ``) like above when the letter has several lines or contains a `'`.
  Also fill `dear:` (greeting) and `sign:` (e.g. `'— Mom'`).
- **Baba's written message** under Video 3: the `text: ''` inside `id: 'baba'`.
- **Photo captions:** the `photos:` list.
- **Final thank-you message and signature:** `thanks:` and `signoff:`.
- **Where the song starts:** `music: { startAt: 37 }` (in seconds). `volume` goes from 0 to 1.

Save the file and refresh the page.

## Replace or add photos
1. Put the new photo in `assets/images/` (JPG, ideally under about 300 KB and 1600 px wide).
2. Add a line to the `photos:` list in `js/main.js`, e.g. `{ file: 'photo-16.jpg', caption: 'Eid 2025' },`
3. To replace a photo, give the new file the same name as the old one.

## Put it online for free (Netlify drag-and-drop)
1. Go to https://app.netlify.com/drop
2. Drag the whole unzipped folder (the one with `index.html` in it) onto the page.
3. Netlify gives you a link like `https://something.netlify.app`. Send that link to Baba.
4. To update it later, make your changes and drag the folder in again from your Netlify dashboard (Deploys → drag and drop).

Vercel or GitHub Pages also work, because every path in the project is relative.

## Good to know
- Browsers only allow music after a tap, which is why the site opens with the gift.
- The music fades out whenever a video plays and comes back when it stops. If Baba mutes it with the round button, it stays muted.
- Hisham's message appears only after **both** videos have played to the end. Progress is remembered on that device.
- The cake listens to the microphone when he presses the button. If the mic isn't allowed, the candles go out with the tap instead.
