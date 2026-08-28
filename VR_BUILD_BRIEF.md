# Abyssal Descent — VR build brief

The browser version is a playable **vertical slice**: it proves the mission loop, the environmental feedback, the safety controls, and the visual language. It is not presented as a finished headset application.

## VR game target

The full game should be a first-person deep-sea exploration mission, not a passive gallery:

1. The player pilots a compact observation submersible into an abyssal canyon.
2. They use a handheld/vehicle sonar trigger to reveal routes, species, wreckage and habitat boundaries.
3. They physically route three field modules into a console using tracked hands or controller grabs: buoyancy, sonar and habitat illumination.
4. They choose whether to record or retrieve a beacon, then see the ecological consequence during the return journey.

The browser controls map directly to that loop: keyboard descent becomes a vehicle throttle, `Space` becomes a controller trigger, card drag becomes a tracked hand grab, and `Shift` calibration becomes a controller hold or gaze-centre action.

## Recommended production stack

| Layer | Production choice | Purpose |
| --- | --- | --- |
| Runtime | Unity + OpenXR (or Unreal + OpenXR) | Stereoscopic rendering, tracked controllers and headset support |
| Target hardware | Meta Quest 3/3S for standalone test; PCVR for high-fidelity final | Concrete evaluation hardware rather than an abstract “VR device” |
| Interaction | XR Interaction Toolkit / OpenXR hand and controller input | Grab, place, scan and calibration actions |
| Sound | Spatial audio with low-pass depth filtering | Makes sonar, current and organisms locatable in space |
| Haptics | Controller vibration in the executable prototype; proposed modular garment only after fabrication and safety testing | Short event cues plus bounded, gradual pressure/current/resistance mappings |
| Comfort | Snap-turn option, vignette while moving, seated mode, pause/exit controls | Prevents “immersion” from overriding player agency |

## What turns it into a real game

- A 10–15 minute repeatable mission loop with three routes and variable current conditions.
- A living field log: observations unlock route knowledge, not simply points.
- Clear fail-soft states: low orientation slows or redirects the craft instead of punishing the player with a hard reset.
- Persistent decision records: each return changes the reef record, so environmental care has visible consequences.
- A small but complete playable space: surface dock, midwater corridor, canyon habitat, and return route.

## Verification evidence for the thesis (no participant study)

This project does not claim evaluated learning or presence outcomes. Evidence can be assembled without participant research through a requirements-to-feature traceability table, repeatable scenario walkthroughs, functional test records, accessibility and comfort heuristics, bilingual-content checks, scientific-source mapping, device-protocol logs, and a reflective design-iteration record. Reduced-intensity, pause and exit controls remain available in every mode.

## Honest capability boundary

The current website can request an immersive WebXR session and render a small stereoscopic, head-tracked procedural water field. It maps controller select to sonar, thumbstick input to vertical movement and supported controller actuators to brief haptic cues. It also presents a detailed full-body wearable specification and sends semantic state through Web Serial, but it does not claim that the garment has been fabricated or physically validated. The proposed system would apply bounded mechanical forces to simulate selected pressure, current and resistance sensations; it would not reproduce hydrostatic pressure, buoyancy or continuous fluid dynamics. This remains an experimental browser vertical slice; the higher-fidelity production target is still the engine-based OpenXR build above. WebXR and Web Serial require HTTPS or localhost in compatible browsers.

For headset-free assessment and exhibition briefings, the start screen also opens a **VR desktop preview**. This is a deliberately labelled monocular mirror simulation with pointer parallax, a depth scrubber, representative animals and a sonar pulse. It demonstrates the intended first-person composition and depth transitions, but it is not evidence of stereoscopic rendering, six-degree-of-freedom tracking or a connected haptic garment. Those statuses are shown separately in the preview console.
