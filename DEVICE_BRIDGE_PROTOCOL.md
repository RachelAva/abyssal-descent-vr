# Abyssal Descent — wearable device bridge protocol

The optional `Wearable link` button uses Web Serial at 115200 baud. A compatible device receives one newline-delimited JSON object per message. This is an open prototype bridge for an Arduino-, ESP32- or microcontroller-based demonstrator; device firmware must validate every value and enforce independent safety limits.

## Telemetry packet

Sent at most four times per second while connected:

```json
{"type":"telemetry","depthM":240,"simulatedPressureBar":25,"depthEnvelope":0.23,"habitat":"twilight","orientation":92,"reducedIntensity":false,"pressureIsPhysical":false,"actuatorCommand":false}
```

## Event packet

Sent for sonar, module installation and habitat transitions:

```json
{"type":"event","event":"sonar","intensity":0.72,"depthM":240,"simulatedPressureBar":25,"habitat":"twilight","actuatorCommand":false}
```

## Safety boundary

- `simulatedPressureBar` is informational environmental telemetry, not an actuator instruction.
- `depthEnvelope` is a normalized semantic cue (`0–1`), not a pressure unit. A physical controller may map it to a tested, bounded mechanical cue only after local calibration.
- `actuatorCommand: false` explicitly states that browser packets describe meaning rather than raw pneumatic, motor or electrical output.
- Firmware must translate `intensity` and `depthEnvelope` through device-local zone caps, ramp-rate limits, mechanical relief and a maximum-on timer.
- Reduced-intensity mode lowers event intensity before transmission.
- The physical device must provide its own emergency stop, output caps, timeout and disconnect-safe state.
- The thesis may describe the proposed system as applying **real, bounded mechanical forces to simulate selected underwater sensations**, but not as reproducing hydrostatic pressure, buoyancy or continuous fluid dynamics.

Web Serial normally requires a compatible desktop browser and a secure context (`https://` or `localhost`). The local `file://` version continues to run the desktop game but may not expose the device API.
