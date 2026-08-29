# Abyssal Descent: Interactive Deep-Sea Exploration Prototype

**Abyssal Descent** is a browser-based deep-sea exploration experience designed for aquariums, science centres and public learning. Visitors travel through four ocean-depth zones, use sonar to record marine life, and make a final choice about whether to leave or recover a monitoring beacon. The project explores how a digital experience can make ocean science and environmental responsibility something visitors actively take part in, rather than information they only read on a screen.

This repository contains the playable prototype and its supporting design notes. The browser version presents the complete mission journey. The VR and wearable ideas show how the experience might develop later; they are not presented as finished or participant-tested systems.

- **Live prototype:** [https://abyssal-descent-vr.netlify.app/](https://abyssal-descent-vr.netlify.app/)
- **Source code and documentation:** this repository

## Try the prototype

For the simplest route, open the live prototype above. The downloaded version can also be run by opening `index.html`; its main artwork is stored locally in `assets/`, so the desktop mission does not rely on a remote service. WebXR and optional device connection features need a compatible browser and a secure `https://` or local development address.

## How the experience works

### Core mission and controls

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
### Optional demonstrations

- `VR desktop preview` offers a first-person view for presentations without requiring a headset. Visitors can look around, move through the four habitats and trigger sonar.
- `Enter VR` opens the experimental headset route on compatible equipment. The planned direction for a fuller version is described in [`VR_BUILD_BRIEF.md`](VR_BUILD_BRIEF.md).
- `Wearable link` demonstrates how the browser could pass selected journey events to a future physical device. Technical details are kept separately in [`DEVICE_BRIDGE_PROTOCOL.md`](DEVICE_BRIDGE_PROTOCOL.md).
- `Wearable system` opens a bilingual concept page showing where future bodily feedback might be placed and how visitors could adjust or disable it. The page clearly separates the working website from the unbuilt garment proposal.

To reach the ending, wire the sonar, descend to the exploration zone, make three sonar scans, reach the beacon in the deep zone, choose an action, and return to the surface.

The card-stacking interaction was inspired by the general idea of combining small systems to produce consequences. No assets, characters, rules or content from an existing game are used.

## Where it could be used

The main setting imagined for the project is an **aquarium visit**. A visitor could move from a bright entrance into darker exhibition spaces while a desktop station or headset continues the same journey underwater. The same core experience could also support a science-centre display or a short public-science lesson. It is not intended to replace marine-science teaching; it offers another way for visitors to encounter deep-sea ecology, environmental limits and the consequences of extraction.

The content model takes large public aquariums as a curatorial reference rather than copying a particular attraction. It distinguishes a familiar exhibition animal from a natural fixed-depth claim: large surface animals appear as an entry-scale encounter, while the later zones use scientifically appropriate light boundaries and more cautious acoustic or silhouette encounters. The proposed physical/VR/lesson handoff is documented in [`EXHIBIT_DEPLOYMENT.md`](EXHIBIT_DEPLOYMENT.md).

The live interface names four aquarium stops, tracks the journey and gives each species two extra layers: **adaptation** and **how we know**. This helps visitors move from recognising an animal to asking how it survives and how researchers study it. Any change in learning would need to be evaluated separately.

The **Ocean Action** guide connects the journey with two real environmental issues. Plastic fragments are visible during the descent, while ocean acidification is introduced as a less visible change in seawater chemistry. The bilingual page combines individual actions with the responsibilities of public organisations and links to UNEP and NOAA for further reading.

In **Explorer / Family** mode, the visible plastic prompt becomes an optional, untimed **Plastic Patrol** activity. Eight items appear at different depths; each one adds a short prevention message and contributes to a maximum of 150 points. Reaching 80 points unlocks a demonstration voucher in the mission summary. A real souvenir scheme would only be possible if a participating aquarium or science centre chose to run and verify it.

Sources remain visible inside the species cards, including [NOAA Fisheries whale-shark identification](https://www.fisheries.noaa.gov/new-england-mid-atlantic/atlantic-highly-migratory-species/shark-identification-cooperative-shark-0), [WHOI Ocean Twilight Zone lanternfishes](https://twilightzone.whoi.edu/explore-the-otz/creature-features/lanternfishes/), [MBARI vampire squid](https://www.mbari.org/animal/vampire-squid/) and [MBARI deep-sea anglerfish](https://www.mbari.org/animal/deep-sea-anglerfish/). Where a card describes a whole family rather than one species, it also explains that conservation status can differ within that group.

## Ocean zones and languages

The exhibit uses four playable depth habitats rather than one generic “underwater” scene:

- **Sunlight zone (0–200m):** whale shark, manta ray, green sea turtle and reef-fish visual anchors; brighter shafts, surface surge and a gentler current bed.
- **Upper twilight-zone exhibit segment (200–600m):** lanternfish, hatchetfish, jelly forms and squid; fading natural light, deep-scattering-layer echoes and an explicit explanation of diel vertical migration.
- **Lower twilight-zone / deep-listening exhibit segment (600–1000m):** vampire squid and bioluminescent life, with a brief sperm-whale acoustic contact; sparse bioluminescence and a lower-frequency vessel sound. This remains part of the standard 200–1000m mesopelagic or twilight zone.
- **Midnight-zone exhibit segment (1000–1120m):** anglerfish, a deep-water shark sonar trace and a giant-squid silhouette; no surface sunlight and sonar-led navigation. The standard midnight or bathypelagic zone continues to roughly 4000m; the prototype displays only its uppermost 120m.

The animals are used as representative encounters rather than suggesting that every species lives at one fixed depth or would appear together in a tank. The light boundaries follow [NOAA’s ocean-zone explanation](https://oceanservice.noaa.gov/facts/light_travel.html); the vampire squid material is informed by [NOAA Ocean Service](https://oceanservice.noaa.gov/facts/vampire-squid-fish.html); and the sperm-whale sound encounter reflects NOAA Fisheries' account of routine deep dives. English is the default interface, and Simplified Chinese can be selected. Other languages could be added later without changing the main journey.

## Connection to the dissertation

The prototype translates the existing seven-stage sensory design into a playable vertical slice:

1. Calibration and agency
2. Surface entry
3. Descent and sensory transition
4. Exploration through sonar
5. Deep-zone tension and environmental decision
6. Return and reorientation
7. Decompression and critical reflection

## How the sensory design is expressed

- **Visual:** an original cinematic canyon plate, depth-based light loss, particles, reef silhouettes, observed animal schools, bioluminescent life and sonar rings.
- **Auditory:** ambient sound, current noise and sonar tones change with depth and action.
- **Tactile cue:** compatible browsers or controllers can provide brief optional pulses for module placement, sonar and habitat transitions. These cues are softened by reduced-intensity mode.
- **Body and control:** movement has resistance and orientation effects, but players retain a reduced-intensity mode and an immediate end-session control.
- **Critical environmental reflection:** the final choice and session record treat habitat disturbance as a consequence, rather than a reward-state to optimise.

### Optional future extensions

The website includes an experimental headset route and a concept for wearable feedback. These are included to show how the experience might develop, not as finished systems. The current prototype does not apply physical pressure or water resistance, and the proposed garment has not been fabricated or tested. Readers who want the implementation detail can refer to [`VR_BUILD_BRIEF.md`](VR_BUILD_BRIEF.md), [`WEARABLE_SYSTEM_SPEC.md`](WEARABLE_SYSTEM_SPEC.md) and [`DEVICE_BRIDGE_PROTOCOL.md`](DEVICE_BRIDGE_PROTOCOL.md).
