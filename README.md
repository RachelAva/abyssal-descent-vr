# Abyssal Descent: Field Stack

An original playable vertical slice for a proposed VR deep-sea ecology exploration game in ocean-museum, science-centre and public-science education settings. The desktop browser version demonstrates the complete mission flow before a headset build: install submersible modules, descend, scan, observe life, make an ecological decision and return with a field report. It takes inspiration from the *interaction principle* of card-stacking survival games—combining small systems to create consequences—without using assets, characters, rules, or content from any existing game.

## Open

Open `index.html` directly for the complete desktop mission; no remote dependency is required and the original canyon artwork is bundled under `assets/`. For WebXR or Web Serial, serve the folder through `localhost` during development or HTTPS for deployment, then open it in a compatible browser.

## Play

- `W` or `Down Arrow`: descend
- `S` or `Up Arrow`: ascend
- Drag or select a field card and then select its matching system to stack it
- Module placement now provides matching-bay guidance, a short snap-to-bay transition, success tone/optional pulse, a visible `SYSTEM ONLINE` state, and a shake response for the wrong bay. Clicking remains available as a keyboard- and presentation-friendly alternative to dragging.
- Stack the **Pulse Sonar Module** on the **Sonar Bay**
- After installing sonar, press `Space` in the **0–200m sunlight zone** to open the first species dossier
- Complete **one scan in each of the four water layers**; repeated scans reopen the current dossier without adding another record
- Stack the **Buoyancy Stabiliser** on the **Submersible** to reduce deep-water directional drift
- After recording the sunlight and twilight layers, descend to **560m**. The **Ecology Illumination Module** appears and can be stacked on the **Ecology Bay** to make living edges more legible before the final decision
- Each scan leaves an **echo-memory fragment**: reef boundary, current corridor, then living movement. Together they trace a route to the beacon.
- Entering each depth habitat records one **representative life encounter** in the field log. The four entries correspond to the animals and cues that are visibly drawn in that layer, so the player can connect a depth transition, a visual encounter and a named ecological record.
- At depth, fast movement can unsettle orientation. Hold **Shift** or **Calibrate** to slow the descent and reorient; reduced-intensity mode softens this effect.
- The return route visualises the decision: recording keeps habitat signals present, while recovering the beacon leaves an empty anchor point in the echo map.
- `Reduce intensity`: lowers visual and audio intensity without interrupting play
- `End session`: exits safely and records the session
- `Explorer / Family` mode enlarges guidance, simplifies pressure/orientation terminology and shows one primary adaptation explanation. `Research / Science` mode retains the full instrument language, scientific-method explanation and ecological context. The mission rules do not change between modes.
- Each habitat unlocks one representative **species dossier**. A first sonar scan in that habitat marks the dossier as sonar-confirmed. Each bilingual card separates observed depth, scale, diet/role, conservation wording, adaptation, evidence method and a direct curatorial source.
- The return summary can be saved locally as a 1600×1000 PNG field report with an anonymous mission ID, depth, scans, habitat records, decision, mode and four-zone species route. No personal data is requested or stored.
- `VR desktop preview`: opens a first-person headset-mirror demonstration for presentations without a connected headset. Pointer movement shifts the view, the depth slider moves through all four habitats, and the sonar control produces a visible/audio echo. It is intentionally labelled as a monocular desktop preview, not stereoscopic VR.
- `Enter VR`: on a compatible headset browser served through HTTPS or localhost, requests an `immersive-vr` session and renders a stereoscopic, head-tracked procedural water field. Controller select maps to sonar, thumbstick input maps to descent/ascent, and supported controller actuators receive brief optional pulses. The production headset plan remains in [`VR_BUILD_BRIEF.md`](VR_BUILD_BRIEF.md).
- `Wearable link`: opens an optional Web Serial bridge and sends newline-delimited JSON containing depth, **simulated** pressure, habitat, orientation and discrete events. The protocol is documented in [`DEVICE_BRIDGE_PROTOCOL.md`](DEVICE_BRIDGE_PROTOCOL.md).
- `Wearable system`: opens a bilingual design specification inside the website. It includes a selectable six-zone body map, an interactive depth/current/resistance simulator, the web-to-garment signal architecture, device-local safety rules, a deployment evidence matrix and six additional product-design concepts. The page explicitly distinguishes the implemented digital control layer from the specified but unbuilt garment.

To reach the ending, wire the sonar, descend to the exploration zone, make three sonar scans, reach the beacon in the deep zone, choose an action, and return to the surface.

## Application context

The primary service context is an **aquarium main-exhibit journey**: the visitor walks from a bright entrance zone into progressively darker physical spaces while a VR headset or desktop station carries the same descent forward. A science-centre installation and a 15–20 minute public-science lesson use the same core game in different delivery formats. The game does not claim to replace marine science education; it gives museum visitors and learners an active way to encounter deep-sea ecology, environmental limits and the consequences of extraction.

