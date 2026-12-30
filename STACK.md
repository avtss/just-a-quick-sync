# JUST A QUICK SYNC · actual stack

| Tool | Purpose | Upstream |
| --- | --- | --- |
| Three.js r180 | WebGL 2 renderer, instanced architecture, procedural meshes, CanvasTexture and GLSL lighting | [mrdoob/three.js](https://github.com/mrdoob/three.js) |
| @types/three 0.180 | Type definitions | [DefinitelyTyped](https://github.com/DefinitelyTyped/DefinitelyTyped/tree/master/types/three) |
| TypeScript 5.9.3 | Game modules and strict static checking | [microsoft/TypeScript](https://github.com/microsoft/TypeScript) |
| Vite 7.3.8 | Local server and static production bundle, using [esbuild](https://github.com/evanw/esbuild) and [Rollup](https://github.com/rollup/rollup) | [vitejs/vite](https://github.com/vitejs/vite) |
| Playwright Test 1.66.1 | Edge interaction, walkthrough, screenshots and trailer checks | [microsoft/playwright](https://github.com/microsoft/playwright) |
| Node.js 22.22.0 | Local tool runtime | [nodejs/node](https://github.com/nodejs/node) |
| npm 10.9.4 | Dependency installation and scripts | [npm/cli](https://github.com/npm/cli) |
| Web Audio API | Filtered noise, oscillators and directional stereo effects | [W3C specification](https://github.com/WebAudio/web-audio-api) |
| WebGL 2 | Hardware accelerated rendering | [Khronos specification](https://github.com/KhronosGroup/WebGL) |
| HTML, Canvas 2D and CSS | Menus, computer, procedural textures, vignette and grain | [WHATWG HTML](https://github.com/whatwg/html), [CSSWG](https://github.com/w3c/csswg-drafts) |
| Pointer Lock | First-person mouse input | [W3C specification](https://github.com/w3c/pointerlock) |

Microsoft Edge on Windows was the test browser. Edge is proprietary. The open source browser engine has a [Chromium mirror](https://github.com/chromium/chromium). Browser API links point to standards.

Only Three.js ships as a runtime dependency. Its MIT notice is copied to dist/THREE-LICENSE.txt from public/. All character meshes, props, texture drawings, environments and sound design are generated locally from project source. No external asset packs, fonts, recordings or music. System fonts use the browser's installed families. See package-lock.json for exact build dependencies.

## Atmosphere pass

- Three.js Phong materials add surface highlights. A world-space footprint texture generated with Canvas 2D approximates contact occlusion for stationary objects. Custom GLSL projects ceiling fixtures onto glazing using the viewing direction. Transparent gradient geometry approximates shafts. These effects use the existing renderer.
- The skyline, glass imperfections, fabric, brushed grain, labels and character details are procedural. The positional noise loops and one-shot cues use Web Audio stereo panners. No network assets, external sound clips, new licenses or dependencies were added.
- [Playwright](https://github.com/microsoft/playwright) drives compare.mjs using the production bundle through Vite preview. The local comparison page uses HTML, CSS and JavaScript. [Python](https://github.com/python/cpython) zipfile verified the original captures against the checkpoint. Windows PowerShell [project](https://github.com/PowerShell/PowerShell) handled the workspace and packaging.

## Release candidate · capture only

The game uses the same browser runtime and libraries as V2. The [Web Audio API](https://github.com/WebAudio/web-audio-api) OfflineAudioContext renders seeded sound effects at 48 kHz. The live trailer and MP4 share that mix. [Playwright](https://github.com/microsoft/playwright) captures the actual engine and HTML overlays at fixed 1/30-second timestamps. [FFmpeg](https://github.com/FFmpeg/FFmpeg) encodes H.264 video via libx264 and stereo AAC, and checks decoding and levels. The local binary came from [imageio-ffmpeg](https://github.com/imageio/imageio-ffmpeg) via [pip](https://github.com/pypa/pip) in .cache/video. The web ZIP contains none of the capture tooling. No music, recordings or third-party visual assets were added.
