# Abyssal Descent — Optional Wearable Connection

## What this document is for

This document explains one possible way for the browser experience to communicate with a future wearable feedback device. In simple terms, the website can send information such as depth, habitat, movement and sonar events to a separate controller. That controller could then translate selected events into carefully limited physical cues.

The wearable garment has not been built or tested as part of the current project. This connection is included to show how the digital experience might be extended later and where safety decisions would need to sit. Readers interested mainly in the visitor experience, educational purpose or museum setting do not need to read the message examples below.

## Technical reference: how the connection works

The optional `Wearable link` button uses Web Serial at 115200 baud. A compatible device receives one newline-delimited JSON object per message. The format could support an Arduino-, ESP32- or similar demonstrator, but any physical device would still need its own validation and safety limits.

## Regular status message

While connected, the browser can send an updated status message up to four times per second:

```json
{"type":"telemetry","depthM":240,"simulatedPressureBar":25,"depthEnvelope":0.23,"habitat":"twilight","orientation":92,"reducedIntensity":false,"pressureIsPhysical":false,"actuatorCommand":false}
```

## One-off event message

This message is used for specific moments such as sonar, module installation and a change of habitat:

```json
{"type":"event","event":"sonar","intensity":0.72,"depthM":240,"simulatedPressureBar":25,"habitat":"twilight","actuatorCommand":false}
```

## Safety limits

- `simulatedPressureBar` describes the fictional environment; it is not an instruction to apply physical pressure.
- `depthEnvelope` is a normalized semantic cue (`0–1`), not a pressure unit. A physical controller may map it to a tested, bounded mechanical cue only after local calibration.
- `actuatorCommand: false` makes clear that the browser describes an event rather than directly controlling air pressure, motors or electrical output.
- Firmware must translate `intensity` and `depthEnvelope` through device-local zone caps, ramp-rate limits, mechanical relief and a maximum-on timer.
- Reduced-intensity mode lowers event intensity before transmission.
- The physical device must provide its own emergency stop, output caps, timeout and disconnect-safe state.
- The thesis may describe the proposed system as applying **real, bounded mechanical forces to simulate selected underwater sensations**, but not as reproducing hydrostatic pressure, buoyancy or continuous fluid dynamics.

For readers implementing the connection, Web Serial normally requires a compatible desktop browser and a secure address (`https://` or `localhost`). The ordinary desktop game still works when `index.html` is opened locally, although the optional device connection may not appear.