The content model takes large public aquariums as a curatorial reference rather than copying a particular attraction. It distinguishes a familiar exhibition animal from a natural fixed-depth claim: large surface animals appear as an entry-scale encounter, while the later zones use scientifically appropriate light boundaries and more cautious acoustic or silhouette encounters. The proposed physical/VR/lesson handoff is documented in [`EXHIBIT_DEPLOYMENT.md`](EXHIBIT_DEPLOYMENT.md).

The live interface now names each of the four aquarium stops, tracks route progress, and pairs the species list with two interpretive layers: **adaptation** and **how we know**. This converts animal names into ecological and scientific-method content without claiming measured learning outcomes.

The **Ocean Action** guide adds two supporting public-education links without changing the prototype's primary research target. Plastic fragments appear as a visible observation prompt during the descent, while ocean acidification is explained as an invisible change in seawater chemistry that requires monitoring rather than a dramatic colour effect. The bilingual guide combines individual actions with institutional responsibility and links directly to UNEP and NOAA sources; it does not claim that viewing the material produces lasting behaviour change.

In **Explorer / Family** mode, the visible plastic prompt becomes an optional, untimed **Plastic Patrol** activity. Eight keyboard- and pointer-accessible items appear at different depths; collecting them produces item-specific prevention messages and a maximum of 150 points. Reaching 80 points unlocks a clearly labelled demonstration voucher in the local mission summary. It is not a real entitlement: a souvenir can only be offered if a participating aquarium or science centre formally enables and verifies the programme.

The representative dossier sources are deliberately visible inside the interface: [NOAA Fisheries whale-shark identification](https://www.fisheries.noaa.gov/new-england-mid-atlantic/atlantic-highly-migratory-species/shark-identification-cooperative-shark-0), [WHOI Ocean Twilight Zone lanternfishes](https://twilightzone.whoi.edu/explore-the-otz/creature-features/lanternfishes/), [MBARI vampire squid](https://www.mbari.org/animal/vampire-squid/) and [MBARI deep-sea anglerfish](https://www.mbari.org/animal/deep-sea-anglerfish/). Family- or order-level profiles explicitly state that conservation status varies by species; the prototype does not invent a single category for an entire group.

## Depth habitats and languages

The exhibit uses four playable depth habitats rather than one generic “underwater” scene:

- **Sunlight zone (0–200m):** whale shark, manta ray, green sea turtle and reef-fish visual anchors; brighter shafts, surface surge and a gentler current bed.
- **Upper twilight-zone exhibit segment (200–600m):** lanternfish, hatchetfish, jelly forms and squid; fading natural light, deep-scattering-layer echoes and an explicit explanation of diel vertical migration.
- **Lower twilight-zone / deep-listening exhibit segment (600–1000m):** vampire squid and bioluminescent life, with a brief sperm-whale acoustic contact; sparse bioluminescence and a lower-frequency vessel sound. This remains part of the standard 200–1000m mesopelagic or twilight zone.
- **Midnight-zone exhibit segment (1000–1120m):** anglerfish, a deep-water shark sonar trace and a giant-squid silhouette; no surface sunlight and sonar-led navigation. The standard midnight or bathypelagic zone continues to roughly 4000m; the prototype displays only its uppermost 120m.

This is an interpretive game environment, not a claim that every species occupies one fixed line of depth or occurs together in a tank. The light-boundary logic follows [NOAA’s ocean-zone explanation](https://oceanservice.noaa.gov/facts/light_travel.html); the vampire squid’s deep-water adaptation is informed by [NOAA Ocean Service](https://oceanservice.noaa.gov/facts/vampire-squid-fish.html); and the sperm-whale acoustic contact reflects NOAA Fisheries’ account of routine deep dives. English is the default interface, with Simplified Chinese available from the selector. The copy model is isolated from game logic so curator-approved Japanese, Spanish, Arabic or other language packs can be added without rebuilding the systems.

## Thesis connection

The prototype translates the existing seven-stage sensory design into a playable vertical slice:

1. Calibration and agency
2. Surface entry
3. Descent and sensory transition
4. Exploration through sonar
5. Deep-zone tension and environmental decision
6. Return and reorientation
7. Decompression and critical reflection

## Sensory design translation

- **Visual:** an original cinematic canyon plate, depth-based light loss, particles, reef silhouettes, observed animal schools, bioluminescent life and sonar rings.
- **Auditory:** a depth-filtered drone, current noise and action-linked sonar tones generated locally through the Web Audio API.
- **Tactile cue:** browsers that support the Vibration API and compatible XR controller actuators receive brief, player-initiated pulses for stacking, sonar and habitat transitions; it never runs continuously and is softened by reduced-intensity mode.
- **Body and control:** movement has resistance and orientation effects, but players retain a reduced-intensity mode and an immediate end-session control.
- **Critical environmental reflection:** the final choice and session record treat habitat disturbance as a consequence, rather than a reward-state to optimise.

The WebXR path is an experimental stereoscopic vertical slice, not a full engine-based headset production. The current executable prototype does not apply physical pressure or water resistance. The proposed garment would use bounded pneumatic, tension, resistance and vibrotactile cues to simulate selected underwater sensations, but it has not been fabricated or tested. Every serial packet remains semantic rather than a raw actuator command and explicitly includes `pressureIsPhysical: false` or `actuatorCommand: false`.
