# Abyssal Descent — full-body wearable system specification

## Research role

The wearable system is a design proposition within the Research through Design project. The website implements the interaction loop, WebXR path, semantic telemetry bridge and safety preferences. The garment architecture, body mapping and feedback grammar are specified but not yet fabricated, measured or evaluated with participants.

## Body-zone architecture

| Zone | Proposed actuator | Experience mapping | Required safety behavior |
| --- | --- | --- | --- |
| Shoulder descent yoke | Low-profile pneumatic cells | Slow depth envelope and release during ascent | No neck contact; passive release on power loss |
| Lateral pressure vest | Segmented rib and waist bladders | Broad pressure plus left/right current bias | Sternum remains free; independent chamber caps |
| Arm current bands | Motor-tensioned textile tendons | Movement-gated drag and directional current | Normally-open clutch; never lock a joint |
| Hand event nodes | Palm and wrist vibrotactile modules | Sonar, module lock and interface confirmation | Opt-in; cooldown; low-intensity pattern set |
| Dorsal current array | Six soft-indentation or vibrotactile nodes | Directional wave and habitat threshold | Short sequence with mandatory rest interval |
| Leg drag bands | Textile paths with low-force brakes | Propulsion effort and upwelling | Seated mode disables lower-leg resistance |

## Feedback grammar

1. **Ambient envelope:** slow, continuous and low-intensity shoulder and lateral-torso change communicates depth.
2. **Directional wave:** a short sequence across the back and limbs communicates current origin and travel.
3. **Movement-gated resistance:** counterforce is available only while deliberate tracked movement occurs.
4. **Event punctuation:** short hand and forearm patterns confirm sonar, valid module installation and habitat transitions.
5. **Haptic silence:** fragile habitats remove reward-like pulses so absence becomes a prompt to slow down and observe.

The complete design combines sustained environmental feedback with brief event feedback. It does not reduce the haptic concept to continuous vibration.

## Signal separation

The experience layer sends semantic state: depth, habitat, current direction, movement effort, named events and reduced-intensity preference. It does not send raw valve duration, motor torque, brake force or electrical amplitude.

The local garment controller must perform:

- fit and per-zone range calibration;
- output magnitude and ramp-rate limits;
- heartbeat timeout and disconnect-safe release;
- mechanical pressure relief and normally-open resistance mechanisms;
- physical emergency stop and quick release;
- per-zone disable and seated configuration.

## Museum deployment concepts

- **Calibration handshake:** one gentle sample per zone is accepted, reduced or disabled by the visitor before descent.
- **Current memory:** a directional wave travels once and fades rather than continuously stimulating the body.
- **Breath-neutral torso:** actuation avoids the throat and sternum and never attempts to control breathing.
- **Ecological quiet mode:** haptic rewards are softened or removed around fragile habitats.
- **Modular access:** full-body, vest-only, seated and controller-only routes preserve the same learning mission.
- **Curator dock:** a sanitation and charging station runs actuator self-tests and clears session calibration.

## Evidence boundary

The proposed equipment could apply real, bounded mechanical forces to simulate selected aspects of underwater pressure and resistance. This is not the same as reproducing hydrostatic pressure, buoyancy or continuous fluid dynamics. Until a physical system is fabricated and validated, thesis claims should use *proposes*, *is designed to* or *could simulate*, rather than *produces* or *replicates*.

Future evidence should include actuator characterization, fit and comfort records, failure-state tests, material sanitation testing, accessibility review, and an ethics-approved participant study before making claims about presence, learning, emotional impact or preference.
