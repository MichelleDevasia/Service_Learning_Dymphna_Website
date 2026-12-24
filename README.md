# St. Dymphna International Institute of Wellness

The site uses plain HTML, CSS and JavaScript. The fonts, logo, icons and photographs are local. There is no production build step.

## Preview and publish

Run `node preview.cjs` from this folder and open [the local preview](http://127.0.0.1:4174/). Opening index.html directly also works for visual review. Use a web server for form submissions.

Upload the contents of `st-dymphna-site.zip` to the public root of a static HTTPS host. The archive contains index.html, style.css, site.js and the assets directory, including the font and icon licences. If you edit the source, upload those same files and directory together.

## Activate admissions email before launch

1. From the hosted page, send a clearly labelled test enquiry with a return address you control.
2. Open the activation message at **dymphnati2026@gmail.com** and follow [FormSubmit’s confirmation steps](https://formsubmit.co/help). Check spam if necessary.
3. Submit a second test from the same site. Confirm that all five fields reach the inbox and that replies go to the sender.

The page sends enquiries to [FormSubmit’s AJAX endpoint](https://formsubmit.co/ajax-documentation). Check the provider’s [data retention details](https://formsubmit.co/documentation) before launch. Avoid collecting clinical information. A success response indicates that FormSubmit accepted the submission. Actual inbox delivery requires the check above. If the service reports an error, indicates activation is pending or times out, the page keeps the entry and offers a prefilled email link.

## Optional video

The current garden loop uses an eight-second CSS animation, a WebP photograph and a separate SVG dove. The seedling uses animated SVG. To add files, search index.html for **HERO VIDEO SLOT** or **SEEDLING VIDEO SLOT**. Set the empty data-src attribute on the corresponding video to `assets/garden.mp4` or `assets/seedling.mp4` after adding the file. Use an eight-second seamless landscape garden loop without a dove, since the page overlays the illustration. For the seedling use a frame matching the pale mint background. Posters are set from data-poster when the video is loaded. Both slots are muted, inline and looping. The original visuals remain available if playback fails.

## Sources

Institute information comes from the supplied text. The seal is the supplied image clipped to its circular boundary. The four illustrative photographs were made with the built-in image generator. The prompts are in image-prompts.json. The photos do not identify staff or depict verified institute facilities. Team avatars use initials.


### Partner profiles

The moving names use the supplied partner list. The short profiles draw on the organisations’ own material, and the linked headings open their sites in new tabs.

- [CMHM India](https://www.cmhmindia.org/) describes its work with parishes and dioceses.
- [CBCI Health Care](https://www.cbci.in/offices-and-council-detail?id=22) is the official office listing. [CBCI’s account of its leadership programme](https://www.cbci.in/news-detail/CBCI-Office-for-Healthcare-Strengthens-Mental-Health-Ministry-Through-National-Leadership-Formation-Program) describes its training with CMHM India.
- [TREDA Bengaluru](https://www.tredabangalore.org/en/training) lists its counselling courses, internships and fieldwork.
- [TRADA Institute of Social Sciences, Kottayam](https://www.tradakottayam.in/trada-institute-of-social-sciences/) lists its fields of study.
