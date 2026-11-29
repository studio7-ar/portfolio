THE CRIMSON ESTATE
==================

A redesigned personal portfolio with a dark romantic / Victorian gothic visual theme.

QUICK START
------------
1. Extract this folder.
2. Open index.html in your browser, or use VS Code + Live Server.
3. The shared design stylesheet is css/style.css.

FILES
-----
- HTML pages: index, biodata, timetable, portfolio, video, comments
- ar-experience.html: placeholder landing page for the AR experience
- 3d-model-preview.html: interactive model-viewer page
- css/style.css: one stylesheet for the entire website
- js/script.js: mobile navigation, reveal animations, framed-card tilt
- js/comments.js: browser-only demo feedback form
- js/model-preview.js: viewer reset and fullscreen controls
- assets/video/Shallow.mp4: preserved source video
- assets/models/model.glb: place your GLB model here to activate the preview

NOTES
-----
The 3D preview uses Google's model-viewer library loaded from a CDN. Replace
assets/models/model.glb with your model file (or change the model-viewer src).
The AR page is a placeholder: marker/model files were not present in the source
portfolio ZIP and need to be connected before camera-based AR can work.
The feedback form does not submit to a server. It only displays a local demo message.
