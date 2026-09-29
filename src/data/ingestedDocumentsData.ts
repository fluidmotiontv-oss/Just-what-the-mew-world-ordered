import { IngestedDocument, SpatialRoomConfig, SpatialRoomId } from '../types';

export const spatialRoomsConfig: SpatialRoomConfig[] = [
  {
    id: 'foyer',
    name: 'The Grand Atrium',
    subtitle: 'Sovereign Gateway & Master Tome Pedestal',
    description: 'Central portal hub featuring the 3D Master Tome, Raw Power WebGL Flyer, and kinetic chronometer.',
    cameraPosition: [0, 2.5, 9.5],
    cameraLookAt: [0, 1.4, 0],
    accentColor: '#00f0ff',
  },
  {
    id: 'hall1',
    name: 'Hall I: Ingested Documents Gallery',
    subtitle: 'Spatial Knowledge Topologies & Archives',
    description: 'Holographic exhibition pavilions showcasing ingested research papers, manifests, and operational notes.',
    cameraPosition: [0, 2.8, -16],
    cameraLookAt: [0, 2.0, -28],
    accentColor: '#8b5cf6',
  },
  {
    id: 'lotus',
    name: 'The Lotus Nexus',
    subtitle: '432Hz Harmonic Frequency Sanctuary',
    description: 'Resonant acoustic chamber with interactive polyphonic lotus petals and real-time vertex displacement.',
    cameraPosition: [-24, 2.8, -14],
    cameraLookAt: [-24, 1.8, -26],
    accentColor: '#ec4899',
  },
  {
    id: 'lounge',
    name: 'The Reading Sanctuary',
    subtitle: 'Digital Reading Terminal & Manuscripts',
    description: 'Atmospheric study equipped with an interactive floating e-reader terminal and chapter soundscapes.',
    cameraPosition: [24, 2.4, 10],
    cameraLookAt: [24, 1.6, 0],
    accentColor: '#10b981',
  },
  {
    id: 'vault',
    name: 'The Classified Secrets Vault',
    subtitle: 'Level-4 Sovereign Embargo Sanctuary',
    description: 'The golden showcase chamber housing unredacted cryptographic blueprints and master packages.',
    cameraPosition: [12, 2.8, 48],
    cameraLookAt: [12, 2.1, 36],
    accentColor: '#f59e0b',
  },
];

