# Kyenret's Personalised Bridesmaid Proposal Website

This is a simple static website with 16 individual invitation links. There is no dashboard.

## Wedding date

The countdown is set to 3 April 2027 and appears on the invitation page immediately.

## Personal invitation links

After publishing on GitHub Pages, add one of these query strings to the site URL:

- Peret: `?to=peret`
- Posco: `?to=posco`
- Zummy: `?to=zummy`
- Steph: `?to=steph`
- Mwan: `?to=mwan`
- Mimi: `?to=mimi`
- Vivian: `?to=vivian`
- Nenrit: `?to=nenrit`
- Tong: `?to=tong`
- Nanlop: `?to=nanlop`
- Favor: `?to=favor`
- Chinplang: `?to=chinplang`
- Leyit: `?to=leyit`
- Retyit: `?to=retyit`
- Nenman: `?to=nenman`
- Celine: `?to=celine`

Example: `https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/?to=peret`

## Add photos

Put each image directly inside `assets/photos/` and use these exact filenames: `peret.jpg`, `posco.jpg`, `zummy.jpg`, `steph.jpg`, `mwan.jpg`, `mimi.jpg`, `vivian.jpg`, `nenrit.jpg`, `tong.jpg`, `nanlop.jpg`, `favor.jpg`, `chinplang.jpg`, `leyit.jpg`, `retyit.jpg`, `nenman.jpg`, `celine.jpg`.

If a photo is PNG or WebP, edit that person's `photo` value in `bridesmaids.js` to match the actual filename and extension. Filenames are case-sensitive on GitHub Pages.

## YES button

Clicking YES shows the confetti success screen and the WhatsApp group invitation link. The visitor must click the WhatsApp button to open the group.

## Music

The supplied YouTube Music URL is not a direct audio file and cannot be used as an HTML audio source. The music control requires a permitted MP3 or other browser-supported audio file in `assets/music/`, with its path set as `musicFile` in `bridesmaids.js`. Browsers require visitors to press Play.

## GitHub Pages upload

Upload the contents of this folder to the repository root. `index.html`, `styles.css`, `app.js`, and `bridesmaids.js` must be directly visible at the top level of the repository. The `assets` folder must also be at the top level. Do not upload the ZIP file itself.
