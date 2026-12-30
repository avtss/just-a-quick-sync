# JUST A QUICK SYNC

*The meeting has no scheduled end time.*

[![Play in browser](docs/images/play.svg)](https://rawcdn.githack.com/avtss/just-a-quick-sync/rc1/index.html) &nbsp; [Watch the 25-second trailer](https://rawcdn.githack.com/avtss/just-a-quick-sync/rc1/index.html?trailer=1)

On your first visit, choose **Open the page** on the CDN confirmation screen. The play link points to the pinned RC1 release.

It's Friday, 17:55. You're a systems analyst at Taskwell, one ticket away from the weekend. Then the requirements change, your manager calls, and the office lights go out.

Explore a rain-soaked office floor, restore production, and get to the lift before the Manager catches you. This short first-person corporate horror game has three endings. Play for free in a desktop browser with WebGL 2, a keyboard and a mouse. Headphones recommended.

![The Manager in the emergency-lit corridor](public/preview.jpg)

| Friday at Taskwell | The mandatory sync |
| --- | --- |
| ![Sunset over the office desks](docs/images/office.jpg) | ![Meeting with the Manager](docs/images/meeting.jpg) |
| ![Coffee Guy in the kitchen](docs/images/coffee.jpg) | ![Server room after the blackout](docs/images/servers.jpg) |

## Controls

| Input | Action |
| --- | --- |
| WASD · Mouse or arrow keys | Walk · Look |
| Shift · C | Sprint · Toggle crouch |
| E · F | Interact · Toggle flashlight |
| Hold Tab | Check tasks and floor guide |
| Y · N | Answer or decline a call |
| J | Use a collected mouse jiggler |
| Escape | Pause or leave the computer |

Click **Start Shift** to enable sound and mouse capture. Click the scene to recapture the pointer. Settings include sensitivity, sound, render scale, reduced motion and reduced flashing. Checkpoints last for the current page session.

## Local development

Use Node.js 22.22 or a newer supported LTS version and npm.

```sh
npm ci
npm run dev
```

Open the URL Vite prints. The development server runs at the origin root. Use `npm run build` then `npm run preview` to test the production path at `http://localhost:4173/just-a-quick-sync/`. Run `npm test` with Microsoft Edge installed. Set `BROWSER_CHANNEL=chrome` to use an installed Chrome browser.

## Capture modes

Append `?trailer=1` to play the trailer. Click once to enable audio. Append `?cinematic=1` for the developer camera. Use 0–9 to select scenes, H for HUD, M for Manager, P for pursuit, G for Coffee Guy, B for blackout, N for night, L for emergency lighting and R to reset the shot.

## Technology

TypeScript and Three.js render the office using WebGL 2, GLSL and procedural Canvas textures. Web Audio generates the sound effects. Vite builds the static site. Playwright tests the story, controls and capture modes. See [STACK.md](STACK.md) for details.

GitHub Actions builds and publishes only `dist/` to GitHub Pages on pushes to `main`.

## Credits and rights

The models, textures and sound effects are generated locally. Three.js is distributed under its [MIT license](public/THREE-LICENSE.txt). No open-source license is granted for the original game code or artwork.