# Abyssal Descent — Developing the Prototype for a VR Headset

The present browser version lets visitors complete the full journey from descent to return. It shows the intended interaction, atmosphere, environmental decision and user controls, but it is not a finished headset application. This document sets out what a later VR version could retain or develop.

## Intended visitor experience

The full game should be a first-person deep-sea exploration mission, not a passive gallery:

1. The player pilots a compact observation submersible into an abyssal canyon.
2. They use a handheld/vehicle sonar trigger to reveal routes, species, wreckage and habitat boundaries.
3. They physically route three field modules into a console using tracked hands or controller grabs: buoyancy, sonar and habitat illumination.
4. They choose whether to record or retrieve a beacon, then see the ecological consequence during the return journey.

The browser controls map directly to that loop: keyboard descent becomes a vehicle throttle, `Space` becomes a controller trigger, card drag becomes a tracked hand grab, and `Shift` calibration becomes a controller hold or gaze-centre action.

## Possible production route (technical reference)

The table below is a planning note for a future build, not a list of technologies already used in the submitted prototype.

| Layer | Production choice | Purpose |
| --- | --- | --- |
| Runtime | Unity + OpenXR (or Unreal + OpenXR) | Stereoscopic rendering, tracked controllers and headset support |
| Target hardware | Meta Quest 3/3S for standalone test; PCVR for high-fidelity final | Concrete evaluation hardware rather than an abstract “VR device” |
| Interaction | XR Interaction Toolkit / OpenXR hand and controller input | Grab, place, scan and calibration actions |
| Sound | Spatial audio with low-pass depth filtering | Makes sonar, current and organisms locatable in space |
| Haptics | Controller vibration in the executable prototype; proposed modular garment only after fabrication and safety testing | Short event cues plus bounded, gradual pressure/current/resistance mappings |
| Comfort | Snap-turn option, vignette while moving, seated mode, pause/exit controls | Prevents “immersion” from overriding player agency |

## What a fuller version could add

- A 10–15 minute repeatable mission loop with three routes and variable current conditions.
- A living field log: observations unlock route knowledge, not simply points.
- Clear fail-soft states: low orientation slows or redirects the craft instead of punishing the player with a hard reset.
- Persistent decision records: each return changes the reef record, so environmental care has visible consequences.
- A small but complete playable space: surface dock, midwater corridor, canyon habitat, and return route.

## What the present project can evidence

The present evidence shows what was designed, implemented and checked. It includes repeatable walkthroughs, functional-test records, bilingual-content checks, scientific-source mapping and a record of design decisions. These materials do not establish learning, presence or comfort outcomes, which would require participant research. Reduced-intensity, pause and exit controls remain available in every mode.

## What has and has not been built

The current website can request an immersive WebXR session and render a small stereoscopic, head-tracked procedural water field. It maps controller select to sonar, thumbstick input to vertical movement and supported controller actuators to brief haptic cues. It also presents a detailed full-body wearable specification and sends semantic state through Web Serial, but it does not claim that the garment has been fabricated or physically validated. The proposed system would apply bounded mechanical forces to simulate selected pressure, current and resistance sensations; it would not reproduce hydrostatic pressure, buoyancy or continuous fluid dynamics. This remains an experimental browser vertical slice; the higher-fidelity production target is still the engine-based OpenXR build above. WebXR and Web Serial require HTTPS or localhost in compatible browsers.

For headset-free assessment and exhibition briefings, the start screen also opens a **VR desktop preview**. This is a deliberately labelled monocular mirror simulation with pointer parallax, a depth scrubber, representative animals and a sonar pulse. It demonstrates the intended first-person composition and depth transitions, but it is not evidence of stereoscopic rendering, six-degree-of-freedom tracking or a connected haptic garment. Those statuses are shown separately in the preview console.