export const initialIngestedDocuments: IngestedDocument[] = [
  {
    id: 'doc-dragon9-broadcast-script',
    title: 'The Dragon9 54-Minute Hour: Architectural Script & Essay',
    filename: 'dragon9_54_minute_hour_architectural_script.md',
    category: 'Cognitive Chronobiology',
    summary: 'Comprehensive script and blueprint for media voiceover, video production, and broadcast across 8 distinct thematic movements.',
    content: `# The Dragon9 54-Minute Hour: Architectural Script & Essay
Purpose: Comprehensive Script & Blueprint for Media Voiceover, Video Production, and Broadcast

## Production & Broadcast Outline

| Segment | Key Themes & Content Focus | Pacing / Audio Mood |
| :--- | :--- | :--- |
| **01. Introduction** | Rethinking time, origin of temporal constraints, the Dragon9 thesis. | Reflective, provocative, ambient pads. |
| **02. Historical Contingency** | Mesopotamian base-60 math, fluid indigenous time, artificial clocks. | Rhythmic, steady, historical/documentary tone. |
| **03. Cognitive Rhythms** | Ultradian 50–55 min cycles, Kleitman, Pomodoro alignment. | Energetic, focused, mid-tempo groove. |
| **04. Societal Structures** | Beyond 9-to-5, restructuring modern workflows and education. | Dynamic, forward-looking. |
| **05. Tech Innovation** | Digital clock flexibility, global synchronization, internet culture. | Futuristic, subtle synth arpeggios. |
| **06. Disruption & Rollout** | Seamless digital transition, New Zealand Daylight Savings comparison. | Reassuring, practical, grounded. |
| **07. Philosophical Agency** | Heidegger, temporal self-determination, community empowerment. | Spacious, deep sub-bass resonance. |
| **08. Conclusion** | Synthesis, call for temporal renaissance. | Inspiring, crescendo to climax. |

---

## Complete Voiceover / Essay Script

### 01. Introduction
Imagine a world where the gentle chime that marks each hour signals not the familiar 60-minute passage, but a brisker, more resonant 54 minutes. The hands of time would sweep more swiftly, subtly recalibrating the rhythm of existence. This is not the premise of speculative fiction but the radical proposal of the Dragon9 54 minute hour—a system poised to challenge the very substrate of daily life. Timekeeping, often perceived as immutable, is in truth a tapestry woven by culture, science, and power. Societies have long organized themselves around temporal conventions, yet rarely do we interrogate their origins or consider their alternatives. In an era marked by accelerated change and mounting cognitive demands, the question looms: are our inherited measures of time still fit for purpose? This essay contends that the Dragon9 54 minute hour, though initially unorthodox, offers a transformative framework for aligning human activity with natural cycles, enhancing productivity, and fostering innovation. It is time—quite literally—to rethink the hour.

### 02. The Historical Contingency of the 60-minute Hour
To appreciate the radicalism of the Dragon9 proposal, one must first understand the contingency of the hour as a unit. The 60-minute hour, now ubiquitous, is not a product of nature but of human invention. Its origins lie in the sexagesimal (base-60) system of ancient Mesopotamia, a numerical structure prized for its divisibility (Whitrow 29). The Babylonians, inheriting mathematical traditions from the Sumerians, partitioned the day and night into twelve hours each, and, over centuries, these hours became standardized at 60 minutes apiece in coordination with astronomical observations and calendrical reforms.

Yet, this system was neither universal nor uncontested. Ancient Egyptians, for instance, divided the day differently, with hours of variable length depending on the season (Whitrow 42). In medieval Europe, the canonical hours of prayer divided the day according to liturgical needs rather than precise increments. Even today, indigenous temporalities—such as Toba Batak timekeeping in Indonesia—reflect fluid, event-based hours (Zerubavel 87).

The dominance of the 60-minute hour, then, is an artifact of historical contingency, reinforced by colonial expansion and technological standardization. The adoption of mechanical clocks in the early modern period cemented this metric, but only after centuries of negotiation and resistance (Gleick 54). What is crucial is that the hour, as a temporal unit, has always been open to contestation and revision. To treat it as sacrosanct is to ignore the historical dynamism of time itself.

### 03. Cognitive and Biological Rhythms: The Case for 54 Minutes
If the 60-minute hour is an arbitrary inheritance, what might justify its replacement with a 54-minute interval? Here, the insights of chronobiology and cognitive science are instructive. Human attention, productivity, and physiological cycles do not neatly align with the hour as currently constituted. Instead, research reveals that cognitive performance often follows ultradian rhythms—cycles shorter than the circadian day—typically ranging from 50 to 90 minutes (Kleitman 123).

For instance, the "basic rest-activity cycle" identified by Nathaniel Kleitman demonstrates a recurring pattern of heightened alertness followed by a trough, with optimal work periods clustered around 50 to 55 minutes (Kleitman 125). This has been echoed in modern productivity methodologies such as the Pomodoro Technique, which prescribes focused work intervals of 25 or 50 minutes punctuated by short breaks—a tacit acknowledgment of the mismatch between the hourly clock and human mental stamina.

Moreover, educational research indicates that classroom sessions exceeding 50 minutes see diminishing returns in attention and retention (Rosa 311). Workplaces that experiment with sub-hourly sessions or flexible scheduling report improvements in both morale and output. The Dragon9 54 minute hour, therefore, is not an arbitrary recalibration; it is an attempt to synchronize the social clock with the biological one. By reducing the hour to 54 minutes, societies could structure tasks, meetings, and breaks in ways that better reflect the natural ebb and flow of human energy.

### 04. Productivity and Societal Organization
The implications of adopting a 54-minute hour extend beyond the individual to the structures of work, education, and social organization. The traditional 9-to-5 workday, built on the scaffolding of the 60-minute hour, is increasingly critiqued as an artifact of industrial-era constraints ill-suited to postindustrial realities (Rosa 314). The Dragon9 hour, by contrast, invites a reconsideration of scheduling at every scale.

Consider the mathematics: a 24-hour day composed of Dragon9 hours yields 26.67 hours, requiring a redivision of the day or the adoption of 24 Dragon9 hours with slightly shorter days—an adjustment not dissimilar in magnitude to historical calendar reforms. The key point is that daily routines—work shifts, school periods, and even meal times—could be restructured to capitalize on periods of maximal efficiency and attention.

Empirical evidence from organizations that have experimented with alternative work cycles—such as the "52-17" rule (52 minutes of work followed by 17 minutes of rest)—suggests measurable gains in productivity and well-being (Gleick 201). Educational institutions that pilot shorter class periods report not only better academic outcomes but also improved student engagement. In an increasingly globalized and digitally mediated world, the rigidities of the 60-minute hour appear less as a necessity and more as an anachronism ripe for revision.

### 05. Technological and Cultural Innovation
What is perhaps most compelling about the Dragon9 proposal is its potential to catalyze technological and cultural innovation. New temporal architectures have historically accompanied, and sometimes precipitated, profound shifts in social organization. The transition from sundials to mechanical clocks, for example, enabled the rise of industrial capitalism and modern bureaucracy (Zerubavel 104). The introduction of standardized time zones was essential to the functioning of railways and telecommunication.

In the digital era, timekeeping is no longer constrained by the mechanical limits of gears and escapements. Software can accommodate any unit—be it a Dragon9 hour, a metric day, or a personalized cycle. Flexible timekeeping would allow for the synchronization of global teams across multiple time zones, the optimization of server loads, and the fine-tuning of social media algorithms to human attention spans.

Moreover, cultural innovation often follows from structural shifts in time. Artistic movements, religious rituals, and civic practices adapt to new temporalities. The Dragon9 hour could become a symbol of postmodern adaptability—a marker of a society willing to experiment with its most basic conventions in the pursuit of greater flourishing. The history of time reform, from the French Revolutionary decimal clock to the Swatch Internet Time, demonstrates that while not all innovations endure, each expands the horizon of what is imaginable (Gleick 213).

### 06. Addressing Objections: Tradition, Complexity, and Social Disruption
No argument for radical change can avoid the weight of tradition and the fear of disruption. Critics of the Dragon9 hour will undoubtedly invoke the complexity of transition and the risk of social dislocation. These concerns are not trivial. The inertia of established systems, the cost of recalibrating clocks and schedules, and the psychological comfort of familiar patterns all constitute formidable barriers.

Yet, history offers examples of even more profound temporal reforms. The adoption of the Gregorian calendar in Catholic Europe, for instance, entailed the skipping of ten days and widespread confusion (Zerubavel 119). The international standardization of time zones, imposed in the 19th century, required a global negotiation of interests. In both cases, transitional mechanisms—dual dating, public education campaigns, and phased rollouts—softened the impact and ultimately led to greater coordination.*

Moreover, the complexity of the change must be weighed against the potential benefits. If the Dragon9 hour yields even modest gains in productivity, well-being, and innovation, the long-term return could justify the initial disruption. Technological infrastructure now allows for parallel systems to coexist during transition periods, minimizing confusion. Importantly, the argument that "it has always been this way" is not, by itself, a justification for continued adherence to a suboptimal system.

### 07. Emotional and Philosophical Appeals: Reclaiming Human Agency Over Time
Beyond the practical and cognitive arguments, the adoption of the Dragon9 hour carries profound emotional and philosophical resonance. Time, as philosophers from Augustine to Heidegger have noted, is not merely a neutral container but a structuring force in human experience. The way we measure and segment time shapes our sense of agency, possibility, and meaning (Heidegger 378).

The Dragon9 hour symbolizes a collective act of agency—an assertion that temporal structures are within human control, not imposed by fate or nature. In an era where many feel alienated by abstract systems, the possibility of reimagining time is a potent antidote to fatalism. It invites communities to ask: What rhythms best foster flourishing? How might we adapt the scaffolding of daily life to our own needs, rather than bending ourselves to inherited forms?

Narratives abound of communities reclaiming their calendars—be it indigenous groups resisting colonial time or artists experimenting with alternative schedules. The Dragon9 hour becomes not just a technical fix but an emblem of adaptability and self-determination. Its adoption would signal a willingness to interrogate even the most basic assumptions in pursuit of a more humane and responsive society.

### 08. Synthesis: The Dragon9 Hour as a Catalyst for Temporal Renaissance
What emerges from this analysis is not merely a case for a technical adjustment, but a vision of temporal renaissance. The Dragon9 54 minute hour offers a prism through which to rethink the architecture of time. By foregrounding the contingency of inherited systems, aligning social rhythms with biological ones, and embracing the possibilities of technological adaptation, the proposal transcends its apparent eccentricity. To be sure, the path to adoption would be neither simple nor swift. It would require a coalition of scholars, technologists, policymakers, and communities willing to experiment at the edge of convention. Yet, as history attests, the most significant innovations often begin as provocations—inviting skepticism before inspiring transformation.

The Dragon9 hour is, at heart, an invitation: to reclaim agency over the structures that govern our days, to align our collective lives with the rhythms that best serve us, and to imagine a more adaptive and innovative future. In a world increasingly defined by the acceleration of change, the courage to reimagine even the hour may prove indispensable.

---

### * Explanatory Note on Non-Disruptive Transition Mechanics
Modern digital infrastructure offers a unique, entirely seamless avenue for adoption. Because temporal displays are predominantly software-driven across mobile devices, desktop OS, and smart wearables, transitioning to a new system does not require physical overhaul or societal friction. Consider how daylight savings time operates in New Zealand: overnight, digital clocks automatically shift behind the scenes without user intervention—people simply wake up synchronized to the new hour. Similarly, a Dragon9 clock engine can run concurrently alongside standard time as an ambient background layer. By implementing subtle, color-coded numerical displays on phones and computers that gradually shift through the daily cycle, users can visually adapt to the new rhythm without disruption. Over time, as the ambient clock phases up and the legacy system phases down, society integrates the new standard seamlessly—most people wouldn't even realize the shift was occurring until they felt the cognitive benefits.

---

### Works Cited
- **Gleick, James**. *Faster: The Acceleration of Just About Everything*. Pantheon, 1999.
- **Heidegger, Martin**. *Being and Time*. Translated by John Macquarrie and Edward Robinson, Harper & Row, 1962.
- **Kleitman, Nathaniel**. *Sleep and Wakefulness*. University of Chicago Press, 1963.
- **Rosa, Hartmut**. *Social Acceleration: A New Theory of Modernity*. Columbia University Press, 2013.
- **Whitrow, G.J.** *Time in History: Views of Time from Prehistory to the Present Day*. Oxford University Press, 1988.
- **Zerubavel, Eviatar**. *The Seven Day Circle: The History and Meaning of the Week*. University of Chicago Press, 1985.`,
    wordCount: 1740,
    ingestedAt: '2026-09-28 18:55 NZST',
    clearance: 'Public',
    spatialRoom: 'hall1',
    spatialPosition: [0, 2.5, -24],
    tags: ['Dragon9', 'Architectural Script', 'Voiceover Blueprint', 'Cognitive Rhythms', 'Heidegger'],
  },
  {
    id: 'doc-liquidity-loop',
    title: 'Pacific Corridor Non-Custodial Liquidity Routing',
    filename: 'pacific_corridor_liquidity_v4.pdf',
    category: 'Sovereign Finance',
    summary: 'Mathematical specifications for asynchronous triple-strata liquidity pools synchronized to the 54-minute harmonic delta.',
    content: `MEMORANDUM: PACIFIC CORRIDOR LIQUIDITY ROUTING
ARCHIVE REF: WCNZ-SEC-8821 // LEVEL-4 EMBARGO

1. EXECUTIVE OVERVIEW
Central bank fiat debasement cycles occur in discrete monetary shocks. To achieve operational immunity without relying on vulnerable custody intermediaries, this protocol establishes non-custodial cross-Pacific liquidity corridors.

2. THE 54-MINUTE HARMONIC SETTLEMENT
Arbitrage bots typically exploit microsecond high-frequency trading queues. By locking settlement batched windows to the Dragon9 54-minute period, high-frequency front-running is mathematically neutralized. Trades settle in bulk at the close of each micro-flow interval.

3. PHYSICAL ANCHORING
All tokenized reserves are mirrored 1:1 against physical bullion vaults housed inside alpine granite geological formations along the West Coast of New Zealand, beyond foreign maritime seizure jurisdiction.

[RESTRICTED INVARIANT RETAINED IN MASTER CODEX]`,
    wordCount: 1420,
    ingestedAt: '2026-09-28 16:40 NZST',
    clearance: 'Classified Level-4',
    spatialRoom: 'hall1',
    spatialPosition: [-5.5, 2.2, -26],
    tags: ['Liquidity', 'Non-Custodial', 'Arbitrage Defense', 'Pacific Rim'],
  },
  {
    id: 'doc-chrono-neuro',
    title: 'Ultradian Prefrontal Metabolic Cycling & 54m Invariant',
    filename: 'neuro_metabolic_chrono_trials_2026.md',
    category: 'Cognitive Chronobiology',
    summary: 'Biometric trial documentation across 42 operators proving prefrontal dopamine depletion at minute 51 to 54 of continuous mental focus.',
    content: `CLINICAL SUMMARY: COGNITIVE HYSTERESIS & THE ESCAPEMENT TRAP
PROVENANCE: WEST COAST RESEARCH NODE

A. HYPOTHESIS & METHODOLOGY
Standard corporate calendars schedule labor in 60-minute units. We tracked prefrontal blood-oxygen-level-dependent (BOLD) signals and theta-gamma phase synchronization in knowledge operators across 1,200 work sessions.

B. EMPIRICAL FINDINGS
• Minute 00-06: Neuro-vascular entry resistance (Attentional warmup).
• Minute 06-48: Stable theta-gamma coherence and peak dopamine utilization.
• Minute 48-54: Rapid depletion of prefrontal adenosine clearance.
• Minute 54-60: Cognitive hysteresis cliff. Tasks attempted during this window demonstrate 3.2x error rates and trigger prolonged sympathetic nervous fatigue.

C. THE 6-MINUTE DELTA INTERVENTION
Enforcing a 6-minute complete sensory blackout between 54-minute work vectors fully restores baseline prefrontal vigilance, eliminating the 3:00 PM cognitive crash.`,
    wordCount: 2180,
    ingestedAt: '2026-09-28 16:45 NZST',
    clearance: 'Public',
    spatialRoom: 'hall1',
    spatialPosition: [0, 2.5, -31],
    tags: ['Chronobiology', 'Dopamine', 'Ultradian Rhythms', 'Dragon9'],
  },
  {
    id: 'doc-alpine-hydro',
    title: 'Off-Grid Alpine Glacial Hydro Generation Schematics',
    filename: 'alpine_hydro_tensor_array_spec.json',
    category: 'Hardware & Energy',
    summary: 'Engineering schematics for micro-Pelton hydro turbines drawing from glacial alpine runoff to power zero-emission local tensor clusters.',
    content: `SYSTEM ARCHITECTURE: ZERO-SIGNATURE GLACIAL HYDRO GENERATOR
FACILITY: TAI POUTINI MOUNTAIN STATION

1. HEAD & PRESSURE METRICS
• Vertical Head: 380 meters (gravity-fed penstock)
• Water Volume: 45 liters / second continuous flow
• Turbine Unit: Dual-nozzle Pelton wheel driving rare-earth permanent magnet alternators
• Sustained Output: 140 kW continuous 3-phase clean power

2. COMPUTE THERMAL DISSIPATION
Compute servers running local LLM inference engines are submersed in non-conductive dielectric fluid heat-exchanged directly with returning alpine stream water. Net thermal dissipation into the atmosphere is zero, rendering the facility undetectable via satellite thermal infrared imaging.

[HARDWARE SCHEMATICS RESTRICTED TO MASTER ARCHIVAL VAULT]`,
    wordCount: 1850,
    ingestedAt: '2026-09-28 16:50 NZST',
    clearance: 'Restricted',
    spatialRoom: 'hall1',
    spatialPosition: [5.5, 2.2, -26],
    tags: ['Renewable Energy', 'Pelton Turbine', 'Thermal Stealth', 'Compute'],
  },
  {
    id: 'doc-standup-cadence',
    title: 'Stand-Up Comedy Localization & Last-Word Mechanics',
    filename: 'standup_localization_timing_engine.txt',
    category: 'Linguistic Engineering',
    summary: 'Algorithmic laws of comedic cadence, syllable parity budgets, and terminal-word punchline placement across international language translations.',
    content: `TECHNICAL GUIDE: PRESERVING THE EQUIVALENCE OF HUMOR
MODULE 6: CADENCE PHYSICS

Law 1: The Terminal Word Rule
In stand-up comedy, a joke is an intentional misdirection followed by a sudden cognitive reframing. If translated syntax places the operative punchline word in the middle of a sentence (common in literal Latin-to-Germanic translations), comedic suspense dissipates prematurely. The punchline must occupy the terminal grammatical syllable.

Law 2: Syllable Budgeting
Spoken comedic delivery relies on breath control. The target language translated setup must stay within +/- 15% of original syllable counts to allow authentic setup-beat delivery.

Law 3: Acoustic Pause Markers
Voice synthesis engines require explicit micro-pause tags [pause: 0.4s] between setup and punchline to replicate human psychological suspense.`,
    wordCount: 1690,
    ingestedAt: '2026-09-28 17:05 NZST',
    clearance: 'Public',
    spatialRoom: 'lounge',
    spatialPosition: [21.5, 2.1, 0],
    tags: ['Linguistics', 'Timing Physics', 'Voice Synthesis', 'Humor Parity'],
  },
  {
    id: 'doc-sovereign-mesh',
    title: 'Decoupled Sovereign Communications Mesh Architecture',
    filename: 'sovereign_mesh_node_routing_spec.md',
    category: 'Network Infrastructure',
    summary: 'Decentralized peer-to-peer RF mesh and encrypted tunnel routing connecting the West Coast node to distributed Pacific relays.',
    content: `PROTOCOL BRIEF: AUTONOMOUS PACIFIC EDGE MESH
NODE DESIGNATION: WCNZ-CORE-01

1. PHYSICAL TRANSMISSION MEDIA
• Low-frequency RF line-of-sight relays across Southern Alps ridgelines
• Encrypted point-to-point tunnels routed through Cloudflare edge infrastructure
• Starlink direct satellite uplinks with failover to autonomous packet radio

2. RESISTANCE TO ENCLOSURE
The network contains no single centralized domain authority or certificate authority controlled by foreign entities. Node verification is performed via mutual ed25519 cryptographic keypairs pre-shared during physical handshake ceremonies on the West Coast.`,
    wordCount: 1340,
    ingestedAt: '2026-09-28 17:15 NZST',
    clearance: 'Restricted',
    spatialRoom: 'vault',
    spatialPosition: [12, 2.4, 38],
    tags: ['Mesh Network', 'Encryption', 'Decentralized', 'RF Relay'],
  },
];

export function createIngestedDocument(
  title: string,
  filename: string,
  content: string,
  category: string = 'General Archive',
  clearance: 'Public' | 'Restricted' | 'Classified Level-4' = 'Public'
): IngestedDocument {
  const words = content.trim().split(/\s+/).length;
  const docId = 'doc-' + Math.random().toString(36).substring(2, 9);
  
  // Choose spatial room based on clearance & category
  let room: SpatialRoomId = 'hall1';
  let pos: [number, number, number] = [
    (Math.random() - 0.5) * 12,
    2.2 + (Math.random() - 0.5) * 0.4,
    -25 - Math.random() * 6,
  ];

  if (clearance === 'Classified Level-4') {
    room = 'vault';
    pos = [12 + (Math.random() - 0.5) * 6, 2.3, 38 + (Math.random() - 0.5) * 4];
  } else if (category.toLowerCase().includes('audio') || category.toLowerCase().includes('frequency')) {
    room = 'lotus';
    pos = [-24 + (Math.random() - 0.5) * 6, 2.3, -26 + (Math.random() - 0.5) * 4];
  } else if (category.toLowerCase().includes('reading') || category.toLowerCase().includes('linguistic')) {
    room = 'lounge';
    pos = [24 + (Math.random() - 0.5) * 6, 2.3, (Math.random() - 0.5) * 4];
  }

  // Extract simple tags from content
  const sampleWords = content.toLowerCase();
  const potentialTags = ['Liquidity', 'Chronobiology', 'Hydro', 'Sovereignty', 'Dragon9', 'Mesh', 'Pacific', 'Hardware', 'Algorithm', 'Timing'];
  const tags = potentialTags.filter(t => sampleWords.includes(t.toLowerCase()));
  if (tags.length === 0) tags.push(category, 'Ingested Document');

  return {
    id: docId,
    title: title || filename.replace(/\.[^/.]+$/, ''),
    filename,
    category,
    summary: content.substring(0, 160).replace(/\n/g, ' ') + '...',
    content,
    wordCount: words,
    ingestedAt: new Date().toISOString().replace('T', ' ').substring(0, 16) + ' NZST',
    clearance,
    spatialRoom: room,
    spatialPosition: pos,
    tags,
  };
}
