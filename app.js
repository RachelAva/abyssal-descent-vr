const canvas = document.getElementById("world");
const ctx = canvas.getContext("2d");
const xrCanvas = document.getElementById("xrCanvas");
const vrPreviewCanvas = document.getElementById("vrPreviewCanvas");
const previewCtx = vrPreviewCanvas.getContext("2d");

const $ = (selector) => document.querySelector(selector);
const elements = {
  startScreen: $("#startScreen"),
  summaryScreen: $("#summaryScreen"),
  startButton: $("#startButton"),
  restartButton: $("#restartButton"),
  scanButton: $("#scanButton"),
  vrButton: $("#vrButton"),
  wearableSystemButton: $("#wearableSystemButton"),
  wearableSystemOpenButton: $("#wearableSystemOpenButton"),
  oceanEducationButton: $("#oceanEducationButton"),
  oceanEducationOpenButton: $("#oceanEducationOpenButton"),
  oceanEducationSummaryButton: $("#oceanEducationSummaryButton"),
  oceanEducationScreen: $("#oceanEducationScreen"),
  oceanEducationClose: $("#oceanEducationClose"),
  educationSensorButton: $("#educationSensorButton"),
  educationSensorKicker: $("#educationSensorKicker"),
  educationSensorMetric: $("#educationSensorMetric"),
  educationSensorAction: $("#educationSensorAction"),
  acidificationEducationCard: $("#acidificationEducationCard"),
  cleanupGame: $("#cleanupGame"),
  cleanupHud: $(".cleanup-hud"),
  cleanupObjects: $("#cleanupObjects"),
  cleanupHudTitle: $("#cleanupHudTitle"),
  cleanupHint: $("#cleanupHint"),
  cleanupCount: $("#cleanupCount"),
  cleanupCountLabel: $("#cleanupCountLabel"),
  cleanupScore: $("#cleanupScore"),
  cleanupScoreLabel: $("#cleanupScoreLabel"),
  cleanupSteps: $("#cleanupSteps"),
  cleanupStepFind: $("#cleanupStepFind"),
  cleanupStepCollect: $("#cleanupStepCollect"),
  cleanupStepScore: $("#cleanupStepScore"),
  cleanupRewardPrompt: $("#cleanupRewardPrompt"),
  cleanupRewardProgressText: $("#cleanupRewardProgressText"),
  cleanupRewardProgress: $("#cleanupRewardProgress"),
  cleanupProgressFill: $("#cleanupProgressFill"),
  cleanupVenueNote: $("#cleanupVenueNote"),
  cleanupSummary: $("#cleanupSummary"),
  summaryCleanupTitle: $("#summaryCleanupTitle"),
  summaryCleanupScore: $("#summaryCleanupScore"),
  summaryCleanupMessage: $("#summaryCleanupMessage"),
  cleanupRewardCard: $("#cleanupRewardCard"),
  cleanupRewardStatus: $("#cleanupRewardStatus"),
  cleanupRewardCode: $("#cleanupRewardCode"),
  cleanupRewardNote: $("#cleanupRewardNote"),
  wearableSystemScreen: $("#wearableSystemScreen"),
  wearableSystemClose: $("#wearableSystemClose"),
  wearableTabs: $("#wearableTabs"),
  wearableZoneButtons: $("#wearableZoneButtons"),
  wearableZoneNumber: $("#wearableZoneNumber"),
  wearableZoneType: $("#wearableZoneType"),
  wearableZoneTitle: $("#wearableZoneTitle"),
  wearableZoneSummary: $("#wearableZoneSummary"),
  wearableZoneActuator: $("#wearableZoneActuator"),
  wearableZoneMapping: $("#wearableZoneMapping"),
  wearableZoneSafety: $("#wearableZoneSafety"),
  wearableFrontLabel: $("#wearableFrontLabel"),
  wearableBackLabel: $("#wearableBackLabel"),
  wearableDepthSlider: $("#wearableDepthSlider"),
  wearableDepthOutput: $("#wearableDepthOutput"),
  wearableResistanceSlider: $("#wearableResistanceSlider"),
  wearableResistanceOutput: $("#wearableResistanceOutput"),
  wearableDemoButton: $("#wearableDemoButton"),
  wearableLabConnectButton: $("#wearableLabConnectButton"),
  wearableLiveOutput: $("#wearableLiveOutput"),
  wearableOutputDepth: $("#wearableOutputDepth"),
  wearableOutputDepthText: $("#wearableOutputDepthText"),
  wearableOutputCurrent: $("#wearableOutputCurrent"),
  wearableOutputCurrentText: $("#wearableOutputCurrentText"),
  wearableOutputResistance: $("#wearableOutputResistance"),
  wearableOutputResistanceText: $("#wearableOutputResistanceText"),
  wearableOutputEvent: $("#wearableOutputEvent"),
  wearableOutputEventText: $("#wearableOutputEventText"),
  deviceBridgeButton: $("#deviceBridgeButton"),
  experienceModeButton: $("#experienceModeButton"),
  previewOpenButton: $("#previewOpenButton"),
  vrPreviewScreen: $("#vrPreviewScreen"),
  vrPreviewClose: $("#vrPreviewClose"),
  vrPreviewViewport: $("#vrPreviewViewport"),
  vrPreviewKicker: $("#vrPreviewKicker"),
  vrPreviewTitle: $("#vrPreviewTitle"),
  previewModeLabel: $("#previewModeLabel"),
  previewDepthValue: $("#previewDepthValue"),
  previewZoneName: $("#previewZoneName"),
  previewAnimalName: $("#previewAnimalName"),
  previewHeadsetLabel: $("#previewHeadsetLabel"),
  previewHeadsetStatus: $("#previewHeadsetStatus"),
  previewTrackingLabel: $("#previewTrackingLabel"),
  previewTrackingStatus: $("#previewTrackingStatus"),
  previewControllerLabel: $("#previewControllerLabel"),
  previewControllerStatus: $("#previewControllerStatus"),
  previewHapticLabel: $("#previewHapticLabel"),
  previewHapticStatus: $("#previewHapticStatus"),
  previewDepthLabel: $("#previewDepthLabel"),
  previewDepthSlider: $("#previewDepthSlider"),
  previewSonarButton: $("#previewSonarButton"),
  previewEnterXRButton: $("#previewEnterXRButton"),
  previewDisclaimer: $("#previewDisclaimer"),
  openSpeciesCardButton: $("#openSpeciesCardButton"),
  speciesCardScreen: $("#speciesCardScreen"),
  speciesCardClose: $("#speciesCardClose"),
  speciesCardKicker: $("#speciesCardKicker"),
  speciesCardTitle: $("#speciesCardTitle"),
  speciesScientificName: $("#speciesScientificName"),
  speciesVisual: $("#speciesVisual"),
  speciesScanStamp: $("#speciesScanStamp"),
  speciesDepthLabel: $("#speciesDepthLabel"),
  speciesDepth: $("#speciesDepth"),
  speciesSizeLabel: $("#speciesSizeLabel"),
  speciesSize: $("#speciesSize"),
  speciesDietLabel: $("#speciesDietLabel"),
  speciesDiet: $("#speciesDiet"),
  speciesStatusLabel: $("#speciesStatusLabel"),
  speciesStatus: $("#speciesStatus"),
  speciesAdaptationLabel: $("#speciesAdaptationLabel"),
  speciesAdaptation: $("#speciesAdaptation"),
  speciesEvidenceLabel: $("#speciesEvidenceLabel"),
  speciesEvidence: $("#speciesEvidence"),
  speciesSourceLabel: $("#speciesSourceLabel"),
  speciesSourceName: $("#speciesSourceName"),
  speciesSourceNote: $("#speciesSourceNote"),
  speciesSource: $("#speciesSource"),
  speciesCardNav: $("#speciesCardNav"),
  modePickerLabel: $("#modePickerLabel"),
  explorerModeTitle: $("#explorerModeTitle"),
  explorerModeDescription: $("#explorerModeDescription"),
  researchModeTitle: $("#researchModeTitle"),
  researchModeDescription: $("#researchModeDescription"),
  languageSelect: $("#languageSelect"),
  brandTitle: $("#brandTitle"),
  soundButton: $("#soundButton"),
  intensityButton: $("#intensityButton"),
  exitButton: $("#exitButton"),
  depthValue: $("#depthValue"),
  pressureText: $("#pressureText"),
  pressureMeter: $("#pressureMeter"),
  pressureSafetyNote: $("#pressureSafetyNote"),
  pressureSafetyLabel: $("#pressureSafetyLabel"),
  pressureSafetyText: $("#pressureSafetyText"),
  orientationText: $("#orientationText"),
  orientationMeter: $("#orientationMeter"),
  stabilizeButton: $("#stabilizeButton"),
  zoneName: $("#zoneName"),
  zoneAnimal: $("#zoneAnimal"),
  zoneSpeciesLabel: $("#zoneSpeciesLabel"),
  zoneSpeciesCount: $("#zoneSpeciesCount"),
  zoneSpecies: $("#zoneSpecies"),
  zoneCue: $("#zoneCue"),
  exhibitStopLabel: $("#exhibitStopLabel"),
  exhibitStopValue: $("#exhibitStopValue"),
  exhibitStopName: $("#exhibitStopName"),
  exhibitRouteDots: $("#exhibitRouteDots"),
  adaptationLabel: $("#adaptationLabel"),
  evidenceLabel: $("#evidenceLabel"),
  zoneAdaptation: $("#zoneAdaptation"),
  zoneEvidence: $("#zoneEvidence"),
  stageNumber: $("#stageNumber"),
  stageTitle: $("#stageTitle"),
  objectiveText: $("#objectiveText"),
  statusText: $("#statusText"),
  depthCaption: $("#depthCaption"),
  oceanDepthContext: $("#oceanDepthContext"),
  oceanDepthContextLabel: $("#oceanDepthContextLabel"),
  oceanDepthContextText: $("#oceanDepthContextText"),
  oceanDepthZones: $("#oceanDepthZones"),
  eventToast: $("#eventToast"),
  eventKicker: $("#eventKicker"),
  eventText: $("#eventText"),
  choicePanel: $("#choicePanel"),
  choiceTag: $("#choiceTag"),
  choiceTitle: $("#choiceTitle"),
  choiceBody: $("#choiceBody"),
  choiceRecord: $("#choiceRecord"),
  choiceRecover: $("#choiceRecover"),
  summaryTag: $("#summaryTag"),
  summaryTitle: $("#summaryTitle"),
  summaryText: $("#summaryText"),
  summaryDepth: $("#summaryDepth"),
  summaryScans: $("#summaryScans"),
  summarySpecies: $("#summarySpecies"),
  summaryChoice: $("#summaryChoice"),
  summaryDepthLabel: $("#summaryDepthLabel"),
  summaryScansLabel: $("#summaryScansLabel"),
  summarySpeciesLabel: $("#summarySpeciesLabel"),
  summaryChoiceLabel: $("#summaryChoiceLabel"),
  summaryReflection: $("#summaryReflection"),
  restartLabel: $("#restartLabel"),
  saveReportButton: $("#saveReportButton"),
  saveReportLabel: $("#saveReportLabel"),
  summaryMissionIdLabel: $("#summaryMissionIdLabel"),
  summaryMissionId: $("#summaryMissionId"),
  reportPrivacy: $("#reportPrivacy"),
  missionPanel: $(".mission-panel"),
  telemetry: $(".telemetry"),
  speciesGuide: $(".species-guide"),
  fieldLog: $(".field-log"),
  sonarArea: $(".sonar-area"),
  topbar: $(".topbar"),
  depthTrack: $(".depth-track"),
  stackLab: $("#stackLab"),
  deckToggle: $("#deckToggle"),
  cardHand: $("#cardHand"),
  cardReading: $("#cardReading"),
  diverStackLabel: $("#diverStackLabel"),
  sonarStackLabel: $("#sonarStackLabel"),
  habitatStackLabel: $("#habitatStackLabel"),
  discoveryCount: $("#discoveryCount"),
  discoveryList: $("#discoveryList"),
};

const fieldCards = [
  {
    id: "buoyancy",
    target: "diver",
    icon: "◌",
    type: "航行 / 姿态",
    name: "浮力稳定模块",
    short: "让潜航器在深处保持更稳定的方向感。",
    reading: "浮力稳定并不会消除深度，而是帮助观察员在水流中保持行动感与方向感。",
  },
  {
    id: "sonar",
    target: "sonar",
    icon: "⌁",
    type: "声学 / 探索",
    name: "脉冲声呐模块",
    short: "每次主动扫描，都让距离与环境获得回应。",
    reading: "声呐不是相机。它是一种主动提问，让周围的水体、生物与地貌作出回应。",
  },
  {
    id: "lumen",
    target: "habitat",
    icon: "✦",
    type: "照明 / 生态",
    name: "生态照明模块",
    short: "在作出决定前，标记容易被忽略的生命边界。",
    reading: "看见是一种责任：当生命边界被照亮，栖地就不再只是任务背景。",
  },
];

const stages = [
  {
    at: 0,
    label: "任务 01 / 水面入舱",
    title: "观察艇已准备就绪。",
    objective: "缓慢下潜，开始记录这片尚未被看见的生态。",
    caption: "水面 / 你的身体仍熟悉空气中的方向感",
    en: { label: "MISSION 01 / SURFACE DOCK", title: "The observation craft is ready.", objective: "Descend slowly and begin recording this unseen ecology.", caption: "SURFACE / YOUR BODY STILL KNOWS AIR" },
  },
  {
    at: 95,
    label: "任务 02 / 进入中层",
    title: "熟悉的距离感开始松动。",
    objective: "跟随下沉的颗粒，保持平稳航行。",
    caption: "下潜 / 光线、声音与运动正在共同变化",
    en: { label: "MISSION 02 / MIDWATER ENTRY", title: "Familiar distance begins to loosen.", objective: "Follow the falling particles and keep the craft steady.", caption: "DESCENT / LIGHT, SOUND AND MOVEMENT CHANGE TOGETHER" },
  },
  {
    at: 330,
    label: "任务 03 / 生态观察",
    title: "礁体下方出现一条安静的通道。",
    objective: "在每个水层完成一次声呐扫描，并记录对应的生物图鉴。",
    caption: "观察 / 当你行动，环境才会作出回应",
    en: { label: "MISSION 03 / ECOLOGICAL OBSERVATION", title: "A quiet corridor opens below the reef.", objective: "Complete one sonar scan in each water layer and record its species dossier.", caption: "OBSERVATION / THE ENVIRONMENT ANSWERS WHEN YOU ACT" },
  },
  {
    at: 720,
    label: "任务 04 / 深海栖地",
    title: "信号就在这里，但它并不孤单。",
    objective: "稳定航行姿态，在最后一次扫描前观察周围栖地。",
    caption: "深海 / 沉浸也可能伴随陌生与不安",
    en: { label: "MISSION 04 / DEEP HABITAT", title: "The signal is here, but it is not alone.", objective: "Stabilise the craft and observe the habitat before the final scan.", caption: "DEEP WATER / IMMERSION CAN ALSO FEEL UNFAMILIAR" },
  },
  {
    at: 1000,
    label: "任务 05 / 午夜层",
    title: "日光消失，信标成为唯一的人造光源。",
    objective: "完成最后一段下潜，在无日光水体中抵达监测信标。",
    caption: "午夜层 / 声呐与生物发光成为空间线索",
    en: { label: "MISSION 05 / MIDNIGHT ZONE", title: "Sunlight is gone; the beacon is the only human-made light.", objective: "Complete the final descent and reach the beacon in lightless water.", caption: "MIDNIGHT ZONE / SONAR AND BIOLUMINESCENCE BECOME SPATIAL CUES" },
  },
];

const state = {
  active: false,
  depth: 0,
  maxDepth: 0,
  targetDepth: 0,
  velocity: 0,
  keys: new Set(),
  scans: 0,
  lastScanAt: 0,
  sonarPulse: 0,
  echoes: [],
  discoveries: [],
  orientation: 100,
  stabilizing: false,
  orientationPrompted: false,
  activeZone: null,
  visitedZones: new Set(),
  choice: null,
  returning: false,
  reducedIntensity: false,
  muted: false,
  showedChoice: false,
  completed: false,
  language: "en",
  experienceMode: "research",
  unlockedProfiles: new Set(["sunlit"]),
  scannedProfiles: new Set(),
  activeSpeciesKey: "sunlit",
  speciesCardOpen: false,
  missionId: "AD-PREVIEW",
  time: 0,
  eventTimer: 0,
  equipment: {},
  cleanupCollected: new Set(),
  cleanupScore: 0,
  selectedCard: null,
  habitatPrompted: false,
  educationPrompted: new Set(),
  dragCard: null,
  ignoreNextCardClick: false,
};

let audio = null;
let xrSession = null;
let xrReferenceSpace = null;
let cleanupLayoutSignature = "";
let xrGl = null;
let xrProgram = null;
let xrParticleBuffer = null;
let xrParticleCount = 0;
let xrSupported = false;
let wearablePort = null;
let wearableWriter = null;
let wearableWriteQueue = Promise.resolve();
let lastWearableTelemetryAt = 0;
let previewOpen = false;
let previewDepth = 0;
let previewLookX = 0;
let previewLookY = 0;
let previewSonarPulse = 0;
let previewLastFrameAt = performance.now();
let wearableSystemOpen = false;
let oceanEducationOpen = false;
let activeWearableZone = "shoulders";
let wearableCurrent = "port";
let wearableLastEvent = "ready";
let wearableDemoFrame = 0;
let width = 0;
let height = 0;
let educationSensorLayoutSignature = "";
let oceanEducationReturnFocus = null;
let lastFrame = performance.now();
const particles = Array.from({ length: 125 }, (_, index) => ({
  x: Math.random(),
  y: Math.random(),
  size: 0.5 + Math.random() * 2.8,
  phase: Math.random() * Math.PI * 2,
  speed: 0.15 + Math.random() * 0.65,
  hue: index % 5 === 0 ? 168 : 198,
}));
const previewParticles = Array.from({ length: 145 }, (_, index) => ({
  x: ((index * 73) % 997) / 997,
  y: ((index * 151) % 991) / 991,
  size: .6 + (index % 7) * .34,
  speed: .08 + (index % 9) * .016,
  phase: (index % 17) * .37,
}));

const echoFragments = [
  { kind: "life", x: -.27, y: -.12, label: "日光层生命活动已记录。" },
  { kind: "reef", x: -.11, y: .1, label: "暮光层上段已记录。" },
  { kind: "current", x: .15, y: -.1, label: "深海水流通道已记录。" },
  { kind: "life", x: .29, y: .13, label: "午夜层生命活动已记录。" },
];

const lifeObservations = [
  { zone: "sunlit", name: "日光层代表性遭遇", detail: "鲸鲨 · 座头鲸 · 蝠鲼 · 绿海龟 / 0–200m", nameEn: "Sunlight-zone encounter", detailEn: "whale shark · humpback · manta ray · green turtle / 0–200m" },
  { zone: "twilight", name: "暮光层上段代表性遭遇", detail: "灯笼鱼 · 巨口鱼 · 斧头鱼 · 管水母 / 展示段 200–600m", nameEn: "Upper twilight-zone encounter", detailEn: "lanternfish · bristlemouth · hatchetfish · siphonophore / exhibit segment 200–600m" },
  { zone: "deep", name: "暮光层下段声学观察", detail: "抹香鲸点击 · 吸血鬼乌贼 · 黑龙鱼 · 吞噬鳗 / 展示段 600–1000m", nameEn: "Lower twilight-zone acoustic observation", detailEn: "sperm-whale clicks · vampire squid · dragonfish · gulper eel / exhibit segment 600–1000m" },
  { zone: "midnight", name: "午夜层生命线索", detail: "角鮟鱇 · 深水鲨鱼 · 小飞象章鱼 · 三脚鱼 / 1000–1120m", nameEn: "Midnight-zone life cues", detailEn: "anglerfish · deep-water shark · dumbo octopus · tripod fish / 1000–1120m" },
];

const zoneProfiles = [
  {
    key: "sunlit",
    at: 0,
    name: "日光层 / 0–200m",
    stop: "日光展廊",
    animal: "鲸鲨 · 座头鲸掠影 · 蝠鲼",
    species: ["鲸鲨", "座头鲸掠影", "蝠鲼", "绿海龟", "黑鳍礁鲨", "月光水母", "小丑鱼", "珊瑚礁鱼群"],
    cue: "蓝绿光束 · 海面涌流 · 温和的气泡声",
    adaptation: "鲸鲨以过滤摄食获取上层水体中的浮游生物；蝠鲼宽大的胸鳍适合长距离滑翔。",
    evidence: "现场调查、卫星标记与照片识别帮助科学家追踪大型动物在野外的移动。",
    event: "阳光仍能抵达这里。跟随鲸鲨、蝠鲼与礁鱼群的移动，建立你对海洋垂直空间的第一条尺度感。",
    en: { name: "Sunlight Zone / 0–200m", stop: "Sunlit Gallery", animal: "Whale shark · humpback silhouette · manta ray", species: ["Whale shark", "Humpback silhouette", "Manta ray", "Green turtle", "Blacktip reef shark", "Moon jelly", "Clownfish", "Reef-fish school"], cue: "Blue-green shafts · surface surge · gentle bubbles", adaptation: "Whale sharks filter plankton-rich upper water; manta rays use broad pectoral fins for efficient long-distance gliding.", evidence: "Field surveys, satellite tags and photo-identification reveal how large animals move beyond the aquarium view.", event: "Sunlight still reaches this water. Follow the movement of a whale shark, manta ray and reef fish to establish your first sense of the ocean's vertical scale." },
    audio: { drone: 56, undertone: 95, current: .005 },
  },
  {
    key: "twilight",
    at: 200,
    name: "暮光层（上段）/ 200–600m",
    stop: "暮光走廊",
    animal: "灯笼鱼群 · 斧头鱼 · 鱿鱼",
    species: ["灯笼鱼", "巨口鱼", "斧头鱼", "深水水母", "玻璃鱿鱼", "管水母", "海樽链", "深水小鲨踪迹"],
    cue: "自然光快速衰减 · 散射层回声增强 · 生物光开始显现",
    adaptation: "许多灯笼鱼白天停留在较深、较暗的水层，日落后上浮到浅层摄食，日出前再下潜；其发光器还可用于交流和反照明伪装。",
    evidence: "回声探测记录散射层黄昏上升、黎明下沉的昼夜垂直迁移；分层网采与摄像用于确认其中的生物组成。",
    event: "你进入暮光层上段。自然光正在消退；许多灯笼鱼会在日落后向浅层迁移，并在日出前返回较深水层。",
    en: { name: "Twilight Zone (upper segment) / 200–600m", stop: "Twilight Corridor", animal: "Lanternfish · hatchetfish · squid", species: ["Lanternfish", "Bristlemouth", "Hatchetfish", "Deep-sea jelly", "Glass squid", "Siphonophore", "Salp chain", "Deep-water shark trace"], cue: "Rapid light loss · stronger scattering-layer echoes · emerging bioluminescence", adaptation: "Many lanternfish remain in deeper, darker water by day, ascend after sunset to feed in shallower water, and descend again before sunrise. Their photophores also support signalling and counterillumination.", evidence: "Echosounders record the scattering layer rising at dusk and descending at dawn; depth-stratified nets and cameras help identify the organisms within it.", event: "You enter the upper twilight zone. Natural light fades; many lanternfish migrate towards shallower water after sunset and return to deeper water before sunrise." },
    audio: { drone: 43, undertone: 76, current: .012 },
  },
  {
    key: "deep",
    at: 600,
    name: "暮光层（下段）/ 600–1000m",
    stop: "深海聆听舱",
    animal: "抹香鲸声学接触 · 吸血鬼乌贼 · 黑龙鱼",
    species: ["抹香鲸声学接触", "吸血鬼乌贼", "黑龙鱼", "吞噬鳗", "鼠尾鳕", "栉水母", "生物发光浮游生物", "深海端足类"],
    cue: "模拟压力提示 · 鲸类点击声 · 零星冷光",
    adaptation: "吸血鬼乌贼可用细丝收集下沉碎屑；许多深海动物依靠生物发光而不是日光交流与捕食。",
    evidence: "载人潜器与 ROV 提供影像，水听器记录鲸类点击声，样本分析补充行为观察。",
    event: "你进入暮光层下段，仍处于200–1000米的海洋中层带。自然光已极其微弱；吸血鬼乌贼用细丝收集从上方下沉的有机碎屑。",
    en: { name: "Twilight Zone (lower segment) / 600–1000m", stop: "Deep-Listening Alcove", animal: "Sperm-whale acoustic contact · vampire squid · dragonfish", species: ["Sperm-whale acoustic contact", "Vampire squid", "Black dragonfish", "Gulper eel", "Rattail", "Comb jelly", "Bioluminescent plankton", "Deep-sea amphipods"], cue: "Pressure cue simulation · whale clicks · sparse bioluminescence", adaptation: "Vampire squid collect sinking debris with long filaments; many deep animals use bioluminescence to signal, camouflage or hunt where sunlight is extremely faint.", evidence: "Submersible and ROV imagery, hydrophone recordings and carefully interpreted samples combine to reveal this habitat.", event: "You enter the lower twilight zone, still within the 200–1,000 m mesopelagic. Sunlight is extremely faint, and vampire squid use long filaments to collect organic debris sinking from above." },
    audio: { drone: 33, undertone: 58, current: .019 },
  },
  {
    key: "midnight",
    at: 1000,
    name: "午夜层（展示段）/ 1000–1120m",
    stop: "午夜决策舱",
    animal: "深海角鮟鱇 · 深水鲨鱼踪迹 · 大王乌贼",
    species: ["深海角鮟鱇", "深水鲨鱼踪迹", "大王乌贼剪影", "小飞象章鱼", "三脚鱼", "黑吞鱼", "端足类群", "深海多毛类"],
    cue: "完全无日光 · 声呐定位 · 低频艇体共振",
    adaptation: "角鮟鱇以发光诱饵在黑暗中吸引猎物；深海动物常以低能耗、灵敏感官应对稀少食物。",
    evidence: "ROV 与潜器影像记录活体行为，形态分析与环境 DNA 为难以直接观察的物种提供补充线索。",
    event: "你进入午夜层。日光已无法抵达，角鮟鱇的微光、深水鲨鱼的回波踪迹与声呐成为空间线索。",
    en: { name: "Midnight Zone (exhibit segment) / 1000–1120m", stop: "Midnight Decision Chamber", animal: "Deep-sea anglerfish · deep-water shark trace · giant squid", species: ["Deep-sea anglerfish", "Deep-water shark trace", "Giant-squid silhouette", "Dumbo octopus", "Tripod fish", "Black swallower", "Amphipod swarm", "Deep-sea bristleworm"], cue: "No sunlight · sonar navigation · low hull resonance", adaptation: "Anglerfish use a luminous lure in darkness; many deep animals conserve energy and rely on sensitive detection where food is scarce.", evidence: "ROV and submersible video capture living behaviour; anatomy and environmental DNA add clues for rarely observed species.", event: "You enter the first exhibit segment of the midnight zone, which continues from 1,000 to about 4,000 m. Sunlight cannot reach this water; bioluminescence and sonar provide spatial cues." },
    audio: { drone: 24, undertone: 42, current: .026 },
  },
];

const speciesProfiles = [
  {
    key: "sunlit",
    scientific: "Rhincodon typus",
    icon: "◁◉",
    sourceName: "NOAA Fisheries · Whale Shark Identification",
    sourceUrl: "https://www.fisheries.noaa.gov/new-england-mid-atlantic/atlantic-highly-migratory-species/shark-identification-cooperative-shark-0",
    en: {
      name: "Whale shark", depth: "Representative exhibit layer: 0–200 m", size: "Up to about 12.2 m", diet: "Filter-feeds on plankton", status: "Endangered · decreasing",
      adaptation: "A broad terminal mouth and filtering structures let this shark feed on dense plankton while moving through warm upper waters.",
      evidence: "Individual spot patterns support photo-identification; field surveys and tags reveal movement far beyond a single aquarium view.",
    },
    "zh-CN": {
      name: "鲸鲨", depth: "代表性展示水层：0–200 m", size: "体长可达约 12.2 m", diet: "过滤摄食浮游生物", status: "濒危 · 种群下降",
      adaptation: "宽大的端位口和过滤结构让鲸鲨能够在温暖上层水域移动时摄取密集的浮游生物。",
      evidence: "独特斑点可用于照片识别；现场调查与标记追踪揭示其远超单一水族箱范围的移动。",
    },
  },
  {
    key: "twilight",
    scientific: "Myctophidae",
    icon: "<·)))><",
    sourceName: "WHOI Ocean Twilight Zone · Lanternfishes",
    sourceUrl: "https://twilightzone.whoi.edu/explore-the-otz/creature-features/lanternfishes/",
    en: {
      name: "Lanternfish", depth: "Exhibit: 200–600 m; many migrate above 200 m at night", size: "About 2–30 cm across the family", diet: "Zooplankton · key midwater prey", status: "Family profile · varies by species",
      adaptation: "Many species stay deeper by day, ascend after sunset to feed in shallower water, and descend before sunrise. This is diel vertical migration; photophores also aid signalling and counterillumination.",
      evidence: "Echosounders track scattering layers rising at dusk and descending at dawn; depth-stratified nets and cameras help identify the organisms involved.",
    },
    "zh-CN": {
      name: "灯笼鱼", depth: "展示段 200–600 m；许多种夜间上浮至 200 m 以内", size: "该科约 2–30 cm，多数小于 15 cm", diet: "摄食浮游动物 · 中层重要猎物", status: "科级档案 · 依物种而异",
      adaptation: "许多种类白天停留在较深水层，日落后上浮到浅层摄食，并在日出前下潜，这称为昼夜垂直迁移；发光器还可用于交流和反照明伪装。",
      evidence: "回声探测记录散射层黄昏上升、黎明下沉；分层网采与摄像帮助确认参与迁移的生物组成。",
    },
  },
  {
    key: "deep",
    scientific: "Vampyroteuthis infernalis",
    icon: "✧╱╲✧",
    sourceName: "MBARI · Vampire squid",
    sourceUrl: "https://www.mbari.org/animal/vampire-squid/",
    en: {
      name: "Vampire squid", depth: "Documented range: 600–900 m", size: "Up to 30 cm total length", diet: "Marine snow · small zooplankton", status: "Not assessed in this prototype",
      adaptation: "Two long sticky filaments collect sinking organic debris. This low-energy feeding strategy suits dim, oxygen-poor midwater.",
      evidence: "ROV video revealed feeding behaviour that could not be inferred reliably from damaged net specimens or stomach contents alone.",
    },
    "zh-CN": {
      name: "吸血鬼乌贼", depth: "有记录的深度范围：600–900 m", size: "全长可达 30 cm", diet: "海洋雪 · 小型浮游动物", status: "本原型未标注评估等级",
      adaptation: "两条细长黏性触丝收集下沉的有机碎屑，这种低能耗摄食方式适合昏暗、低氧的中层水域。",
      evidence: "ROV 影像揭示了真实摄食行为；仅凭受损网获标本或胃内容物很难得出同样结论。",
    },
  },
  {
    key: "midnight",
    scientific: "Lophiiformes",
    icon: "◖●⌁✦",
    sourceName: "MBARI · Deep-sea anglerfish",
    sourceUrl: "https://www.mbari.org/animal/deep-sea-anglerfish/",
    en: {
      name: "Deep-sea anglerfish", depth: "Exhibit: 1,000–1,120 m; source group: 300–4,000 m", size: "Up to 1.2 m across the order", diet: "Small fishes and crustaceans", status: "Order profile · varies by species",
      adaptation: "A modified fin ray carries a luminous lure. Dark skin, energy-saving ambush and a large mouth help in food-poor darkness.",
      evidence: "ROV encounters record living posture and lure use; anatomy and carefully identified specimens distinguish more than 200 anglerfish species.",
    },
    "zh-CN": {
      name: "深海鮟鱇类", depth: "展示段 1,000–1,120 m；来源所述类群约 300–4,000 m", size: "鮟鱇目整体最大可达 1.2 m", diet: "小型鱼类与甲壳类", status: "目级档案 · 依物种而异",
      adaptation: "特化背鳍鳍条形成发光诱饵；深色皮肤、低耗能伏击和大口帮助它们应对食物稀少的黑暗环境。",
      evidence: "ROV 记录活体姿态与诱饵使用；形态研究和准确鉴定的标本帮助区分两百多种鮟鱇类。",
    },
  },
];

const productCopy = {
  en: {
    modeButtonResearch: "RESEARCH MODE", modeButtonExplorer: "EXPLORER MODE", modePicker: "CHOOSE EXPERIENCE MODE",
    explorerTitle: "EXPLORER / FAMILY", explorerDescription: "Simpler guidance, gentler motion and an optional plastic patrol.",
    researchTitle: "RESEARCH / SCIENCE", researchDescription: "Full instrument labels, evidence and ecological context.",
    guideButton: "OPEN SPECIES DOSSIER", guideNew: "NEW DOSSIER CAPTURED", dossierKicker: "SCANNED SPECIES DOSSIER", dossierClose: "Close species dossier",
    scanStamp: "VISUAL + SONAR RECORD", visualStamp: "VISUAL ENCOUNTER RECORD", depth: "OBSERVED DEPTH", size: "SCALE", diet: "DIET / ROLE", status: "CONSERVATION", adaptation: "ADAPTATION", evidence: "HOW WE KNOW",
    source: "CURATORIAL SOURCE", sourceNote: "Opens the authority used for this interpretation.", nav: "Species dossier navigation", locked: "LOCKED",
    missionId: "ANONYMOUS MISSION ID", saveReport: "SAVE FIELD REPORT", reportPrivacy: "Generated locally as a PNG. No personal data is stored.",
    reportSaved: "FIELD REPORT SAVED", reportSavedButton: "REPORT SAVED", reportSavedText: "The observation record was exported as a PNG on this device.",
    explorerPressure: "PRESSURE CUE", explorerOrientation: "KEEP STEADY", explorerAdaptation: "HOW IT SURVIVES",
  },
  "zh-CN": {
    modeButtonResearch: "科考模式", modeButtonExplorer: "儿童探索模式", modePicker: "选择体验模式",
    explorerTitle: "探索模式 / 儿童与家庭", explorerDescription: "更易懂的引导、更柔和的运动，以及可选的塑料巡护小游戏。",
    researchTitle: "科考模式 / 科学观察", researchDescription: "保留完整仪表术语、科学证据与生态背景。",
    guideButton: "打开生物扫描图鉴", guideNew: "发现新的生物图鉴", dossierKicker: "生物扫描图鉴", dossierClose: "关闭生物图鉴",
    scanStamp: "视觉 + 声呐观察记录", visualStamp: "视觉观察记录", depth: "观察深度", size: "体型尺度", diet: "食性 / 生态角色", status: "保护状态", adaptation: "适应机制", evidence: "科学家如何得知",
    source: "科普信息来源", sourceNote: "打开本条解释所依据的权威来源。", nav: "生物图鉴导航", locked: "未解锁",
    missionId: "匿名任务编号", saveReport: "保存观察报告", reportPrivacy: "报告仅在本机生成 PNG，不会储存个人信息。",
    reportSaved: "观察报告已保存", reportSavedButton: "报告已保存", reportSavedText: "本次观察记录已在当前设备导出为 PNG 图片。",
    explorerPressure: "压力线索", explorerOrientation: "保持稳定", explorerAdaptation: "它如何生存",
  },
};

const englishCardCopy = {
  buoyancy: { type: "NAVIGATION / POSTURE", name: "BUOYANCY STABILISER", short: "Helps the submersible keep a steadier sense of direction at depth.", reading: "Buoyancy stabilisation does not erase depth; it helps the observer retain agency and orientation in moving water." },
  sonar: { type: "ACOUSTIC / EXPLORATION", name: "PULSE SONAR MODULE", short: "Each deliberate scan lets distance and habitat answer back.", reading: "Sonar is not a camera. It is an active question that invites water, life and terrain to respond." },
  lumen: { type: "LIGHT / ECOLOGY", name: "ECOLOGY ILLUMINATION MODULE", short: "Marks living edges before the final decision.", reading: "Seeing is a responsibility: once living edges are illuminated, habitat stops being mere mission scenery." },
};

const interfaceCopy = {
  "zh-CN": {
    pageTitle: "深渊下潜｜深海生态观察任务", language: "语言", title: "深渊<br /><span>下潜</span>", brand: "海洋科普数字体验 / 10 分钟任务", vr: "VR 设备检测", exit: "结束任务", depth: "深度", pressure: "环境压力", orientation: "方向感", zone: "当前生境", speciesGuide: "本层生物导览", fieldLog: "生境观察日志", fieldCopy: "声呐不是得分工具；下潜穿过四段生境，逐步记录代表性的生命线索。", console: "潜航器模块控制台", hint: "将模块拖到发光插槽，或先点击模块再点击插槽。每个模块都会改变观察艇的感知与行动方式。", targetNames: ["潜航器", "声呐舱", "生态观察舱"], scan: "声呐<br /><b>扫描</b>", controls: "<kbd>W</kbd><kbd>↓</kbd> 下潜 &nbsp; <kbd>S</kbd><kbd>↑</kbd> 上浮 &nbsp; <kbd>SPACE</kbd> 扫描 &nbsp; <kbd>SHIFT</kbd> 校准", pressureSafetyLabel: "压力安全说明", pressureSafety: "该数值表示潜航器外部的模拟环境压力。乘员位于耐压舱内；触觉提示仅传达深度变化，不模拟真实水压。", depthContextLabel: "完整海洋分层 · 路线以外仍有未探索区域", depthContext: "本次体验止于 1120 m；这是体验与研究范围的选择，并非载人潜航技术或海洋深度的终点。", depthZones: ["日光层 0–200 m", "暮光层 200–1000 m", "午夜层 1000–4000 m", "深渊层 4000–6000 m", "超深渊层 >6000 m"],
    startTag: "海洋馆 · 科技馆 · 科普课程数字体验方案", startTitle: "进入深海观察艇，完成一次生态记录任务。", startBody: "你将担任深海观察员，追踪一枚失联监测信标。安装潜航器模块、下潜、声呐扫描并记录四段生境；你的最终决定会改变返程时看到的生态现场。", startGrid: [["W / ↓", "控制下潜"], ["S / ↑", "控制上浮"], ["SPACE", "声呐扫描"], ["拖拽 / 点击", "安装观察模块"]], vrTag: "桌面 + WebXR + 穿戴系统构想", vrBody: "当前数字原型验证完整任务、WebXR 与设备信号桥；独立的穿戴系统页面展示全身压力、水流方向、动作阻力与安全控制将如何实现。", startButton: "开始观察任务", consent: "当前数字原型通过画面、声音和可选震动运行；全身机械压力与阻力属于已展示但尚未制造和测试的系统设计。", collapseDeck: "收起模块", expandDeck: "展开模块", choiceTag: "深海观察决策", choiceTitle: "监测信标已成为脆弱栖地的一部分。", choiceBody: "它的数据可以帮助研究人员了解海底变化；但取走它，可能会扰动依附、聚集于此的生命。", choiceRecord: "记录现场，保留信标", choiceRecover: "回收信标，开始返航", summaryTag: "返航完成 / 本次观察报告", summaryLabels: ["最大深度", "声呐扫描", "生境记录", "本次决定"], reflection: "当一片环境足够接近，我们才更容易理解：观察、使用与打扰之间，始终需要做出选择。", restart: "再次执行任务"
  },
  en: {
    pageTitle: "Abyssal Descent | Deep-Sea Ecology Observation Mission", language: "LANGUAGE", title: "ABYSSAL<br /><span>DESCENT</span>", brand: "OCEAN EDUCATION DIGITAL EXPERIENCE / 10-MINUTE MISSION", vr: "VR headset check", exit: "End mission", depth: "DEPTH", pressure: "AMBIENT PRESSURE", orientation: "ORIENTATION", zone: "CURRENT HABITAT", speciesGuide: "SPECIES IN THIS LAYER", fieldLog: "HABITAT FIELD LOG", fieldCopy: "Sonar is not a scoring tool; descend through four habitats to record representative life cues.", console: "SUBMERSIBLE MODULE CONSOLE", hint: "Drag a module to its glowing bay, or select a module then its bay. Each module changes how the submersible senses and moves.", targetNames: ["SUBMERSIBLE", "SONAR BAY", "ECOLOGY BAY"], scan: "SONAR<br /><b>SCAN</b>", controls: "<kbd>W</kbd><kbd>↓</kbd> descend &nbsp; <kbd>S</kbd><kbd>↑</kbd> ascend &nbsp; <kbd>SPACE</kbd> scan &nbsp; <kbd>SHIFT</kbd> calibrate", pressureSafetyLabel: "PRESSURE SAFETY NOTE", pressureSafety: "This reading represents simulated ambient pressure outside the submersible. Occupants remain inside a pressure hull; tactile cues communicate depth change and do not reproduce real water pressure.", depthContextLabel: "FULL OCEAN DEPTH CONTEXT · UNEXPLORED REGIONS CONTINUE BELOW", depthContext: "This experience ends at 1,120 m by design; it is not the limit of human-occupied diving technology or ocean depth.", depthZones: ["Sunlight 0–200 m", "Twilight 200–1,000 m", "Midnight 1,000–4,000 m", "Abyssal 4,000–6,000 m", "Hadal >6,000 m"],
    startTag: "DIGITAL EXPERIENCE FOR AQUARIUMS · SCIENCE CENTRES · PUBLIC EDUCATION", startTitle: "Enter the deep-sea observation craft and complete an ecological record.", startBody: "You are a deep-sea observer tracing a lost monitoring beacon. Install submersible modules, descend, scan and record four habitats; your final decision changes the habitat you see on the return route.", startGrid: [["W / ↓", "Descend"], ["S / ↑", "Ascend"], ["SPACE", "Sonar scan"], ["DRAG / CLICK", "Install modules"]], vrTag: "DESKTOP + WEBXR + WEARABLE SYSTEM CONCEPT", vrBody: "The digital prototype demonstrates the mission, WebXR and device signal bridge. A separate system view specifies how full-body pressure, current direction, movement resistance and safety controls would work.", startButton: "Start observation mission", consent: "The current digital prototype runs through visuals, sound and optional vibration. Full-body mechanical pressure and resistance are specified but have not been fabricated or tested.", collapseDeck: "Collapse modules", expandDeck: "Show modules", choiceTag: "DEEP-SEA OBSERVATION DECISION", choiceTitle: "The monitoring beacon has become part of a vulnerable habitat.", choiceBody: "Its data could help researchers understand change on the seafloor; taking it may disturb the life gathered around it.", choiceRecord: "Record the site; leave the beacon", choiceRecover: "Recover the beacon; begin return", summaryTag: "RETURN COMPLETE / FIELD REPORT", summaryLabels: ["Maximum depth", "Sonar scans", "Habitat records", "Decision"], reflection: "When an environment feels close enough, it becomes easier to understand that observing, using and disturbing it are different choices.", restart: "Run mission again"
  },
};

const immersiveCopy = {
  "zh-CN": {
    vrEnter: "进入 VR",
    vrActive: "退出 VR",
    vrUnavailable: "VR 不可用",
    vrPreview: "VR 预览",
    wearableConnect: "连接穿戴设备",
    wearableConnected: "穿戴设备已连接",
    wearableUnavailable: "穿戴接口不可用",
    pressure: "模拟压力读数",
    exhibitStop: "海洋馆展区",
    adaptation: "适应机制",
    evidence: "科学家如何得知",
    vrTag: "桌面 + WebXR 沉浸式原型",
    vrBody: "兼容头显可进入立体、头部追踪的 WebXR 水体；控制器扳机映射声呐，摇杆映射下潜，并使用短促控制器震动作为触觉替代提示。",
    xrUnsupportedTitle: "VR 当前不可用",
    xrUnsupported: "此浏览器未提供沉浸式 WebXR。请通过 HTTPS 或 localhost 在兼容头显浏览器中打开；桌面任务仍可完整游玩。",
    xrFailedTitle: "VR 会话未启动",
    xrFailed: "头显可能未连接、权限被取消，或浏览器不支持沉浸式 VR。桌面任务未被中断。",
    xrStartedTitle: "VR 沉浸模式已启动",
    xrStarted: "转头观察立体水体；控制器扳机触发声呐，摇杆向下下潜、向上上浮。压力仅以读数、声音与短促触觉线索表达。",
    xrEndedTitle: "已返回桌面模式",
    xrEnded: "本次任务状态已保留，可继续在网页中操作。",
    wearableUnsupportedTitle: "穿戴接口不可用",
    wearableUnsupported: "当前浏览器未提供 Web Serial。请通过 HTTPS 或 localhost 使用兼容桌面浏览器；设备协议采用逐行 JSON 遥测。",
    wearableConnectedTitle: "穿戴设备桥已连接",
    wearableConnectedText: "网页正在发送深度、标准化压力包络、生境与事件提示；实体控制器必须自行校准、限幅并执行紧急停止。",
    wearableDisconnectedTitle: "穿戴设备桥已断开",
    wearableDisconnectedText: "网页已停止向外部设备发送遥测。",
    previewKicker: "头显镜像 / 桌面预览",
    previewTitle: "在进入头显前，先查看第一人称下潜画面。",
    previewOpen: "VR 桌面预览",
    previewMode: "桌面镜像 · 单眼预览",
    previewHeadsetLabel: "头显",
    previewHeadsetReady: "已检测 · 可进入沉浸模式",
    previewHeadsetOffline: "未连接 · 预览模式运行中",
    previewTrackingLabel: "视角",
    previewTracking: "移动鼠标模拟头部观察",
    previewControllerLabel: "控制器",
    previewController: "扳机：声呐 · 摇杆：垂直移动",
    previewHapticLabel: "触觉线索",
    previewHaptic: "短促可选脉冲 · 不产生真实压力",
    previewDepth: "预览深度",
    previewSonar: "脉冲声呐",
    previewEnter: "进入头显模式",
    previewUnavailable: "头显不可用",
    previewDisclaimer: "此窗口是桌面镜像预览。兼容头显会分别渲染左右眼画面，并使用真实头部追踪。",
    previewClose: "关闭 VR 预览",
  },
  en: {
    vrEnter: "Enter VR",
    vrActive: "Exit VR",
    vrUnavailable: "VR unavailable",
    vrPreview: "VR preview",
    wearableConnect: "Wearable link",
    wearableConnected: "Wearable linked",
    wearableUnavailable: "Link unavailable",
    pressure: "SIMULATED PRESSURE READING",
    exhibitStop: "EXHIBIT STOP",
    adaptation: "ADAPTATION",
    evidence: "HOW WE KNOW",
    vrTag: "DESKTOP + WEBXR IMMERSIVE PROTOTYPE",
    vrBody: "Compatible headsets can enter a stereoscopic, head-tracked WebXR water field. A controller trigger maps to sonar, the thumbstick maps to descent, and brief controller vibration provides an optional tactile proxy.",
    xrUnsupportedTitle: "VR CURRENTLY UNAVAILABLE",
    xrUnsupported: "This browser does not expose immersive WebXR. Open the project through HTTPS or localhost in a compatible headset browser; the desktop mission remains fully playable.",
    xrFailedTitle: "VR SESSION NOT STARTED",
    xrFailed: "The headset may be disconnected, permission may have been cancelled, or immersive VR may be unsupported. The desktop mission is unchanged.",
    xrStartedTitle: "VR IMMERSION STARTED",
    xrStarted: "Look around the stereoscopic water field. Use the controller trigger for sonar and the thumbstick to descend or ascend. Pressure is represented only by readings, sound and brief tactile cues.",
    xrEndedTitle: "RETURNED TO DESKTOP MODE",
    xrEnded: "Mission state has been preserved and can continue in the webpage.",
    wearableUnsupportedTitle: "WEARABLE LINK UNAVAILABLE",
    wearableUnsupported: "Web Serial is not available here. Use HTTPS or localhost in a compatible desktop browser; the bridge sends newline-delimited JSON telemetry.",
    wearableConnectedTitle: "WEARABLE BRIDGE CONNECTED",
    wearableConnectedText: "The page now sends depth, a normalized pressure envelope, habitat and event cues. A physical controller must calibrate, cap and stop every actuator locally.",
    wearableDisconnectedTitle: "WEARABLE BRIDGE DISCONNECTED",
    wearableDisconnectedText: "External telemetry output has stopped.",
    previewKicker: "HEADSET MIRROR / DESKTOP PREVIEW",
    previewTitle: "Experience the first-person descent before entering a headset.",
    previewOpen: "VR desktop preview",
    previewMode: "DESKTOP MIRROR · MONOCULAR",
    previewHeadsetLabel: "HEADSET",
    previewHeadsetReady: "DETECTED · IMMERSIVE MODE AVAILABLE",
    previewHeadsetOffline: "NOT CONNECTED · PREVIEW ACTIVE",
    previewTrackingLabel: "VIEW",
    previewTracking: "MOVE POINTER TO SIMULATE HEAD LOOK",
    previewControllerLabel: "CONTROLLER",
    previewController: "TRIGGER: SONAR · STICK: VERTICAL MOVE",
    previewHapticLabel: "TACTILE CUE",
    previewHaptic: "SHORT OPTIONAL PULSES · NO PHYSICAL PRESSURE",
    previewDepth: "PREVIEW DEPTH",
    previewSonar: "PULSE SONAR",
    previewEnter: "ENTER HEADSET MODE",
    previewUnavailable: "HEADSET UNAVAILABLE",
    previewDisclaimer: "This window is a desktop mirror preview. A compatible headset renders separate stereoscopic views with tracked head movement.",
    previewClose: "Close VR preview",
  },
};

const wearableCopy = {
  en: {
    open: "Wearable system", close: "Close wearable system", kicker: "FULL-BODY HAPTIC SYSTEM / DESIGN SPECIFICATION",
    title: "Making the pressure, direction and effort of descent physically legible.",
    intro: "A modular garment concept that translates depth, current and interaction events into bounded mechanical and vibrotactile cues across the body.",
    statusShort: "CONCEPTUAL GARMENT", tabBody: "01 · BODY MAP", tabLab: "02 · FEEDBACK LAB", tabArchitecture: "03 · HOW IT WORKS", tabDeployment: "04 · PROGRESS & SAFETY",
    statusDigitalTitle: "DIGITAL CONTROL LAYER", statusDigitalText: "Implemented: WebXR interaction, depth and habitat telemetry, event cues, reduced-intensity control and Web Serial bridge.",
    statusGarmentTitle: "WEARABLE DESIGN LAYER", statusGarmentText: "Specified here: actuator zones, feedback grammar, signal flow, calibration and fail-safe requirements.",
    statusEvidenceTitle: "PHYSICAL EVIDENCE", statusEvidenceText: "Not yet fabricated or user-tested: force ranges, comfort, sizing, durability and experiential outcomes remain future work.",
    bodyKicker: "ACTUATION ZONES", bodyTitle: "One suit, six independently controllable body regions", bodyHint: "Select a numbered region to inspect its actuator, cue and safety role.", front: "FRONT", back: "BACK",
    zoneActuatorLabel: "ACTUATOR", zoneMappingLabel: "SIGNAL MAPPING", zoneSafetyLabel: "DESIGN BOUNDARY",
    labKicker: "INTERACTIVE FEEDBACK MAPPING", labTitle: "Explore how environmental information becomes bodily cues", labIntro: "This simulator visualises the intended mapping only. Its percentages are normalized design envelopes, not actuator pressure commands.",
    depthInput: "DEPTH INPUT", depthInputHint: "Controls the slow shoulder and torso envelope; ascent releases rather than adds pressure.", currentInput: "CURRENT VECTOR", currentStill: "STILL", currentPort: "PORT → STARBOARD", currentStarboard: "STARBOARD → PORT", currentUpwelling: "UPWELLING",
    resistanceInput: "MOVEMENT EFFORT", resistanceInputHint: "Adds bounded counterforce at arm and leg bands only while the user deliberately moves.", eventInput: "EVENT CUE", eventSonar: "SONAR PULSE", eventModule: "MODULE LOCK", eventThreshold: "HABITAT THRESHOLD", eventFragile: "FRAGILE HABITAT",
    demoStart: "RUN 12-SECOND DESCENT DEMO", demoStop: "STOP DESCENT DEMO", labConnect: "CONNECT DEVICE BRIDGE", labConnected: "DEVICE BRIDGE CONNECTED", labUnavailable: "DEVICE BRIDGE UNAVAILABLE",
    outputDepth: "DEPTH ENVELOPE", outputCurrent: "CURRENT TRACE", outputResistance: "RESISTANCE", outputEvent: "LAST EVENT", simulationStatusTitle: "CURRENT STATUS · DESIGN SIMULATION", simulationStatusText: "This page demonstrates how environmental information could map to bodily feedback. No physical garment is connected or driven.",
    grammarAmbientTitle: "DEPTH PRESSURE CUE", grammarAmbientText: "As the user descends, air cells at the shoulders and sides tighten slowly, making increasing depth feel gradual. They release during ascent.", grammarDirectionalTitle: "CURRENT DIRECTION CUE", grammarDirectionalText: "For a left-to-right current, the left side activates first, followed by the back and right side, so the body can read the flow direction.", grammarEventTitle: "ACTION CONFIRMATION CUE", grammarEventText: "A short pulse in the hand and forearm confirms that a sonar scan, module installation or habitat transition has succeeded.", grammarSilenceTitle: "FRAGILE-HABITAT CUE", grammarSilenceText: "Near coral or other fragile habitat, continuous feedback reduces and a gentle warning remains, prompting slower movement and less disturbance.",
    architectureKicker: "HOW THE SYSTEM WORKS", architectureTitle: "From the virtual scene to bodily feedback: five steps", architectureIntro: "For example, when the user descends and meets a left-to-right current, the system converts that scene into limited shoulder pressure and a directional wave across the body.",
    flowExperienceTitle: "READ THE VIRTUAL SCENE", flowExperienceText: "The webpage identifies the current depth, current direction and user action.", flowBridgeTitle: "SEND FEEDBACK INFORMATION", flowBridgeText: "The webpage sends descriptions such as “deeper”, “current from the left” or “sonar activated”.", flowControllerTitle: "CHECK SAFETY AND INTENSITY", flowControllerText: "A local controller checks the user’s setting, output limit, connection and emergency stop.", flowGarmentTitle: "ACTIVATE THE WEARABLE", flowGarmentText: "Air cells, tension bands and vibration nodes create the selected physical cue.", flowBodyTitle: "THE USER FEELS THE RESULT", flowBodyText: "The user feels limited pressure, current direction, movement resistance or an event reminder.",
    semanticTitle: "WHAT THE WEBPAGE SENDS", semanticDepth: "Current depth: for example, 600 metres", semanticCurrent: "Current condition: direction and strength", semanticMovement: "User action: descending, moving an arm or remaining still", semanticEvents: "Interaction event: sonar, module installation or habitat transition",
    localTitle: "HOW THE DEVICE PROTECTS THE USER", localCalibration: "The user selects a comfortable intensity before the experience", localRamp: "Each body region has its own maximum intensity and gradual change", localTimeout: "All mechanical output releases if the connection is interrupted", localStop: "The physical emergency stop can stop the device immediately",
    dataTitle: "WHAT PERSONAL DATA IS NOT COLLECTED", dataNoIdentity: "No name, account or identity information is required", dataSession: "Comfort settings are used only during the current session", dataNoCloud: "Body measurements and comfort choices are not uploaded by default", dataReset: "Temporary settings are cleared before the next visitor",
    deploymentKicker: "CURRENT PROGRESS & SAFETY DESIGN", deploymentTitle: "What has been completed, what remains, and how users would be protected", deploymentIntro: "This page distinguishes the implemented website, the designed wearable system and the physical testing still required before public use.",
    ideaCalibrationTitle: "CALIBRATION HANDSHAKE", ideaCalibrationText: "Before descent, each zone gives one gentle sample. Visitors accept, lower or disable it, creating an explicit bodily consent step.", ideaCurrentTitle: "CURRENT MEMORY", ideaCurrentText: "A flow travels across the back in sequence, then fades rather than repeating; direction is remembered without continuous stimulation.", ideaBreathingTitle: "BREATH-NEUTRAL TORSO", ideaBreathingText: "Pressure sits at shoulders and lateral panels, avoids throat and sternum, and never attempts to control or synchronize breathing.", ideaQuietTitle: "ECOLOGICAL QUIET MODE", ideaQuietText: "Entering a fragile habitat softens mechanical feedback and removes celebratory pulses, aligning sensation with careful observation.", ideaModularTitle: "MODULAR ACCESS", ideaModularText: "Vest-only, seated and controller-only routes preserve the same mission for visitors who cannot or prefer not to wear the full system.", ideaDockTitle: "CURATOR DOCK", ideaDockText: "A charging and sanitation dock runs actuator self-tests, identifies failed modules and resets all personal calibration after each session.",
    safetyTitle: "SAFETY FEATURES REQUIRED FOR A PHYSICAL DEVICE", safetyStop: "Users can stop the device and remove the garment immediately if they feel uncomfortable.", safetyLimits: "The device limits pressure, electrical output and operating time even if the webpage fails.", safetyZones: "Users can lower the intensity, turn off individual body regions or choose a seated version.", safetyFit: "Different sizes and washable liners are provided, and no component presses on the throat.", safetyTesting: "The equipment must pass safety checks and supervised trials before public use.",
    matrixTitle: "HOW FAR THE PROJECT HAS PROGRESSED", matrixFeature: "PROJECT COMPONENT", matrixStatus: "CURRENT STATUS", matrixEvidence: "NEXT STEP", matrixBridge: "Sending scene information from the webpage", matrixImplemented: "COMPLETED", matrixBridgeEvidence: "Connect it to a physical controller for testing", matrixMapping: "Deciding what each body region feels", matrixSpecified: "DESIGNED", matrixMappingEvidence: "Build sample modules and compare the feedback", matrixGarment: "Building the physical wearable", matrixFuture: "NOT YET BUILT", matrixGarmentEvidence: "Fabricate it and complete safety measurements", matrixExperience: "Testing whether users find it effective", matrixNotEvaluated: "NOT YET TESTED", matrixExperienceEvidence: "Conduct an approved user study in future",
    boundaryTitle: "CAPABILITY BOUNDARY", boundaryText: "The proposed equipment would apply real, bounded mechanical forces to simulate selected aspects of underwater pressure and resistance. It would not recreate hydrostatic pressure, buoyancy or continuous fluid dynamics, and this website does not claim that a physical garment has already been built.",
  },
  "zh-CN": {
    open: "穿戴系统设计", close: "关闭穿戴系统", kicker: "全身触觉系统 / 设计规格",
    title: "让下潜中的压力、方向和身体用力变得可以感知。",
    intro: "这是一套模块化穿戴设备构想，将深度、水流和交互事件转译为分布于全身、强度受限的机械与振动触觉线索。",
    statusShort: "概念性穿戴设备", tabBody: "01 · 身体反馈地图", tabLab: "02 · 反馈模拟实验室", tabArchitecture: "03 · 它如何工作", tabDeployment: "04 · 目前进展与安全设计",
    statusDigitalTitle: "数字控制层", statusDigitalText: "已经实现：WebXR 交互、深度与生境遥测、事件提示、低强度控制和 Web Serial 设备桥。",
    statusGarmentTitle: "穿戴系统设计层", statusGarmentText: "本页面完成设计：反馈区域、触觉语法、信号流程、校准和故障安全要求。",
    statusEvidenceTitle: "实体证据层", statusEvidenceText: "尚未制造或用户测试：作用力范围、舒适度、尺码、耐用性与体验效果均属于后续工作。",
    bodyKicker: "驱动区域", bodyTitle: "一套设备，六个可独立控制的身体区域", bodyHint: "选择编号区域，查看驱动方式、反馈含义和安全边界。", front: "正面", back: "背面",
    zoneActuatorLabel: "驱动装置", zoneMappingLabel: "信号映射", zoneSafetyLabel: "设计边界",
    labKicker: "交互式反馈映射", labTitle: "观察环境信息如何转变为身体线索", labIntro: "本模拟器只展示计划中的映射关系；百分比为标准化设计包络，并非实体设备的压力指令。",
    depthInput: "深度输入", depthInputHint: "控制肩部和躯干缓慢、渐进的压力包络；上浮时只释放，不增加压力。", currentInput: "水流方向", currentStill: "静水", currentPort: "左侧 → 右侧", currentStarboard: "右侧 → 左侧", currentUpwelling: "上升流",
    resistanceInput: "运动费力程度", resistanceInputHint: "只有在用户主动运动时，手臂和腿部才提供受限的反向阻力。", eventInput: "事件线索", eventSonar: "声呐脉冲", eventModule: "模块锁定", eventThreshold: "生境边界", eventFragile: "脆弱栖地",
    demoStart: "运行 12 秒下潜演示", demoStop: "停止下潜演示", labConnect: "连接设备桥", labConnected: "设备桥已连接", labUnavailable: "设备桥不可用",
    outputDepth: "深度压力包络", outputCurrent: "水流轨迹", outputResistance: "运动阻力", outputEvent: "最近事件", simulationStatusTitle: "当前状态 · 设计模拟", simulationStatusText: "本页面只展示环境信息如何映射为身体反馈，尚未连接或驱动实体穿戴设备。",
    grammarAmbientTitle: "深度压力提示", grammarAmbientText: "下潜越深，肩部和身体两侧的气囊会缓慢收紧，让用户感到压力逐渐增加；上浮时装置会逐步放松。", grammarDirectionalTitle: "水流方向提示", grammarDirectionalText: "水流从左侧来时，左侧背心先加压，再依次传到背部和右侧，让用户通过身体反馈判断水流方向。", grammarEventTitle: "操作确认提示", grammarEventText: "完成声呐扫描、安装模块或进入新生境时，手掌和前臂会短促振动一次，告诉用户操作已经成功。", grammarSilenceTitle: "脆弱生境提醒", grammarSilenceText: "接近珊瑚等脆弱生境时，设备会减少持续反馈，只保留轻柔警示，提醒用户放慢动作、避免扰动。",
    architectureKicker: "系统如何工作", architectureTitle: "从网页场景到身体反馈：五个步骤", architectureIntro: "例如，当用户继续下潜并遇到从左向右的水流时，系统会把这个场景转化为受限的肩部压力和横向身体反馈。",
    flowExperienceTitle: "读取网页中的场景", flowExperienceText: "网页识别当前深度、水流方向以及用户正在进行的动作。", flowBridgeTitle: "发送反馈信息", flowBridgeText: "网页只发送“正在变深”“水流来自左侧”或“声呐已启动”等信息。", flowControllerTitle: "检查安全与强度", flowControllerText: "本地控制器检查用户设置、输出上限、连接状态和紧急停止。", flowGarmentTitle: "启动对应穿戴部件", flowGarmentText: "气囊、张力带和振动节点产生经过限制的身体反馈。", flowBodyTitle: "用户感受到反馈", flowBodyText: "用户感受到压力、水流方向、运动阻力或交互事件提醒。",
    semanticTitle: "网页会发送什么", semanticDepth: "当前深度：例如下潜至 600 米", semanticCurrent: "水流状态：来自哪个方向、强度如何", semanticMovement: "用户动作：下潜、移动手臂或保持静止", semanticEvents: "交互事件：声呐、模块安装或进入新生境",
    localTitle: "设备如何保护用户", localCalibration: "体验前由用户选择自己舒适的反馈强度", localRamp: "每个身体区域分别限制最大强度并缓慢变化", localTimeout: "连接中断时立即释放所有机械输出", localStop: "按下实体紧急停止按钮即可立即关闭设备",
    dataTitle: "不会收集哪些个人数据", dataNoIdentity: "不要求姓名、账户或身份信息", dataSession: "舒适度设置只在本次体验中临时使用", dataNoCloud: "默认不上传身体尺寸和舒适度选择", dataReset: "下一位访客使用前清除所有临时设置",
    deploymentKicker: "目前进展与安全设计", deploymentTitle: "哪些已经完成、哪些仍需实现，以及如何保护用户", deploymentIntro: "本页面区分已经实现的网站、已经完成设计的穿戴系统，以及在公开使用前仍需完成的实体制造与安全测试。",
    ideaCalibrationTitle: "校准握手", ideaCalibrationText: "下潜前，每个区域只提供一次轻柔样本；访客可以接受、降低或关闭，形成明确的身体同意步骤。", ideaCurrentTitle: "水流记忆", ideaCurrentText: "水流沿背部依次移动后逐渐消退，而不是不断重复；让用户记住方向但避免持续刺激。", ideaBreathingTitle: "不干预呼吸的躯干设计", ideaBreathingText: "压力位于肩部和身体侧面，避开喉部与胸骨，也绝不尝试控制或同步用户呼吸。", ideaQuietTitle: "生态安静模式", ideaQuietText: "进入脆弱生境时降低机械反馈并取消庆祝式脉冲，使身体感受与谨慎观察保持一致。", ideaModularTitle: "模块化无障碍路径", ideaModularText: "背心版、坐姿版和仅控制器版保留同一任务，服务不能或不愿穿戴全套设备的访客。", ideaDockTitle: "场馆管理底座", ideaDockText: "充电消毒底座自动检测驱动模块、标记故障部件，并在每次体验后清除个人校准。",
    safetyTitle: "实体设备必须具备的安全功能", safetyStop: "如果感到不适，用户可以立即停止设备并快速脱下穿戴装置。", safetyLimits: "即使网页出现故障，设备也会限制压力、用电强度和持续运行时间。", safetyZones: "用户可以降低强度、单独关闭某个身体区域，或选择坐姿版本。", safetyFit: "设备提供不同尺码和可清洗内衬，任何部件都不能压迫喉部。", safetyTesting: "公开使用前，设备必须通过安全检查和有人监督的小规模试用。",
    matrixTitle: "项目目前完成到哪一步", matrixFeature: "项目部分", matrixStatus: "目前状态", matrixEvidence: "下一步需要完成", matrixBridge: "网页发送场景信息", matrixImplemented: "已经完成", matrixBridgeEvidence: "连接实体控制器进行测试", matrixMapping: "设计不同身体区域的感受", matrixSpecified: "已经设计", matrixMappingEvidence: "制作样品模块并比较反馈效果", matrixGarment: "制作实体穿戴设备", matrixFuture: "尚未制作", matrixGarmentEvidence: "完成制造和安全测量", matrixExperience: "测试用户是否觉得有效", matrixNotEvaluated: "尚未测试", matrixExperienceEvidence: "以后开展经过审批的用户研究",
    boundaryTitle: "能力边界", boundaryText: "拟议设备会向身体施加真实但受限的机械作用力，以模拟水下压力与阻力的部分感受；它不会再现静水压力、浮力或连续流体动力学，本网站也不声称实体设备已经完成制造。",
  },
};

const oceanEducationCopy = {
  en: {
    button: "OCEAN ACTION", openButton: "OCEAN ACTION GUIDE", close: "Close ocean action guide", sensorKicker: "ACIDIFICATION MONITOR / EDUCATION SIMULATION", sensorMetric: "ATMOSPHERIC CO₂ ENTERS AT THE SEA SURFACE", sensorDeepMetric: "MIXING + CIRCULATION CONNECT DIFFERENT DEPTHS", sensorAction: "VIEW pH + CARBONATE CHANGE",
    kicker: "SUPPORTING EDUCATION LAYER / AQUARIUM + SCIENCE CENTRE", title: "Two ocean pressures, two different routes to action.", intro: "Plastic pollution can often be seen; ocean acidification is a chemical change that usually requires monitoring. Both are included as short learning extensions rather than the mission's primary research target.",
    scopeTitle: "PROJECT BOUNDARY", scopeText: "These cards support public ocean literacy and connect the exhibit to practical action. The prototype does not analyse acidification or plastic pollution as its main outcome, and it does not claim that viewing a card produces lasting behaviour change.",
    plasticKicker: "VISIBLE PRESSURE / PLASTIC POLLUTION", plasticTitle: "A discarded object can become a long-lived marine hazard.", plasticBody: "Bags, bottles, packaging and lost fishing gear can enter waterways and the ocean. Wildlife may become entangled, mistake plastic for food, or encounter smaller fragments as larger items break down.",
    plasticChainOne: "LAND + SEA SOURCES", plasticChainTwo: "INGESTION + ENTANGLEMENT", plasticChainThree: "ECOSYSTEM PRESSURE", plasticActionTitle: "What visitors can do", plasticActionOne: "Do not litter; sort and dispose of waste correctly.", plasticActionTwo: "Reduce unnecessary single-use plastics and choose reusable or refillable options.", plasticActionThree: "Support clean-ups, reuse systems and better collection—not only end-stage recycling.", sharedResponsibility: "SHARED RESPONSIBILITY", plasticSystem: "Businesses and public institutions also need to reduce avoidable packaging, design for reuse and prevent waste leakage.",
    acidKicker: "LESS VISIBLE PRESSURE / OCEAN ACIDIFICATION", acidTitle: "The ocean absorbs carbon dioxide, changing seawater chemistry.", acidBody: "Ocean acidification means a gradual decrease in seawater pH, not that the ocean becomes a strong acid. Atmospheric carbon dioxide first enters through the sea surface; mixing and ocean circulation can then carry the altered chemistry across different depths. Changing carbonate chemistry can make it harder for some corals, shellfish and plankton to build or maintain calcium-carbonate structures.",
    acidChainOne: "ATMOSPHERIC CO₂", acidChainTwo: "SEAWATER CHEMISTRY", acidChainThree: "BIOLOGICAL IMPACTS", acidActionTitle: "What helps reduce the pressure", acidActionOne: "Reduce carbon emissions through cleaner energy, efficient buildings and lower-carbon travel.", acidActionTwo: "Protect seagrass, mangroves and other coastal ecosystems while reducing local pollution.", acidActionThree: "Support ocean monitoring, science education and policies that reduce emissions.", evidenceNotAppearance: "MEASURE, DO NOT GUESS", acidSystem: "Acidification cannot be diagnosed from colour or appearance alone; pH and carbonate chemistry require scientific monitoring.",
    sourceLabel: "LEARN FROM THE SOURCE", linkTitle: "EXHIBIT CONNECTION", linkText: "In Explorer mode, visible plastic becomes an optional, untimed collection activity with prevention messages and a clearly labelled venue-reward demo. Acidification remains a monitoring explanation rather than a dramatic colour effect.",
  },
  "zh-CN": {
    button: "海洋行动", openButton: "海洋行动指南", close: "关闭海洋行动指南", sensorKicker: "海洋酸化监测（科普模拟）", sensorMetric: "大气 CO₂ 从海表进入并改变海水化学", sensorDeepMetric: "海水混合与环流使变化影响不同深度", sensorAction: "查看 pH 与碳酸盐变化",
    kicker: "辅助教育层 / 海洋馆 + 科技馆", title: "两种海洋压力，两条不同的行动路径。", intro: "塑料污染往往能够直接看到；海洋酸化则是通常需要科学监测才能识别的化学变化。两者均作为简短的联动教育内容，而不是本任务的主要研究目标。",
    scopeTitle: "项目边界", scopeText: "这些卡片用于支持公众海洋素养，并把展览体验连接到可执行行动。本原型不把酸化或塑料污染作为主要分析结果，也不声称浏览卡片就能产生持久的行为改变。",
    plasticKicker: "可见压力 / 海洋塑料污染", plasticTitle: "一个被丢弃的物品，可能成为长期存在的海洋风险。", plasticBody: "塑料袋、瓶子、包装和废弃渔具可能从陆地或海上进入水道与海洋。海洋生物可能被缠绕、把塑料误认为食物，或接触由大块塑料逐渐破碎形成的小碎片。",
    plasticChainOne: "陆地 + 海上来源", plasticChainTwo: "误食 + 缠绕", plasticChainThree: "生态系统压力", plasticActionTitle: "参观者可以怎么做", plasticActionOne: "不随意丢弃垃圾，并正确分类和处理废弃物。", plasticActionTwo: "减少不必要的一次性塑料，优先选择可重复使用或可补充的产品。", plasticActionThree: "支持清理行动、重复使用系统和更完善的收集体系，而不只依赖末端回收。", sharedResponsibility: "共同责任", plasticSystem: "企业和公共机构也需要减少可避免的包装、为重复使用进行设计，并防止废弃物进入环境。",
    acidKicker: "不易察觉的压力 / 海洋酸化", acidTitle: "海洋吸收二氧化碳，并由此改变海水化学。", acidBody: "海洋酸化指海水 pH 逐渐下降，并不是海洋变成强酸。大气中的二氧化碳首先通过海表进入海水，随后海水混合与海洋环流会使这种化学变化影响不同深度。碳酸盐化学的变化可能使部分珊瑚、贝类和浮游生物更难形成或维持碳酸钙结构。",
    acidChainOne: "大气二氧化碳", acidChainTwo: "海水化学变化", acidChainThree: "生物影响", acidActionTitle: "哪些行动有助于减缓压力", acidActionOne: "通过清洁能源、提高建筑能效和低碳出行减少碳排放。", acidActionTwo: "保护海草床、红树林等沿海生态系统，同时减少局部污染压力。", acidActionThree: "支持海洋监测、科学教育以及减少排放的公共政策。", evidenceNotAppearance: "依靠测量，而非猜测", acidSystem: "不能仅凭颜色或外观判断海洋酸化；pH 和碳酸盐化学需要科学监测。",
    sourceLabel: "查看权威来源", linkTitle: "展览联动方式", linkText: "儿童探索模式将可见塑料转化为可跳过、无倒计时的收集活动，并提供预防提示和明确标注的场馆奖励演示；酸化仍通过监测说明呈现，而不是夸张的变色特效。",
  },
};

const cleanupItems = [
  { id: "bottle-a", kind: "bottle", points: 20, depth: 120, x: 18, y: 18 },
  { id: "bag-a", kind: "bag", points: 20, depth: 190, x: 72, y: 30 },
  { id: "wrapper-a", kind: "wrapper", points: 15, depth: 280, x: 45, y: 12 },
  { id: "cup-a", kind: "cup", points: 20, depth: 370, x: 83, y: 58 },
  { id: "bottle-b", kind: "bottle", points: 20, depth: 470, x: 28, y: 66 },
  { id: "bag-b", kind: "bag", points: 20, depth: 585, x: 61, y: 45 },
  { id: "wrapper-b", kind: "wrapper", points: 15, depth: 705, x: 12, y: 46 },
  { id: "cup-b", kind: "cup", points: 20, depth: 805, x: 76, y: 73 },
];

const cleanupCopy = {
  en: {
    title: "PLASTIC PATROL / EXPLORER MODE", hint: "Spot the glowing plastic, then select it to collect points. No timer; every item is optional.", count: "COLLECTED", score: "POINTS", layerLabel: "Collectible plastic items", stepsLabel: "How to collect plastic", stepFind: "SPOT GLOWING PLASTIC", stepCollect: "SELECT TO COLLECT", stepScore: "EARN POINTS", collectLabel: "COLLECT", rewardPrompt: "80 POINTS UNLOCKS VENUE SOUVENIR ELIGIBILITY*", venueNote: "*Participating aquariums or science centres only; staff verification and stock apply. This prototype does not issue real rewards.",
    summaryTitle: "PLASTIC PATROL / EXPLORER RESULT", summaryMessage: "Collecting makes a visible form of pollution actionable, but preventing waste from entering the ocean remains more important than clean-up alone.",
    rewardLocked: "REWARD DEMO LOCKED", rewardUnlocked: "VENUE REWARD DEMO UNLOCKED", rewardNote: "This is a prototype voucher. A souvenir can only be offered if a participating venue enables and verifies the programme.",
    kinds: { bottle: "plastic bottle", bag: "plastic bag", wrapper: "plastic wrapper", cup: "single-use cup" },
    lessons: { bottle: "Refillable bottles can reduce demand for unnecessary single-use containers.", bag: "Lightweight bags can travel through drains and rivers and may entangle wildlife.", wrapper: "Small flexible wrappers are easily lost and difficult to recover once fragmented.", cup: "Choosing a reusable cup prevents waste before clean-up is needed." },
  },
  "zh-CN": {
    title: "塑料巡护 / 儿童探索模式", hint: "寻找发光的塑料，点击或选择即可拾取并获得积分。没有倒计时，每件物品都可跳过。", count: "已拾取", score: "积分", layerLabel: "可拾取的塑料垃圾", stepsLabel: "塑料拾取步骤", stepFind: "寻找发光塑料", stepCollect: "点击或选择拾取", stepScore: "获得积分", collectLabel: "点击拾取", rewardPrompt: "80分解锁场馆周边兑换资格*", venueNote: "*仅限正式参与活动的海洋馆或科技馆，需现场核验并以库存为准；本原型不直接发放周边。",
    summaryTitle: "塑料巡护 / 儿童探索结果", summaryMessage: "拾取让可见污染转化为行动，但比起事后清理，更重要的是防止垃圾进入海洋。",
    rewardLocked: "奖励演示尚未解锁", rewardUnlocked: "场馆奖励演示已解锁", rewardNote: "这是原型演示凭证。只有合作场馆正式启用并现场核验该活动时，才可以兑换实体周边。",
    kinds: { bottle: "塑料瓶", bag: "塑料袋", wrapper: "塑料包装", cup: "一次性塑料杯" },
    lessons: { bottle: "使用可补充水瓶，可以减少不必要的一次性容器。", bag: "轻薄塑料袋可能经排水系统和河流进入海洋，并缠绕海洋生物。", wrapper: "小型软包装容易散失，破碎后也更难回收。", cup: "选择可重复使用的杯子，可以在需要清理之前就减少垃圾。" },
  },
};

const wearableZones = [
  {
    key: "shoulders",
    en: { name: "Shoulder descent yoke", type: "PNEUMATIC / PROPRIOCEPTIVE", summary: "A slow pressure envelope around the shoulder line makes increasing depth legible without restricting the neck or chest.", actuator: "Low-profile pneumatic cells with mechanical pressure relief", mapping: "Depth envelope · habitat transition · ascent release", safety: "No throat contact; slow ramp; immediate passive release on power loss" },
    "zh-CN": { name: "肩部下潜承压环", type: "气动 / 本体感觉", summary: "沿肩线缓慢增强的压力使深度增加能够被身体理解，同时避免限制颈部和胸部。", actuator: "带机械泄压结构的低剖面气动单元", mapping: "深度包络 · 生境转换 · 上浮释放", safety: "不接触喉部；缓慢渐变；断电立即被动释放" },
  },
  {
    key: "torso",
    en: { name: "Lateral pressure vest", type: "PNEUMATIC / DISTRIBUTED PRESSURE", summary: "Independent side panels create a broad, gentle pressure field for depth and can bias left or right to support current direction.", actuator: "Segmented air bladders at the ribs and waist", mapping: "Depth baseline · lateral current · slow decompression", safety: "Sternum and breathing path remain free; each chamber has an independent cap" },
    "zh-CN": { name: "侧向压力背心", type: "气动 / 分布式压力", summary: "身体两侧的独立面板形成宽广而轻柔的深度压力，也可通过左右偏置表达水流方向。", actuator: "位于肋侧和腰侧的分段气囊", mapping: "深度基线 · 侧向水流 · 缓慢减压", safety: "胸骨和呼吸路径保持开放；每个气囊独立限幅" },
  },
  {
    key: "arms",
    en: { name: "Arm current bands", type: "TENSION / MOVEMENT-GATED RESISTANCE", summary: "Soft tendon bands add bounded counterforce only during tracked arm movement, suggesting drag without immobilising the user.", actuator: "Motor-tensioned textile tendons with normally-open clutch", mapping: "Swimming effort · current direction · object reach", safety: "Releases when movement stops or tracking is lost; never locks a joint" },
    "zh-CN": { name: "手臂水流张力带", type: "张力 / 动作触发阻力", summary: "柔性张力带只在追踪到手臂主动运动时提供受限反向作用力，以暗示水阻而不固定用户。", actuator: "带常开离合器的电机张紧织物拉索", mapping: "游动用力 · 水流方向 · 伸手交互", safety: "动作停止或追踪丢失时释放；绝不锁定关节" },
  },
  {
    key: "hands",
    en: { name: "Hand event nodes", type: "VIBROTACTILE / INTERACTION", summary: "Distinct short patterns confirm deliberate actions without competing with the slower pressure cues on the torso.", actuator: "Replaceable vibrotactile nodes at palm and wrist", mapping: "Sonar pulse · module lock · interface confirmation", safety: "Opt-in only; event cooldown; reduced-intensity pattern set" },
    "zh-CN": { name: "手部事件触觉节点", type: "振动触觉 / 交互", summary: "不同的短促节奏确认主动操作，不与躯干缓慢的环境压力线索争夺注意力。", actuator: "位于手掌和手腕的可替换振动节点", mapping: "声呐脉冲 · 模块锁定 · 界面确认", safety: "仅在用户同意后启用；事件冷却；低强度节奏组" },
  },
  {
    key: "back",
    en: { name: "Dorsal current array", type: "SEQUENCED TACTILE / DIRECTION", summary: "A six-node wave travels across or up the back, turning an invisible current vector into an interpretable spatial trace.", actuator: "Six wide-area vibrotactile or soft-indentation nodes", mapping: "Current origin · travel direction · threshold passage", safety: "Short sequence with rest interval; no continuous high-frequency stimulation" },
    "zh-CN": { name: "背部方向性水流阵列", type: "序列触觉 / 方向", summary: "六个节点形成横向或向上的触觉波，把不可见的水流向量转化为空间轨迹。", actuator: "六个大面积振动或柔性按压节点", mapping: "水流来源 · 流动方向 · 穿越边界", safety: "短序列并设置休息间隔；不进行连续高频刺激" },
  },
  {
    key: "legs",
    en: { name: "Leg drag bands", type: "TENSION / GAIT-SAFE RESISTANCE", summary: "Thigh and calf bands add a small movement-contingent load for propulsion while preserving stance and emergency stepping.", actuator: "Textile tension paths with low-force magnetic brakes", mapping: "Kick effort · upwelling · ascent assistance release", safety: "Standing stability takes priority; seated mode disables lower-leg resistance" },
    "zh-CN": { name: "腿部水阻张力带", type: "张力 / 保持步态安全", summary: "大腿和小腿张力带为推进动作增加少量负荷，同时保留站立稳定性和紧急迈步能力。", actuator: "采用低作用力磁制动的织物张力路径", mapping: "踢腿用力 · 上升流 · 上浮时释放", safety: "站立稳定优先；坐姿模式关闭小腿阻力" },
  },
];

const sceneArtwork = new Image();
sceneArtwork.src = "assets/abyssal-canyon-v1.png";

function resizeCanvas() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  width = window.innerWidth;
  height = window.innerHeight;
  educationSensorLayoutSignature = "";
  canvas.width = Math.floor(width * ratio);
  canvas.height = Math.floor(height * ratio);
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}

function positionEducationSensor() {
  const signature = `${width}|${state.language}|${state.experienceMode}`;
  if (educationSensorLayoutSignature === signature) return;
  educationSensorLayoutSignature = signature;
  const brandRect = document.querySelector(".brand-lockup")?.getBoundingClientRect();
  const actionsRect = document.querySelector(".topbar-actions")?.getBoundingClientRect();
  if (!brandRect || !actionsRect) {
    elements.educationSensorButton.classList.add("layout-hidden");
    return;
  }
  const left = brandRect.right + 12;
  const right = actionsRect.left - 12;
  const availableWidth = right - left;
  if (availableWidth < 140) {
    elements.educationSensorButton.classList.add("layout-hidden");
    return;
  }
  elements.educationSensorButton.classList.remove("layout-hidden");
  elements.educationSensorButton.style.setProperty("--education-sensor-left", `${Math.ceil(left)}px`);
  elements.educationSensorButton.style.setProperty("--education-sensor-width", `${Math.floor(Math.min(260, availableWidth))}px`);
}

function makeAudio() {
  if (audio) return;
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;
  const context = new AudioContext();
  const master = context.createGain();
  const filter = context.createBiquadFilter();
  const oscillator = context.createOscillator();
  const undertone = context.createOscillator();
  const droneGain = context.createGain();
  const undertoneGain = context.createGain();
  const currentGain = context.createGain();
  const currentFilter = context.createBiquadFilter();
  const currentBuffer = context.createBuffer(1, context.sampleRate * 2, context.sampleRate);
  const currentNoise = context.createBufferSource();

  const noiseData = currentBuffer.getChannelData(0);
  for (let index = 0; index < noiseData.length; index += 1) noiseData[index] = Math.random() * 2 - 1;
  currentNoise.buffer = currentBuffer;
  currentNoise.loop = true;
  currentFilter.type = "lowpass";
  currentFilter.frequency.value = 540;
  currentGain.gain.value = .006;

  filter.type = "lowpass";
  filter.frequency.value = 1250;
  filter.Q.value = 1.2;
  master.gain.value = 0.055;
  oscillator.type = "sine";
  oscillator.frequency.value = 55;
  undertone.type = "triangle";
  undertone.frequency.value = 93;
  droneGain.gain.value = 0.46;
  undertoneGain.gain.value = 0.08;
  oscillator.connect(droneGain).connect(filter);
  undertone.connect(undertoneGain).connect(filter);
  currentNoise.connect(currentFilter).connect(currentGain).connect(filter);
  filter.connect(master).connect(context.destination);
  oscillator.start();
  undertone.start();
  currentNoise.start();
  audio = { context, master, filter, oscillator, undertone, droneGain, undertoneGain, currentGain, currentFilter };
}

function updateAudio() {
  if (!audio) return;
  const progress = state.depth / 1200;
  const now = audio.context.currentTime;
  const volume = state.muted ? 0 : state.reducedIntensity ? 0.024 : state.experienceMode === "explorer" ? 0.042 : 0.055;
  const lumenLift = state.equipment.lumen ? 145 : 0;
  const zone = getZone();
  audio.master.gain.setTargetAtTime(volume, now, 0.25);
  audio.filter.frequency.setTargetAtTime(1100 - progress * 800 + lumenLift, now, 0.35);
  audio.oscillator.frequency.setTargetAtTime(zone.audio.drone - (state.equipment.buoyancy ? 0 : progress * 4), now, 0.35);
  audio.undertone.frequency.setTargetAtTime(zone.audio.undertone, now, 0.35);
  audio.undertoneGain.gain.setTargetAtTime(0.04 + progress * (state.equipment.buoyancy ? .08 : .12), now, 0.3);
  audio.currentFilter.frequency.setTargetAtTime(470 - progress * 230, now, .35);
  audio.currentGain.gain.setTargetAtTime(state.muted ? 0 : (state.reducedIntensity ? .003 : zone.audio.current * (state.experienceMode === "explorer" ? .72 : 1)), now, .35);
}

function playPing() {
  if (!audio || state.muted) return;
  const now = audio.context.currentTime;
  const ping = audio.context.createOscillator();
  const gain = audio.context.createGain();
  ping.type = "sine";
  ping.frequency.setValueAtTime(780 - state.depth * 0.25, now);
  ping.frequency.exponentialRampToValueAtTime(220, now + 0.8);
  gain.gain.setValueAtTime(state.reducedIntensity ? 0.035 : state.experienceMode === "explorer" ? 0.058 : 0.08, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.9);
  ping.connect(gain).connect(audio.master);
  ping.start(now);
  ping.stop(now + 0.95);
}

function playWhaleClick() {
  if (!audio || state.muted || state.reducedIntensity) return;
  const now = audio.context.currentTime;
  [0, .32, .68].forEach((offset, index) => {
    const click = audio.context.createOscillator();
    const gain = audio.context.createGain();
    click.type = "sine";
    click.frequency.setValueAtTime(960 - index * 80, now + offset);
    click.frequency.exponentialRampToValueAtTime(240, now + offset + .1);
    gain.gain.setValueAtTime(.001, now + offset);
    gain.gain.exponentialRampToValueAtTime(.045, now + offset + .012);
    gain.gain.exponentialRampToValueAtTime(.001, now + offset + .14);
    click.connect(gain).connect(audio.master);
    click.start(now + offset);
    click.stop(now + offset + .16);
  });
}

function getStage() {
  if (state.returning) {
    return {
      label: "任务 05 / 返航与减压",
      title: "水面是一种方向，而不是逃离。",
      objective: "缓慢上浮，让声音与能见度按自己的节奏恢复。",
      caption: "返航 / 重新定位也是体验的一部分",
    };
  }
  return [...stages].reverse().find((stage) => state.depth >= stage.at) || stages[0];
}

function getZone() {
  return [...zoneProfiles].reverse().find((zone) => state.depth >= zone.at) || zoneProfiles[0];
}

function languageCopy() {
  return interfaceCopy[state.language] || interfaceCopy.en;
}

function immersiveLanguageCopy() {
  return immersiveCopy[state.language] || immersiveCopy.en;
}

function wearableLanguageCopy() {
  return wearableCopy[state.language] || wearableCopy.en;
}

function oceanLanguageCopy() {
  return oceanEducationCopy[state.language] || oceanEducationCopy.en;
}

function cleanupLanguageCopy() {
  return cleanupCopy[state.language] || cleanupCopy.en;
}

function cleanupRewardCode() {
  return `DEMO-${state.missionId.replace(/^AD-/, "").slice(-6)}`;
}

function renderCleanupGame() {
  const copy = cleanupLanguageCopy();
  const rewardThreshold = 80;
  const rewardProgress = Math.min(state.cleanupScore, rewardThreshold);
  elements.cleanupGame.classList.toggle("active", state.active && !state.returning && state.experienceMode === "explorer");
  elements.cleanupHudTitle.textContent = copy.title;
  elements.cleanupHint.textContent = copy.hint;
  elements.cleanupCountLabel.textContent = copy.count;
  elements.cleanupScoreLabel.textContent = copy.score;
  elements.cleanupSteps.setAttribute("aria-label", copy.stepsLabel);
  elements.cleanupStepFind.textContent = copy.stepFind;
  elements.cleanupStepCollect.textContent = copy.stepCollect;
  elements.cleanupStepScore.textContent = copy.stepScore;
  elements.cleanupRewardPrompt.textContent = copy.rewardPrompt;
  elements.cleanupRewardProgressText.textContent = `${rewardProgress} / ${rewardThreshold}${rewardProgress === rewardThreshold ? " ✓" : ""}`;
  elements.cleanupRewardProgress.setAttribute("aria-valuenow", String(rewardProgress));
  elements.cleanupRewardProgress.classList.toggle("complete", rewardProgress === rewardThreshold);
  elements.cleanupProgressFill.style.width = `${(rewardProgress / rewardThreshold) * 100}%`;
  elements.cleanupVenueNote.textContent = copy.venueNote;
  elements.cleanupObjects.setAttribute("aria-label", copy.layerLabel);
  elements.cleanupCount.textContent = `${String(state.cleanupCollected.size).padStart(2, "0")} / ${String(cleanupItems.length).padStart(2, "0")}`;
  elements.cleanupScore.textContent = String(state.cleanupScore).padStart(3, "0");
  const availableCleanupIds = [];
  elements.cleanupObjects.querySelectorAll("[data-cleanup-id]").forEach((button) => {
    const item = cleanupItems.find((entry) => entry.id === button.dataset.cleanupId);
    if (!item) return;
    const available = state.active && !state.returning && state.experienceMode === "explorer" && state.depth >= item.depth - 90 && state.depth <= item.depth + 150;
    button.classList.toggle("available", available && !state.cleanupCollected.has(item.id));
    button.classList.toggle("collected", state.cleanupCollected.has(item.id));
    button.disabled = !available || state.cleanupCollected.has(item.id);
    button.setAttribute("aria-label", state.language === "en" ? `Collect ${copy.kinds[item.kind]}, ${item.points} points` : `拾取${copy.kinds[item.kind]}，${item.points} 积分`);
    button.querySelector(".cleanup-item-label").textContent = copy.collectLabel;
    if (available && !state.cleanupCollected.has(item.id)) availableCleanupIds.push(item.id);
  });
  const nextLayoutSignature = `${window.innerWidth}x${window.innerHeight}|${availableCleanupIds.join(",")}|${elements.eventToast.classList.contains("show")}|${state.language}`;
  if (cleanupLayoutSignature !== nextLayoutSignature) {
    cleanupLayoutSignature = nextLayoutSignature;
    requestAnimationFrame(positionCleanupItems);
  }
}

function buildCleanupGame() {
  elements.cleanupObjects.replaceChildren();
  cleanupItems.forEach((item, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "cleanup-item";
    button.dataset.cleanupId = item.id;
    button.dataset.kind = item.kind;
    button.dataset.points = String(item.points);
    button.style.left = `${item.x}%`;
    button.style.top = `${item.y}%`;
    button.style.animationDelay = `${index * -.43}s`;
    button.innerHTML = '<span class="trash-shape" aria-hidden="true"></span><span class="cleanup-item-label" aria-hidden="true"></span>';
    button.addEventListener("click", () => collectCleanupItem(item));
    elements.cleanupObjects.append(button);
  });
  renderCleanupGame();
}

function collectCleanupItem(item) {
  const available = state.depth >= item.depth - 90 && state.depth <= item.depth + 150;
  if (!state.active || state.returning || state.experienceMode !== "explorer" || !available || state.cleanupCollected.has(item.id)) return;
  state.cleanupCollected.add(item.id);
  state.cleanupScore += item.points;
  const copy = cleanupLanguageCopy();
  showEvent(
    state.language === "en" ? `${copy.kinds[item.kind].toUpperCase()} COLLECTED · +${item.points}` : `已拾取${copy.kinds[item.kind]} · +${item.points}`,
    copy.lessons[item.kind],
    4200,
  );
  triggerHaptic([12, 24, 12]);
  renderCleanupGame();
}

function renderCleanupSummary() {
  const explorer = state.experienceMode === "explorer";
  elements.cleanupSummary.classList.toggle("hidden", !explorer);
  if (!explorer) return;
  const copy = cleanupLanguageCopy();
  const unlocked = state.cleanupScore >= 80;
  elements.summaryCleanupTitle.textContent = copy.summaryTitle;
  elements.summaryCleanupScore.textContent = state.language === "en"
    ? `${String(state.cleanupScore).padStart(3, "0")} POINTS · ${String(state.cleanupCollected.size).padStart(2, "0")} / 08 ITEMS`
    : `${String(state.cleanupScore).padStart(3, "0")} 积分 · 已拾取 ${String(state.cleanupCollected.size).padStart(2, "0")} / 08`;
  elements.summaryCleanupMessage.textContent = copy.summaryMessage;
  elements.cleanupRewardCard.classList.toggle("unlocked", unlocked);
  elements.cleanupRewardStatus.textContent = unlocked ? copy.rewardUnlocked : copy.rewardLocked;
  elements.cleanupRewardCode.textContent = unlocked ? cleanupRewardCode() : "DEMO —";
  elements.cleanupRewardNote.textContent = copy.rewardNote;
}

function localizedWearableZone(zone) {
  return zone[state.language] || zone.en;
}

function cardCopy(card) {
  return state.language === "en" ? englishCardCopy[card.id] : card;
}

function zoneCopy(zone) {
  return state.language === "en" ? { ...zone, ...zone.en } : zone;
}

function experienceLanguageCopy() {
  return productCopy[state.language] || productCopy.en;
}

function speciesProfileForKey(key) {
  return speciesProfiles.find((profile) => profile.key === key) || speciesProfiles[0];
}

function localizedSpeciesProfile(profile) {
  return { ...profile, ...(profile[state.language] || profile.en) };
}

function generateMissionId() {
  const now = new Date();
  const stamp = `${String(now.getFullYear()).slice(-2)}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}`;
  const suffix = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `AD-${stamp}-${suffix}`;
}

function renderExperienceMode() {
  const copy = experienceLanguageCopy();
  const explorer = state.experienceMode === "explorer";
  document.body.classList.toggle("explorer-mode", explorer);
  elements.experienceModeButton.textContent = explorer ? copy.modeButtonExplorer : copy.modeButtonResearch;
  elements.experienceModeButton.setAttribute("aria-pressed", String(explorer));
  elements.modePickerLabel.textContent = copy.modePicker;
  elements.explorerModeTitle.textContent = copy.explorerTitle;
  elements.explorerModeDescription.textContent = copy.explorerDescription;
  elements.researchModeTitle.textContent = copy.researchTitle;
  elements.researchModeDescription.textContent = copy.researchDescription;
  document.querySelectorAll("[data-mode]").forEach((button) => {
    const selected = button.dataset.mode === state.experienceMode;
    button.classList.toggle("selected", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  const telemetryLabels = document.querySelectorAll(".telemetry-label > span:first-child");
  telemetryLabels[0].textContent = explorer ? copy.explorerPressure : immersiveLanguageCopy().pressure;
  telemetryLabels[1].textContent = explorer ? copy.explorerOrientation : languageCopy().orientation;
  elements.adaptationLabel.textContent = explorer ? copy.explorerAdaptation : immersiveLanguageCopy().adaptation;
  renderCleanupGame();
}

function setExperienceMode(mode, announce = false) {
  if (!['explorer', 'research'].includes(mode)) return;
  state.experienceMode = mode;
  renderExperienceMode();
  requestAnimationFrame(positionStackLab);
  if (!elements.summaryScreen.classList.contains("hidden")) renderCleanupSummary();
  if (announce) {
    const english = state.language === "en";
    showEvent(
      english ? (mode === "explorer" ? "EXPLORER MODE ACTIVE" : "RESEARCH MODE ACTIVE") : (mode === "explorer" ? "儿童探索模式已开启" : "科考模式已开启"),
      english
        ? (mode === "explorer" ? "Guidance is larger and terminology is simplified. An optional, untimed plastic-collection activity is available during descent." : "Full instrument terms, scientific evidence and ecological context are visible; collection scoring is hidden.")
        : (mode === "explorer" ? "操作提示更醒目、术语更易懂；下潜中还会出现一个可跳过、无倒计时的塑料收集活动。" : "完整仪表术语、科学证据与生态背景现已显示；收集积分不会显示。"),
      4200,
    );
  }
}

function renderSpeciesCard() {
  const rawProfile = speciesProfileForKey(state.activeSpeciesKey);
  const profile = localizedSpeciesProfile(rawProfile);
  const copy = experienceLanguageCopy();
  const profileIndex = speciesProfiles.indexOf(rawProfile);
  elements.speciesCardKicker.textContent = `${copy.dossierKicker} / ${String(profileIndex + 1).padStart(2, "0")}`;
  elements.speciesCardTitle.textContent = profile.name;
  elements.speciesScientificName.textContent = rawProfile.scientific;
  elements.speciesVisual.dataset.species = rawProfile.key;
  elements.speciesVisual.querySelector(".specimen-silhouette").textContent = rawProfile.icon;
  elements.speciesScanStamp.textContent = state.scannedProfiles.has(rawProfile.key) ? copy.scanStamp : copy.visualStamp;
  elements.speciesDepthLabel.textContent = copy.depth;
  elements.speciesSizeLabel.textContent = copy.size;
  elements.speciesDietLabel.textContent = copy.diet;
  elements.speciesStatusLabel.textContent = copy.status;
  elements.speciesAdaptationLabel.textContent = copy.adaptation;
  elements.speciesEvidenceLabel.textContent = copy.evidence;
  elements.speciesDepth.textContent = profile.depth;
  elements.speciesSize.textContent = profile.size;
  elements.speciesDiet.textContent = profile.diet;
  elements.speciesStatus.textContent = profile.status;
  elements.speciesAdaptation.textContent = profile.adaptation;
  elements.speciesEvidence.textContent = profile.evidence;
  elements.speciesSourceLabel.textContent = copy.source;
  elements.speciesSourceName.textContent = rawProfile.sourceName;
  elements.speciesSourceNote.textContent = copy.sourceNote;
  elements.speciesSource.href = rawProfile.sourceUrl;
  elements.speciesCardClose.setAttribute("aria-label", copy.dossierClose);
  elements.speciesCardNav.setAttribute("aria-label", copy.nav);
  elements.speciesCardNav.replaceChildren();
  speciesProfiles.forEach((item, index) => {
    const itemCopy = localizedSpeciesProfile(item);
    const unlocked = state.unlockedProfiles.has(item.key);
    const button = document.createElement("button");
    button.type = "button";
    button.className = `${item.key === rawProfile.key ? "active " : ""}${unlocked ? "" : "locked"}`.trim();
    button.disabled = !unlocked;
    button.textContent = unlocked ? `${String(index + 1).padStart(2, "0")} · ${itemCopy.name}` : `${String(index + 1).padStart(2, "0")} · ${copy.locked}`;
    button.addEventListener("click", () => {
      state.activeSpeciesKey = item.key;
      renderSpeciesCard();
    });
    elements.speciesCardNav.append(button);
  });
}

function openSpeciesCard(key = getZone().key) {
  if (!state.unlockedProfiles.has(key)) key = "sunlit";
  state.activeSpeciesKey = key;
  state.speciesCardOpen = true;
  renderSpeciesCard();
  elements.speciesCardScreen.classList.remove("hidden");
  elements.openSpeciesCardButton.classList.remove("new-dossier");
  requestAnimationFrame(() => elements.speciesCardClose.focus());
}

function closeSpeciesCard() {
  if (!state.speciesCardOpen) return;
  state.speciesCardOpen = false;
  elements.speciesCardScreen.classList.add("hidden");
  elements.openSpeciesCardButton.focus();
}

function unlockSpeciesProfile(key, scanned = false) {
  const isNew = !state.unlockedProfiles.has(key);
  state.unlockedProfiles.add(key);
  if (scanned) state.scannedProfiles.add(key);
  state.activeSpeciesKey = key;
  if (isNew || scanned) {
    elements.openSpeciesCardButton.classList.add("new-dossier");
    elements.openSpeciesCardButton.textContent = experienceLanguageCopy().guideNew;
  }
  return isNew;
}

function renderProductControls() {
  const copy = experienceLanguageCopy();
  elements.openSpeciesCardButton.innerHTML = `${copy.guideButton} <span>↗</span>`;
  elements.saveReportLabel.textContent = copy.saveReport;
  elements.summaryMissionIdLabel.textContent = copy.missionId;
  elements.summaryMissionId.textContent = state.missionId;
  elements.reportPrivacy.textContent = copy.reportPrivacy;
  renderExperienceMode();
  if (state.speciesCardOpen) renderSpeciesCard();
}

function renderControlLabels() {
  const english = state.language === "en";
  elements.soundButton.innerHTML = `<span aria-hidden="true">${state.muted ? "○" : "◉"}</span> ${english ? `Sound ${state.muted ? "off" : "on"}` : `声音${state.muted ? "关闭" : "开启"}`}`;
  elements.intensityButton.textContent = english
    ? (state.reducedIntensity ? "Standard intensity" : "Reduce intensity")
    : (state.reducedIntensity ? "恢复标准强度" : "降低强度");
}

function renderImmersiveControls() {
  const copy = immersiveLanguageCopy();
  const wearable = wearableLanguageCopy();
  elements.vrButton.textContent = xrSession ? copy.vrActive : (xrSupported ? copy.vrEnter : copy.vrPreview);
  elements.vrButton.setAttribute("aria-pressed", String(Boolean(xrSession)));
  elements.wearableSystemButton.textContent = wearable.open;
  elements.deviceBridgeButton.textContent = wearableWriter
    ? copy.wearableConnected
    : ("serial" in navigator ? copy.wearableConnect : copy.wearableUnavailable);
  elements.deviceBridgeButton.setAttribute("aria-pressed", String(Boolean(wearableWriter)));
  elements.wearableLabConnectButton.textContent = wearableWriter
    ? wearable.labConnected
    : ("serial" in navigator ? wearable.labConnect : wearable.labUnavailable);
  elements.wearableLabConnectButton.disabled = !("serial" in navigator) && !wearableWriter;
  elements.previewEnterXRButton.textContent = xrSupported ? copy.previewEnter : copy.previewUnavailable;
  elements.previewEnterXRButton.disabled = !xrSupported;
  elements.previewHeadsetStatus.textContent = xrSupported ? copy.previewHeadsetReady : copy.previewHeadsetOffline;
}

function renderPreviewCopy() {
  const copy = immersiveLanguageCopy();
  const english = state.language === "en";
  elements.vrPreviewKicker.textContent = copy.previewKicker;
  elements.vrPreviewTitle.textContent = copy.previewTitle;
  elements.previewOpenButton.innerHTML = `${copy.previewOpen} <span>◎</span>`;
  elements.previewModeLabel.textContent = copy.previewMode;
  elements.previewHeadsetLabel.textContent = copy.previewHeadsetLabel;
  elements.previewTrackingLabel.textContent = copy.previewTrackingLabel;
  elements.previewTrackingStatus.textContent = copy.previewTracking;
  elements.previewControllerLabel.textContent = copy.previewControllerLabel;
  elements.previewControllerStatus.textContent = copy.previewController;
  elements.previewHapticLabel.textContent = copy.previewHapticLabel;
  elements.previewHapticStatus.textContent = copy.previewHaptic;
  elements.previewDepthLabel.textContent = copy.previewDepth;
  elements.previewSonarButton.innerHTML = `${copy.previewSonar} <span>SPACE / TRIGGER</span>`;
  elements.previewDisclaimer.textContent = copy.previewDisclaimer;
  elements.vrPreviewClose.setAttribute("aria-label", copy.previewClose);
  elements.vrPreviewViewport.setAttribute("aria-label", english ? "Interactive desktop preview of the VR descent" : "VR 下潜交互式桌面预览");
  vrPreviewCanvas.setAttribute("aria-label", english ? "First-person deep-sea preview canvas" : "第一人称深海预览画面");
  renderImmersiveControls();
}

function renderWearableSystemCopy() {
  const copy = wearableLanguageCopy();
  document.querySelectorAll("[data-wearable-copy]").forEach((node) => {
    const value = copy[node.dataset.wearableCopy];
    if (value) node.textContent = value;
  });
  elements.wearableSystemClose.setAttribute("aria-label", copy.close);
  elements.wearableSystemScreen.setAttribute("aria-label", copy.title);
  elements.wearableTabs.setAttribute("aria-label", state.language === "en" ? "Wearable system sections" : "穿戴系统页面分区");
  elements.wearableZoneButtons.setAttribute("aria-label", state.language === "en" ? "Wearable feedback regions" : "穿戴设备身体反馈区域");
  elements.wearableFrontLabel.textContent = copy.front;
  elements.wearableBackLabel.textContent = copy.back;
  elements.wearableSystemOpenButton.innerHTML = `${copy.open} <span>⌁</span>`;
  renderWearableZoneButtons();
  renderWearableZone(activeWearableZone);
  renderWearableLab();
  renderImmersiveControls();
}

function renderWearableZoneButtons() {
  elements.wearableZoneButtons.replaceChildren();
  wearableZones.forEach((zone, index) => {
    const zoneCopy = localizedWearableZone(zone);
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.wearableZone = zone.key;
    button.classList.toggle("active", zone.key === activeWearableZone);
    button.innerHTML = `<span>${String(index + 1).padStart(2, "0")}</span><b>${zoneCopy.name}</b>`;
    button.addEventListener("click", () => renderWearableZone(zone.key));
    elements.wearableZoneButtons.append(button);
  });
}

function renderWearableZone(zoneKey) {
  const zoneIndex = Math.max(0, wearableZones.findIndex((zone) => zone.key === zoneKey));
  const zone = wearableZones[zoneIndex];
  const copy = localizedWearableZone(zone);
  activeWearableZone = zone.key;
  elements.wearableZoneNumber.textContent = `${String(zoneIndex + 1).padStart(2, "0")} / ${String(wearableZones.length).padStart(2, "0")}`;
  elements.wearableZoneType.textContent = copy.type;
  elements.wearableZoneTitle.textContent = copy.name;
  elements.wearableZoneSummary.textContent = copy.summary;
  elements.wearableZoneActuator.textContent = copy.actuator;
  elements.wearableZoneMapping.textContent = copy.mapping;
  elements.wearableZoneSafety.textContent = copy.safety;
  document.querySelectorAll("[data-wearable-zone]").forEach((button) => button.classList.toggle("active", button.dataset.wearableZone === zone.key));
  document.querySelectorAll("[data-zone-visual]").forEach((shape) => shape.classList.toggle("active", shape.dataset.zoneVisual === zone.key));
  document.querySelectorAll("[data-zone-marker]").forEach((marker) => marker.classList.toggle("active", marker.dataset.zoneMarker === zone.key));
}

function wearableCurrentCopy(current) {
  const english = state.language === "en";
  return {
    still: english ? { title: "STILL", detail: "No directional wave; depth envelope remains available" } : { title: "静水", detail: "不触发方向波；仍保留深度压力包络" },
    port: english ? { title: "PORT → STARBOARD", detail: "Left-to-right dorsal and limb sequence" } : { title: "左侧 → 右侧", detail: "背部与四肢由左向右依次响应" },
    starboard: english ? { title: "STARBOARD → PORT", detail: "Right-to-left dorsal and limb sequence" } : { title: "右侧 → 左侧", detail: "背部与四肢由右向左依次响应" },
    upwelling: english ? { title: "UPWELLING", detail: "Lower-leg to shoulder rising sequence" } : { title: "上升流", detail: "由小腿向肩部上行的反馈序列" },
  }[current];
}

function wearableEventCopy(event) {
  const english = state.language === "en";
  return {
    ready: english ? { title: "READY", detail: "Choose an event to inspect its tactile signature" } : { title: "待命", detail: "选择一个事件查看其触觉特征" },
    sonar: english ? { title: "SONAR PULSE", detail: "Two short palm pulses travel outward with the acoustic echo" } : { title: "声呐脉冲", detail: "两次手掌短促脉冲随声学回声向外扩散" },
    module: english ? { title: "MODULE LOCK", detail: "One firm wrist confirmation only after a valid placement" } : { title: "模块锁定", detail: "仅在模块正确安装后给予一次明确手腕确认" },
    threshold: english ? { title: "HABITAT THRESHOLD", detail: "A brief downward back wave marks the environmental transition" } : { title: "生境边界", detail: "短暂向下的背部触觉波标记环境转换" },
    fragile: english ? { title: "HAPTIC SILENCE", detail: "Reward-like pulses are removed to encourage slower observation" } : { title: "触觉留白", detail: "取消奖励式脉冲，鼓励放慢速度进行观察" },
  }[event];
}

function renderWearableLab() {
  const depth = Number(elements.wearableDepthSlider.value);
  const resistance = Number(elements.wearableResistanceSlider.value);
  const depthEnvelope = Math.round(Math.pow(depth / 1120, .74) * 72);
  const currentCopy = wearableCurrentCopy(wearableCurrent);
  const eventCopy = wearableEventCopy(wearableLastEvent);
  const english = state.language === "en";
  elements.wearableDepthOutput.textContent = `${String(depth).padStart(4, "0")} M`;
  elements.wearableResistanceOutput.textContent = `${resistance}%`;
  elements.wearableOutputDepth.textContent = `${depthEnvelope}%`;
  elements.wearableOutputDepthText.textContent = english ? "Shoulder + lateral torso · slow ramp" : "肩部 + 躯干侧面 · 缓慢渐变";
  elements.wearableOutputCurrent.textContent = currentCopy.title;
  elements.wearableOutputCurrentText.textContent = currentCopy.detail;
  elements.wearableOutputResistance.textContent = `${resistance}%`;
  elements.wearableOutputResistanceText.textContent = english ? "Movement-gated arm + leg counterforce" : "动作触发的手臂 + 腿部反向作用力";
  elements.wearableOutputEvent.textContent = eventCopy.title;
  elements.wearableOutputEventText.textContent = eventCopy.detail;
  const body = elements.wearableLiveOutput.querySelector(".lab-body-mini");
  body.style.setProperty("--depth-level", String(depthEnvelope / 100));
  body.style.setProperty("--resistance-level", String(resistance / 100));
  body.classList.remove("current-still", "current-port", "current-starboard", "current-upwelling");
  body.classList.add(`current-${wearableCurrent}`);
  document.querySelectorAll("[data-current]").forEach((button) => button.classList.toggle("active", button.dataset.current === wearableCurrent));
  const wearable = wearableLanguageCopy();
  elements.wearableDemoButton.textContent = wearableDemoFrame ? wearable.demoStop : wearable.demoStart;
}

function triggerWearableLabEvent(event) {
  wearableLastEvent = event;
  document.querySelectorAll("[data-wearable-event]").forEach((button) => button.classList.toggle("active", button.dataset.wearableEvent === event));
  const body = elements.wearableLiveOutput.querySelector(".lab-body-mini");
  body.classList.remove("event-pulse");
  void body.offsetWidth;
  body.classList.add("event-pulse");
  if (event !== "fragile") triggerHaptic(state.reducedIntensity ? [18, 30, 18] : [30, 42, 30]);
  renderWearableLab();
}

function runWearableDemo() {
  if (wearableDemoFrame) {
    cancelAnimationFrame(wearableDemoFrame);
    wearableDemoFrame = 0;
    renderWearableLab();
    return;
  }
  const startedAt = performance.now();
  const duration = 12000;
  const step = (now) => {
    const progress = Math.min(1, (now - startedAt) / duration);
    elements.wearableDepthSlider.value = String(Math.round(progress * 112) * 10);
    elements.wearableResistanceSlider.value = String(Math.round((20 + progress * 45) / 5) * 5);
    wearableCurrent = progress < .3 ? "still" : progress < .64 ? "port" : "upwelling";
    if (progress > .31 && wearableLastEvent === "ready") triggerWearableLabEvent("threshold");
    if (progress > .7 && wearableLastEvent === "threshold") triggerWearableLabEvent("sonar");
    renderWearableLab();
    if (progress < 1) wearableDemoFrame = requestAnimationFrame(step);
    else {
      wearableDemoFrame = 0;
      renderWearableLab();
    }
  };
  wearableLastEvent = "ready";
  wearableDemoFrame = requestAnimationFrame(step);
  renderWearableLab();
}

function openWearableSystem() {
  if (previewOpen) closeVRPreview();
  if (state.speciesCardOpen) closeSpeciesCard();
  wearableSystemOpen = true;
  renderWearableSystemCopy();
  elements.wearableSystemScreen.classList.remove("hidden");
  requestAnimationFrame(() => elements.wearableSystemClose.focus());
}

function renderOceanEducationCopy() {
  const copy = oceanLanguageCopy();
  elements.oceanEducationButton.textContent = copy.button;
  elements.oceanEducationOpenButton.innerHTML = `${copy.openButton} <span>≈</span>`;
  elements.oceanEducationSummaryButton.querySelector("b").textContent = copy.openButton;
  elements.oceanEducationClose.setAttribute("aria-label", copy.close);
  elements.educationSensorKicker.textContent = copy.sensorKicker;
  elements.educationSensorMetric.textContent = state.depth <= 200 ? copy.sensorMetric : copy.sensorDeepMetric;
  elements.educationSensorAction.innerHTML = `${copy.sensorAction} <i aria-hidden="true">→</i>`;
  elements.educationSensorButton.setAttribute("aria-label", `${copy.sensorKicker}。${copy.sensorMetric}。${copy.sensorAction}`);
  elements.oceanEducationScreen.querySelectorAll("[data-ocean-copy]").forEach((element) => {
    const value = copy[element.dataset.oceanCopy];
    if (value) element.textContent = value;
  });
}

function openOceanEducation(target = "overview") {
  if (previewOpen) closeVRPreview();
  if (wearableSystemOpen) closeWearableSystem();
  if (state.speciesCardOpen) closeSpeciesCard();
  oceanEducationReturnFocus = document.activeElement;
  oceanEducationOpen = true;
  renderOceanEducationCopy();
  elements.oceanEducationScreen.classList.remove("hidden");
  elements.acidificationEducationCard.classList.toggle("education-focus", target === "acidification");
  requestAnimationFrame(() => {
    if (target === "acidification") {
      elements.acidificationEducationCard.scrollIntoView({ block: "start", behavior: state.reducedIntensity ? "auto" : "smooth" });
    }
    window.setTimeout(() => elements.oceanEducationClose.focus({ preventScroll: true }), 0);
  });
}

function closeOceanEducation() {
  if (!oceanEducationOpen) return;
  oceanEducationOpen = false;
  elements.oceanEducationScreen.classList.add("hidden");
  elements.acidificationEducationCard.classList.remove("education-focus");
  const returnFocus = oceanEducationReturnFocus?.isConnected ? oceanEducationReturnFocus : elements.oceanEducationButton;
  oceanEducationReturnFocus = null;
  returnFocus.focus();
}

function closeWearableSystem() {
  if (!wearableSystemOpen) return;
  wearableSystemOpen = false;
  if (wearableDemoFrame) cancelAnimationFrame(wearableDemoFrame);
  wearableDemoFrame = 0;
  elements.wearableSystemScreen.classList.add("hidden");
  elements.wearableSystemButton.focus();
}

function renderDeckToggleLabel() {
  const copy = languageCopy();
  const collapsed = elements.stackLab.classList.contains("deck-collapsed");
  elements.deckToggle.textContent = collapsed ? copy.expandDeck : copy.collapseDeck;
  elements.deckToggle.setAttribute("aria-expanded", String(!collapsed));
}

function positionExplorerPanels() {
  if (!elements.cleanupHud || !elements.speciesGuide || !elements.telemetry || !elements.fieldLog || !elements.depthTrack) return;
  if (!state.active) {
    elements.speciesGuide.style.removeProperty("--explorer-guide-top");
    elements.speciesGuide.style.removeProperty("--explorer-guide-max-height");
    elements.eventToast.style.removeProperty("--explorer-toast-top");
    elements.fieldLog.style.removeProperty("--right-log-top");
    elements.fieldLog.style.removeProperty("--right-log-bottom");
    elements.fieldLog.style.removeProperty("--right-log-max-height");
    return;
  }

  const trackRect = elements.depthTrack.getBoundingClientRect();
  if (state.experienceMode === "explorer" && !state.returning) {
    const hudRect = elements.cleanupHud.getBoundingClientRect();
    const toastVisible = elements.eventToast.classList.contains("show");
    const toastTop = Math.ceil(hudRect.bottom + 7);
    elements.eventToast.style.setProperty("--explorer-toast-top", `${toastTop}px`);
    const toastHeight = toastVisible ? Math.ceil(elements.eventToast.getBoundingClientRect().height + 7) : 0;
    const guideTop = Math.ceil(hudRect.bottom + 9 + toastHeight);
    const guideHeight = Math.max(96, Math.floor(trackRect.top - guideTop - 14));
    elements.speciesGuide.style.setProperty("--explorer-guide-top", `${guideTop}px`);
    elements.speciesGuide.style.setProperty("--explorer-guide-max-height", `${guideHeight}px`);
  } else {
    elements.speciesGuide.style.removeProperty("--explorer-guide-top");
    elements.speciesGuide.style.removeProperty("--explorer-guide-max-height");
    elements.eventToast.style.removeProperty("--explorer-toast-top");
  }

  const telemetryRect = elements.telemetry.getBoundingClientRect();
  const logTop = Math.ceil(telemetryRect.bottom - 1);
  const logHeight = Math.max(0, Math.floor(trackRect.top - logTop - 12));
  elements.fieldLog.style.setProperty("--right-log-top", `${logTop}px`);
  elements.fieldLog.style.setProperty("--right-log-bottom", "auto");
  elements.fieldLog.style.setProperty("--right-log-max-height", `${logHeight}px`);
  requestAnimationFrame(positionCleanupItems);
}

function positionCleanupItems() {
  if (!state.active || state.returning || state.experienceMode !== "explorer" || !elements.cleanupObjects || !elements.sonarArea) return;
  const shell = document.querySelector(".experience-shell");
  if (!shell) return;
  const shellRect = shell.getBoundingClientRect();
  const trackRect = elements.depthTrack.getBoundingClientRect();
  const topbarRect = elements.topbar.getBoundingClientRect();
  const footprintWidth = 96;
  const footprintHeight = 102;
  const padding = 10;
  const availableButtons = Array.from(elements.cleanupObjects.querySelectorAll(".cleanup-item.available:not(.collected)"));
  if (!availableButtons.length) return;

  const visibleObstacle = (element) => {
    if (!element) return null;
    if (element === elements.eventToast && !element.classList.contains("show")) return null;
    const style = getComputedStyle(element);
    if (style.display === "none" || style.visibility === "hidden") return null;
    const rect = element.getBoundingClientRect();
    if (!rect.width || !rect.height) return null;
    return {
      left: rect.left - shellRect.left - padding,
      right: rect.right - shellRect.left + padding,
      top: rect.top - shellRect.top - padding,
      bottom: rect.bottom - shellRect.top + padding,
    };
  };
  const obstacles = [
    elements.missionPanel,
    elements.stackLab,
    elements.cleanupHud,
    elements.eventToast,
    elements.speciesGuide,
    elements.telemetry,
    elements.fieldLog,
    elements.sonarArea,
  ].map(visibleObstacle).filter(Boolean);
  const intersects = (first, second) => first.left < second.right && first.right > second.left && first.top < second.bottom && first.bottom > second.top;
  const minTop = Math.max(78, Math.ceil(topbarRect.bottom - shellRect.top + 8));
  const maxBottom = Math.floor(trackRect.top - shellRect.top - 8);
  const candidates = [];
  for (let top = minTop; top <= maxBottom - footprintHeight; top += 36) {
    for (let left = 24; left <= shellRect.width - footprintWidth - 24; left += 54) {
      const footprint = { left, right: left + footprintWidth, top, bottom: top + footprintHeight };
      if (!obstacles.some((obstacle) => intersects(footprint, obstacle))) candidates.push(footprint);
    }
  }
  const sonarRect = elements.sonarArea.getBoundingClientRect();
  const sonarLeft = sonarRect.left - shellRect.left;
  const sonarRight = sonarRect.right - shellRect.left;
  const sonarTop = sonarRect.top - shellRect.top;
  const sonarWidth = sonarRect.width;
  const guideRect = elements.speciesGuide.getBoundingClientRect();
  const sonarMiddleY = sonarTop + sonarRect.height * .46;
  const upperSonarY = ((guideRect.bottom - shellRect.top + padding) + (sonarTop - padding)) / 2;
  const lowerOpenY = maxBottom - footprintHeight * .52;
  const targetAnchors = [
    { x: sonarLeft + sonarWidth * .27, y: upperSonarY },
    { x: sonarRight + footprintWidth * .72, y: sonarMiddleY },
    { x: sonarRight - sonarWidth * .2, y: upperSonarY },
    { x: sonarRight + footprintWidth * .8, y: upperSonarY },
    { x: sonarLeft + sonarWidth * .43, y: upperSonarY },
    { x: sonarRight + footprintWidth * 1.12, y: lowerOpenY },
    { x: sonarRight - sonarWidth * .32, y: upperSonarY },
    { x: sonarRight + footprintWidth * .78, y: sonarMiddleY - footprintHeight * .62 },
  ];
  targetAnchors.forEach((target) => {
    const left = Math.max(24, Math.min(shellRect.width - footprintWidth - 24, Math.round(target.x - footprintWidth / 2)));
    const top = Math.max(minTop, Math.min(maxBottom - footprintHeight, Math.round(target.y - footprintHeight / 2)));
    const footprint = { left, right: left + footprintWidth, top, bottom: top + footprintHeight };
    if (!obstacles.some((obstacle) => intersects(footprint, obstacle))) candidates.push(footprint);
  });
  const corridorLeft = Math.max(24, sonarLeft - footprintWidth * .35);
  const corridorRight = Math.min(shellRect.width - 24, sonarRight + footprintWidth * 1.9);
  const centralCandidates = candidates.filter((candidate) => {
    const centerX = candidate.left + footprintWidth / 2;
    return centerX >= corridorLeft && centerX <= corridorRight;
  });

  const used = [];
  availableButtons.forEach((button) => {
    const itemIndex = Math.max(0, cleanupItems.findIndex((item) => item.id === button.dataset.cleanupId));
    const target = targetAnchors[itemIndex % targetAnchors.length];
    const candidatePool = centralCandidates.length ? centralCandidates : candidates;
    const orderedCandidates = candidatePool
      .filter((candidate) => !used.some((occupied) => intersects(candidate, occupied)))
      .sort((first, second) => {
        const firstDistance = Math.abs(first.left + footprintWidth / 2 - target.x) + Math.abs(first.top + footprintHeight / 2 - target.y) * .72;
        const secondDistance = Math.abs(second.left + footprintWidth / 2 - target.x) + Math.abs(second.top + footprintHeight / 2 - target.y) * .72;
        return firstDistance - secondDistance;
      });
    const chosen = orderedCandidates[0] || candidatePool[itemIndex % Math.max(1, candidatePool.length)];
    if (!chosen) return;
    used.push(chosen);
    button.style.left = `${chosen.left + (footprintWidth - button.offsetWidth) / 2}px`;
    button.style.top = `${chosen.top + 8}px`;
  });
}

function positionStackLab() {
  const shell = document.querySelector(".experience-shell");
  if (!shell || !elements.missionPanel || !elements.depthTrack) return;
  const shellRect = shell.getBoundingClientRect();
  const trackRect = elements.depthTrack.getBoundingClientRect();
  const trackClearance = Math.ceil(shellRect.bottom - trackRect.top + 16);
  const collapsed = elements.stackLab.classList.contains("deck-collapsed");
  if (collapsed) {
    elements.stackLab.style.removeProperty("top");
    elements.stackLab.style.bottom = `${trackClearance}px`;
    positionExplorerPanels();
    return;
  }

  const missionRect = elements.missionPanel.getBoundingClientRect();
  const consoleTop = Math.ceil(missionRect.bottom - shellRect.top);
  elements.stackLab.style.top = `${consoleTop}px`;
  elements.stackLab.style.bottom = `${trackClearance}px`;
  positionExplorerPanels();
}

function applyLanguage() {
  const copy = languageCopy();
  const immersive = immersiveLanguageCopy();
  const english = state.language === "en";
  document.documentElement.lang = state.language;
  document.title = copy.pageTitle;
  document.querySelector(".language-control > span").textContent = copy.language;
  elements.languageSelect.value = state.language;
  elements.languageSelect.setAttribute("aria-label", state.language === "en" ? "Select language" : "选择语言");
  elements.missionPanel.setAttribute("aria-label", english ? "Mission guidance" : "任务信息");
  document.querySelector(".telemetry").setAttribute("aria-label", english ? "Submersible status" : "潜航器状态");
  document.querySelector(".field-log").setAttribute("aria-label", english ? "Habitat field log" : "生境观察日志");
  elements.stackLab.setAttribute("aria-label", english ? "Submersible module console" : "潜航器模块控制台");
  document.querySelector(".stack-board").setAttribute("aria-label", english ? "Equipment stack targets" : "设备模块安装槽");
  elements.cardHand.setAttribute("aria-label", english ? "Available field cards" : "可用观察模块");
  document.querySelector(".sonar-area").setAttribute("aria-label", english ? "Sonar and navigation controls" : "声呐与航行控制");
  elements.depthTrack.setAttribute("aria-label", english ? "Descent progress" : "下潜进度");
  elements.exhibitRouteDots.setAttribute("aria-label", english ? "Aquarium exhibit route progress" : "海洋馆展区路线进度");
  if (!elements.eventToast.classList.contains("show")) {
    elements.eventKicker.textContent = english ? "MISSION CUE" : "任务提示";
    elements.eventText.textContent = english ? "A faint route marker appears below." : "下方出现微弱的路线标记。";
  }
  elements.brandTitle.innerHTML = copy.title;
  document.querySelector(".brand-lockup .eyebrow").textContent = copy.brand;
  renderImmersiveControls();
  elements.exitButton.textContent = copy.exit;
  document.querySelector(".depth-readout > span").textContent = copy.depth;
  document.querySelectorAll(".telemetry-label > span:first-child")[0].textContent = immersive.pressure;
  document.querySelectorAll(".telemetry-label > span:first-child")[1].textContent = copy.orientation;
  elements.pressureSafetyNote.setAttribute("aria-label", copy.pressureSafetyLabel);
  elements.pressureSafetyLabel.textContent = copy.pressureSafetyLabel;
  elements.pressureSafetyText.textContent = copy.pressureSafety;
  elements.stabilizeButton.innerHTML = state.language === "en" ? "<span>HOLD</span> CALIBRATE <small>SHIFT</small>" : "<span>长按</span> 校准方向 <small>SHIFT</small>";
  document.querySelector(".zone-readout > span").textContent = copy.zone;
  document.querySelector(".safety-copy").textContent = state.language === "en" ? "You can lower intensity or end the mission at any time." : "可随时降低感官强度或结束任务。";
  document.querySelector(".field-log .panel-label").textContent = copy.fieldLog;
  document.querySelector(".field-log-copy").textContent = copy.fieldCopy;
  document.querySelector(".stack-lab .panel-label").textContent = copy.console;
  document.querySelector("#stackHint").textContent = copy.hint;
  document.querySelectorAll(".stack-target b").forEach((target, index) => { target.textContent = copy.targetNames[index]; });
  document.querySelector(".scan-control > span:not(.scan-rings)").innerHTML = copy.scan;
  document.querySelector(".control-hint").innerHTML = copy.controls;
  elements.oceanDepthContext.setAttribute("aria-label", copy.depthContextLabel);
  elements.oceanDepthContextLabel.textContent = copy.depthContextLabel;
  elements.oceanDepthContextText.textContent = copy.depthContext;
  elements.oceanDepthZones.innerHTML = copy.depthZones.map((zone) => `<li>${zone}</li>`).join("");
  document.querySelector("#startScreen .eyebrow").textContent = copy.startTag;
  document.querySelector("#startTitle").textContent = copy.startTitle;
  document.querySelector("#startTitle + p").textContent = copy.startBody;
  document.querySelectorAll(".start-grid p").forEach((item, index) => { item.innerHTML = `<b>${copy.startGrid[index][0]}</b><span>${copy.startGrid[index][1]}</span>`; });
  document.querySelector(".vr-brief > span").textContent = immersive.vrTag;
  document.querySelector(".vr-brief p").textContent = immersive.vrBody;
  elements.startButton.innerHTML = `${copy.startButton} <span>→</span>`;
  document.querySelector(".consent-note").textContent = copy.consent;
  elements.choiceTag.textContent = copy.choiceTag;
  elements.choiceTitle.textContent = copy.choiceTitle;
  elements.choiceBody.textContent = copy.choiceBody;
  elements.choiceRecord.textContent = copy.choiceRecord;
  elements.choiceRecover.textContent = copy.choiceRecover;
  elements.summaryTag.textContent = copy.summaryTag;
  [elements.summaryDepthLabel, elements.summaryScansLabel, elements.summarySpeciesLabel, elements.summaryChoiceLabel]
    .forEach((label, index) => { label.textContent = copy.summaryLabels[index]; });
  elements.summaryReflection.textContent = copy.reflection;
  elements.restartLabel.textContent = copy.restart;
  renderControlLabels();
  renderPreviewCopy();
  renderProductControls();
  renderDeckToggleLabel();
  renderCards();
  renderWearableSystemCopy();
  renderOceanEducationCopy();
  renderCleanupGame();
  if (!elements.summaryScreen.classList.contains("hidden")) renderCleanupSummary();
  elements.cardReading.textContent = cardReadingCopy();
  updateFieldLog();
  updateInterface();
  requestAnimationFrame(positionStackLab);
}

function updateZoneInterface() {
  const zone = zoneCopy(getZone());
  const zoneIndex = zoneProfiles.findIndex((profile) => profile.key === getZone().key);
  const immersive = immersiveLanguageCopy();
  elements.zoneName.textContent = zone.name;
  elements.zoneAnimal.textContent = zone.animal;
  elements.exhibitStopLabel.textContent = immersive.exhibitStop;
  elements.exhibitStopValue.textContent = `${String(zoneIndex + 1).padStart(2, "0")} / 04`;
  elements.exhibitStopName.textContent = zone.stop;
  elements.adaptationLabel.textContent = state.experienceMode === "explorer" ? experienceLanguageCopy().explorerAdaptation : immersive.adaptation;
  elements.evidenceLabel.textContent = immersive.evidence;
  elements.zoneAdaptation.textContent = zone.adaptation;
  elements.zoneEvidence.textContent = zone.evidence;
  Array.from(elements.exhibitRouteDots.children).forEach((dot, index) => {
    dot.classList.toggle("active", index === zoneIndex);
    dot.classList.toggle("visited", index < zoneIndex || state.visitedZones.has(zoneProfiles[index].key));
  });
  elements.zoneSpeciesLabel.textContent = languageCopy().speciesGuide;
  elements.zoneSpeciesCount.textContent = String(zone.species.length).padStart(2, "0");
  elements.zoneSpecies.innerHTML = zone.species.map((species) => `<li>${species}</li>`).join("");
  elements.zoneCue.textContent = zone.cue;
}

function updateZoneExperience() {
  const zone = getZone();
  if (state.activeZone === zone.key && state.visitedZones.has(zone.key)) return;
  state.activeZone = zone.key;
  if (state.visitedZones.has(zone.key)) return;
  state.visitedZones.add(zone.key);
  unlockSpeciesProfile(zone.key, false);
  registerZoneObservation(zone);
  const localizedZone = zoneCopy(zone);
  showEvent(state.language === "en" ? `ENTERING ${localizedZone.name}` : `抵达${localizedZone.name}`, localizedZone.event, 4800);
  if (zone.key === "deep") playWhaleClick();
  triggerHaptic(zone.key === "midnight" ? [18, 34, 20, 34, 18] : [16, 28, 18]);
  sendWearableEvent("habitat-transition", zone.key === "midnight" ? .7 : .46);
}

function getPreviewZone() {
  return [...zoneProfiles].reverse().find((zone) => previewDepth >= zone.at) || zoneProfiles[0];
}

function resizeVRPreviewCanvas() {
  const rect = elements.vrPreviewViewport.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  vrPreviewCanvas.width = Math.floor(rect.width * ratio);
  vrPreviewCanvas.height = Math.floor(rect.height * ratio);
  vrPreviewCanvas.style.width = `${rect.width}px`;
  vrPreviewCanvas.style.height = `${rect.height}px`;
  previewCtx.setTransform(ratio, 0, 0, ratio, 0, 0);
}

function drawPreviewFishShape(context, x, y, length, colour, direction = 1) {
  context.save();
  context.translate(x, y);
  context.scale(direction, 1);
  context.fillStyle = colour;
  context.beginPath();
  context.ellipse(0, 0, length, length * .34, 0, 0, Math.PI * 2);
  context.fill();
  context.beginPath();
  context.moveTo(-length * .82, 0);
  context.lineTo(-length * 1.35, -length * .48);
  context.lineTo(-length * 1.2, 0);
  context.lineTo(-length * 1.35, length * .48);
  context.closePath();
  context.fill();
  context.restore();
}

function drawPreviewSunlit(context, w, h, time, offsetX, offsetY) {
  const whaleX = ((time * .018) % (w + 360)) - 180 + offsetX * .45;
  const whaleY = h * .43 + Math.sin(time * .0006) * 16 + offsetY * .35;
  context.save();
  context.translate(whaleX, whaleY);
  context.fillStyle = "rgba(62, 126, 150, .9)";
  context.strokeStyle = "rgba(194, 242, 242, .72)";
  context.lineWidth = 1.2;
  context.beginPath(); context.ellipse(0, 0, 128, 37, -.03, 0, Math.PI * 2); context.fill(); context.stroke();
  context.beginPath(); context.moveTo(-116, 0); context.lineTo(-166, -42); context.lineTo(-148, 0); context.lineTo(-168, 37); context.closePath(); context.fill(); context.stroke();
  context.beginPath(); context.moveTo(-12, -31); context.lineTo(18, -67); context.lineTo(37, -26); context.closePath(); context.fill();
  context.beginPath(); context.moveTo(12, 26); context.lineTo(63, 57); context.lineTo(45, 17); context.closePath(); context.fill();
  context.fillStyle = "rgba(228, 255, 246, .7)";
  for (let spot = 0; spot < 36; spot += 1) {
    const sx = -76 + (spot % 12) * 13 + Math.sin(spot * 3.7) * 3;
    const sy = -20 + Math.floor(spot / 12) * 18 + Math.cos(spot * 2.4) * 3;
    context.beginPath(); context.arc(sx, sy, 1.7, 0, Math.PI * 2); context.fill();
  }
  context.restore();

  const mantaX = w * .73 + Math.sin(time * .00045) * 34 + offsetX * .72;
  const mantaY = h * .31 + Math.cos(time * .00052) * 18 + offsetY * .55;
  context.save();
  context.translate(mantaX, mantaY);
  context.rotate(Math.sin(time * .00035) * .08);
  context.fillStyle = "rgba(59, 132, 154, .78)";
  context.strokeStyle = "rgba(181, 242, 239, .58)";
  context.beginPath();
  context.moveTo(-88, 0); context.quadraticCurveTo(-34, -54, 0, -10); context.quadraticCurveTo(36, -54, 91, 0); context.quadraticCurveTo(34, 37, 0, 14); context.quadraticCurveTo(-35, 37, -88, 0); context.closePath();
  context.fill(); context.stroke();
  context.beginPath(); context.moveTo(0, 10); context.quadraticCurveTo(18, 52, 10, 96); context.stroke();
  context.restore();

  const turtleX = w * .62 + Math.sin(time * .00035 + 1.3) * 42 + offsetX * .58;
  const turtleY = h * .68 + Math.cos(time * .0005) * 17 + offsetY * .48;
  context.save();
  context.translate(turtleX, turtleY);
  context.fillStyle = "rgba(84, 146, 112, .8)";
  context.strokeStyle = "rgba(182, 231, 176, .62)";
  context.beginPath(); context.ellipse(0, 0, 43, 27, .08, 0, Math.PI * 2); context.fill(); context.stroke();
  context.beginPath(); context.arc(49, -2, 10, 0, Math.PI * 2); context.fill();
  [[-8,-18,-34,-44],[7,18,36,42]].forEach((fin) => { context.beginPath(); context.moveTo(fin[0], fin[1]); context.quadraticCurveTo(fin[2], fin[3], fin[2] * 1.4, fin[3] * 1.08); context.lineTo(fin[0] + 12, fin[1] * .45); context.closePath(); context.fill(); });
  context.restore();

  for (let fish = 0; fish < 16; fish += 1) {
    const x = w * .18 + (fish % 8) * 34 + Math.sin(time * .001 + fish) * 10 + offsetX * .32;
    const y = h * .72 + Math.floor(fish / 8) * 25 + Math.cos(time * .0012 + fish * .7) * 9 + offsetY * .25;
    drawPreviewFishShape(context, x, y, 7 + fish % 3, fish % 4 === 0 ? "rgba(255, 204, 100, .76)" : "rgba(105, 214, 225, .7)");
  }
}

function drawPreviewTwilight(context, w, h, time, offsetX, offsetY) {
  for (let fish = 0; fish < 28; fish += 1) {
    const x = ((fish * 83 + time * .018) % (w + 100)) - 50 + offsetX * .45;
    const y = h * (.18 + ((fish * 37) % 68) / 100) + Math.sin(time * .001 + fish) * 8 + offsetY * .35;
    drawPreviewFishShape(context, x, y, 5 + fish % 4, "rgba(65, 154, 182, .68)");
    context.fillStyle = "rgba(143, 255, 222, .86)";
    context.beginPath(); context.arc(x + 2, y, 1.2, 0, Math.PI * 2); context.fill();
  }
  for (let jelly = 0; jelly < 4; jelly += 1) {
    const x = w * (.25 + jelly * .18) + Math.sin(time * .0004 + jelly) * 30 + offsetX * .55;
    const y = h * (.28 + (jelly % 2) * .24) + Math.cos(time * .00045 + jelly) * 18 + offsetY * .45;
    context.strokeStyle = "rgba(154, 234, 238, .68)";
    context.fillStyle = "rgba(84, 177, 195, .18)";
    context.beginPath(); context.arc(x, y, 24, Math.PI, 0); context.quadraticCurveTo(x + 16, y + 14, x, y + 16); context.quadraticCurveTo(x - 16, y + 14, x - 24, y); context.fill(); context.stroke();
    for (let tentacle = -2; tentacle <= 2; tentacle += 1) { context.beginPath(); context.moveTo(x + tentacle * 8, y + 13); context.bezierCurveTo(x + tentacle * 11, y + 38, x + tentacle * 4, y + 56, x + tentacle * 9, y + 72); context.stroke(); }
  }
}

function drawPreviewDeep(context, w, h, time, offsetX, offsetY) {
  const whaleX = w * .52 + Math.sin(time * .00018) * 55 + offsetX * .45;
  const whaleY = h * .38 + Math.cos(time * .00024) * 18 + offsetY * .35;
  context.globalAlpha = .42;
  drawPreviewFishShape(context, whaleX, whaleY, 122, "rgba(28, 74, 103, .9)");
  context.globalAlpha = 1;
  const squidX = w * .7 + offsetX * .6;
  const squidY = h * .66 + Math.sin(time * .0005) * 20 + offsetY * .5;
  context.strokeStyle = "rgba(120, 218, 211, .7)";
  context.fillStyle = "rgba(64, 126, 137, .48)";
  context.beginPath(); context.ellipse(squidX, squidY, 31, 44, 0, 0, Math.PI * 2); context.fill(); context.stroke();
  for (let arm = -3; arm <= 3; arm += 1) { context.beginPath(); context.moveTo(squidX + arm * 7, squidY + 34); context.bezierCurveTo(squidX + arm * 14, squidY + 63, squidX + arm * 4, squidY + 84, squidX + arm * 12, squidY + 103); context.stroke(); }
  for (let glow = 0; glow < 22; glow += 1) {
    const x = ((glow * 97) % w) + offsetX * .25;
    const y = ((glow * 53) % h) + offsetY * .2;
    context.fillStyle = glow % 3 ? "rgba(106, 255, 230, .55)" : "rgba(104, 179, 255, .65)";
    context.beginPath(); context.arc(x, y, 1.2 + glow % 2, 0, Math.PI * 2); context.fill();
  }
}

function drawPreviewMidnight(context, w, h, time, offsetX, offsetY) {
  const x = w * .55 + Math.sin(time * .0003) * 40 + offsetX * .62;
  const y = h * .46 + Math.cos(time * .0004) * 17 + offsetY * .52;
  drawPreviewFishShape(context, x, y, 54, "rgba(21, 67, 82, .94)");
  context.strokeStyle = "rgba(131, 255, 226, .76)";
  context.beginPath(); context.moveTo(x + 34, y - 20); context.quadraticCurveTo(x + 63, y - 50, x + 73, y - 18); context.stroke();
  const glow = context.createRadialGradient(x + 73, y - 18, 1, x + 73, y - 18, 34);
  glow.addColorStop(0, "rgba(139,255,224,.72)"); glow.addColorStop(1, "rgba(139,255,224,0)");
  context.fillStyle = glow; context.beginPath(); context.arc(x + 73, y - 18, 34, 0, Math.PI * 2); context.fill();
  const squidX = w * .76 + offsetX * .35;
  const squidY = h * .7 + offsetY * .28;
  context.globalAlpha = .33;
  context.strokeStyle = "rgba(126, 189, 205, .7)";
  context.beginPath(); context.ellipse(squidX, squidY, 68, 26, -.22, 0, Math.PI * 2); context.stroke();
  for (let arm = 0; arm < 6; arm += 1) { context.beginPath(); context.moveTo(squidX - 45, squidY + arm * 4 - 10); context.bezierCurveTo(squidX - 110, squidY - 20 + arm * 12, squidX - 145, squidY + 35, squidX - 195, squidY + arm * 5); context.stroke(); }
  context.globalAlpha = 1;
}

function drawVRPreview(time) {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  const w = vrPreviewCanvas.width / ratio;
  const h = vrPreviewCanvas.height / ratio;
  if (!w || !h) return;
  const zone = getPreviewZone();
  const zoneIndex = zoneProfiles.findIndex((profile) => profile.key === zone.key);
  const progress = previewDepth / 1120;
  const offsetX = previewLookX * w * .08;
  const offsetY = previewLookY * h * .06;
  const gradients = [
    ["#0c5471", "#02162d"], ["#07344e", "#010d25"], ["#041c35", "#01081c"], ["#020b20", "#000510"],
  ];
  const gradient = previewCtx.createLinearGradient(0, 0, 0, h);
  gradient.addColorStop(0, gradients[zoneIndex][0]);
  gradient.addColorStop(1, gradients[zoneIndex][1]);
  previewCtx.fillStyle = gradient;
  previewCtx.fillRect(0, 0, w, h);

  if (zoneIndex === 0) {
    previewCtx.globalAlpha = .2;
    for (let ray = 0; ray < 5; ray += 1) {
      const x = w * (.12 + ray * .2) + offsetX * .2;
      previewCtx.fillStyle = "rgba(170, 246, 236, .3)";
      previewCtx.beginPath(); previewCtx.moveTo(x - 30, -10); previewCtx.lineTo(x + 30, -10); previewCtx.lineTo(x + 110, h); previewCtx.lineTo(x - 95, h); previewCtx.closePath(); previewCtx.fill();
    }
    previewCtx.globalAlpha = 1;
  }

  previewParticles.forEach((particle, index) => {
    const x = ((particle.x * w + time * particle.speed + offsetX * (particle.size / 3)) % (w + 30)) - 15;
    const y = (particle.y * h + Math.sin(time * .00045 + particle.phase) * 18 + offsetY * (particle.size / 3));
    previewCtx.fillStyle = `rgba(176, 239, 238, ${Math.max(.08, .34 - progress * .16)})`;
    previewCtx.beginPath(); previewCtx.arc(x, y, particle.size, 0, Math.PI * 2); previewCtx.fill();
    if (index % 17 === 0) { previewCtx.strokeStyle = "rgba(127, 218, 226, .18)"; previewCtx.beginPath(); previewCtx.arc(x, y, particle.size * 3.2, 0, Math.PI * 2); previewCtx.stroke(); }
  });

  if (zone.key === "sunlit") drawPreviewSunlit(previewCtx, w, h, time, offsetX, offsetY);
  else if (zone.key === "twilight") drawPreviewTwilight(previewCtx, w, h, time, offsetX, offsetY);
  else if (zone.key === "deep") drawPreviewDeep(previewCtx, w, h, time, offsetX, offsetY);
  else drawPreviewMidnight(previewCtx, w, h, time, offsetX, offsetY);

  if (previewSonarPulse > 0) {
    const radius = (1 - previewSonarPulse) * Math.max(w, h) * .7;
    previewCtx.strokeStyle = `rgba(183, 255, 243, ${previewSonarPulse * .8})`;
    previewCtx.lineWidth = 1.4;
    for (let ring = 0; ring < 3; ring += 1) { previewCtx.beginPath(); previewCtx.arc(w / 2, h / 2, Math.max(0, radius - ring * 34), 0, Math.PI * 2); previewCtx.stroke(); }
  }

  const vignette = previewCtx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * .18, w / 2, h / 2, Math.max(w, h) * .65);
  vignette.addColorStop(0, "rgba(0,0,0,0)"); vignette.addColorStop(1, `rgba(0,3,13,${.48 + progress * .3})`);
  previewCtx.fillStyle = vignette; previewCtx.fillRect(0, 0, w, h);
  previewCtx.strokeStyle = "rgba(171, 242, 238, .18)";
  previewCtx.lineWidth = 2;
  previewCtx.beginPath(); previewCtx.arc(w / 2, h * 1.24, w * .7, Math.PI * 1.08, Math.PI * 1.92); previewCtx.stroke();

  const localizedZone = zoneCopy(zone);
  elements.previewDepthValue.textContent = String(Math.round(previewDepth)).padStart(4, "0");
  elements.previewZoneName.textContent = localizedZone.name.toUpperCase();
  elements.previewAnimalName.textContent = localizedZone.animal.toUpperCase();
}

function animateVRPreview(time) {
  if (!previewOpen) return;
  const delta = Math.min(.06, (time - previewLastFrameAt) / 1000);
  previewLastFrameAt = time;
  previewSonarPulse = Math.max(0, previewSonarPulse - delta * .72);
  previewLookX *= .996;
  previewLookY *= .996;
  drawVRPreview(time);
  requestAnimationFrame(animateVRPreview);
}

function openVRPreview() {
  if (previewOpen) return;
  previewOpen = true;
  previewDepth = state.active ? state.depth : 0;
  elements.previewDepthSlider.value = String(Math.round(previewDepth));
  elements.vrPreviewScreen.classList.remove("hidden");
  previewLastFrameAt = performance.now();
  requestAnimationFrame(() => {
    resizeVRPreviewCanvas();
    drawVRPreview(performance.now());
    elements.vrPreviewClose.focus();
    requestAnimationFrame(animateVRPreview);
  });
}

function closeVRPreview() {
  if (!previewOpen) return;
  previewOpen = false;
  elements.vrPreviewScreen.classList.add("hidden");
  elements.previewOpenButton.focus();
}

function triggerPreviewSonar() {
  previewSonarPulse = 1;
  makeAudio();
  if (audio?.context.state === "suspended") audio.context.resume();
  playPing();
  if (!state.reducedIntensity && typeof navigator.vibrate === "function") navigator.vibrate([14, 30, 20]);
}

function getTaskGuide() {
  const depth = Math.round(state.depth);
  if (state.returning) return null;
  const zone = getZone();
  const localizedZone = zoneCopy(zone);
  const zoneIndex = zoneProfiles.findIndex((profile) => profile.key === zone.key);
  const zoneScanStep = [2, 3, 5, 6][zoneIndex] || 2;
  const zoneScanned = state.scannedProfiles.has(zone.key);
  const scans = state.scannedProfiles.size;
  if (state.language === "en") {
    if (!state.equipment.sonar) return { label: "NEXT ACTION / 01", objective: "Install PULSE SONAR MODULE in the SONAR BAY.", status: "SONAR MODULE REQUIRED · TARGET: SONAR BAY" };
    if (!zoneScanned) return { label: `NEXT ACTION / ${String(zoneScanStep).padStart(2, "0")}`, objective: `Press SPACE to scan ${localizedZone.name} and open its species dossier (${scans}/4).`, status: `WATER-LAYER RECORD ${scans}/4 · PRESS SPACE TO SCAN` };
    if (scans === 1) return { label: "NEXT ACTION / 03", objective: "Sunlight-zone dossier recorded. Descend to 200m for the twilight-zone scan.", status: `NEXT LAYER 200M · CURRENT DEPTH ${depth}M` };
    if (scans === 2 && state.depth < 560) return { label: "NEXT ACTION / 04", objective: "Twilight-zone dossier recorded. Descend to 560m to unlock ecology illumination.", status: `ILLUMINATION UNLOCK DEPTH ${depth}/560M` };
    if (!state.equipment.lumen) return { label: "NEXT ACTION / 05", objective: "The ecology illumination module is unlocked. Install it in the ECOLOGY BAY.", status: "ECOLOGY MODULE AVAILABLE · TARGET: ECOLOGY BAY" };
    if (scans === 2) return { label: "NEXT ACTION / 05", objective: "Descend to 600m and scan the lower twilight-zone exhibit segment.", status: `NEXT LAYER 600M · CURRENT DEPTH ${depth}M` };
    if (scans === 3) return { label: "NEXT ACTION / 06", objective: "Deep-layer dossier recorded. Descend to 1000m and scan the midnight zone.", status: `NEXT LAYER 1000M · CURRENT DEPTH ${depth}M` };
    if (state.depth < 1040) return { label: "NEXT ACTION / 07", objective: "All four layer dossiers are recorded. Descend to 1040m to reach the beacon.", status: `BEACON DEPTH ${depth}/1040M · YOU RETAIN CONTROL` };
    return { label: "NEXT ACTION / 07", objective: "The beacon is visible. Choose how to leave this habitat.", status: "ECOLOGICAL DECISION · YOUR ACTION CHANGES THE RETURN RECORD" };
  }
  if (!state.equipment.sonar) {
    return {
      label: "下一步 / 01",
      objective: "安装「脉冲声呐模块」到「声呐舱」。",
      status: "需要声呐模块 · 目标插槽：声呐舱",
    };
  }
  if (!zoneScanned) {
    return {
      label: `下一步 / ${String(zoneScanStep).padStart(2, "0")}`,
      objective: `按 SPACE 扫描${localizedZone.name}，并打开本层生物图鉴（${scans}/4）。`,
      status: `水层记录 ${scans}/4 · 按 SPACE 扫描`,
    };
  }
  if (scans === 1) {
    return {
      label: "下一步 / 03",
      objective: "日光层图鉴已记录。下潜至 200m，进行暮光层扫描。",
      status: `下一水层 200M · 当前深度 ${depth}M`,
    };
  }
  if (scans === 2 && state.depth < 560) {
    return {
      label: "下一步 / 04",
      objective: "暮光层图鉴已记录。下潜至 560m 解锁生态照明模块。",
      status: `生态照明解锁深度 ${depth}/560M`,
    };
  }
  if (!state.equipment.lumen) {
    return {
      label: "下一步 / 05",
      objective: "生态照明模块已解锁。将它安装至生态观察舱。",
      status: "生态照明模块可用 · 目标插槽：生态观察舱",
    };
  }
  if (scans === 2) {
    return {
      label: "下一步 / 05",
      objective: "下潜至 600m，扫描暮光层下段。",
      status: `下一水层 600M · 当前深度 ${depth}M`,
    };
  }
  if (scans === 3) {
    return {
      label: "下一步 / 06",
      objective: "深海图鉴已记录。下潜至 1000m，扫描午夜层。",
      status: `下一水层 1000M · 当前深度 ${depth}M`,
    };
  }
  if (state.depth < 1040) {
    return {
      label: "下一步 / 07",
      objective: "四层图鉴均已记录。下潜至 1040m 抵达监测信标。",
      status: `信标深度 ${depth}/1040M · 你始终掌握航行控制`,
    };
  }
  return {
    label: "下一步 / 07",
    objective: "信标已出现。选择以怎样的方式离开这片栖地。",
    status: "观察决策点 · 你的行动将改变返程记录",
  };
}

function showEvent(kicker, message, duration = 3300) {
  elements.eventKicker.textContent = kicker;
  elements.eventText.textContent = message;
  elements.eventToast.classList.add("show");
  requestAnimationFrame(positionExplorerPanels);
  window.clearTimeout(state.eventTimer);
  state.eventTimer = window.setTimeout(() => {
    elements.eventToast.classList.remove("show");
    requestAnimationFrame(positionExplorerPanels);
  }, duration);
}

function cardIsUnlocked(card) {
  return card.id !== "lumen" || (state.depth >= 560 && state.scannedProfiles.size >= 2);
}

function cardForId(cardId) {
  return fieldCards.find((card) => card.id === cardId);
}

function targetLabel(target) {
  const labels = state.language === "en"
    ? { diver: "submersible", sonar: "sonar bay", habitat: "ecology bay" }
    : { diver: "潜航器", sonar: "声呐舱", habitat: "生态观察舱" };
  return labels[target] || target;
}

function cardReadingCopy() {
  const card = cardForId(state.selectedCard);
  if (!card) {
    return state.language === "en"
      ? "Module installation connects navigation, sound, visibility and ecological observation."
      : "模块安装让航行、声音、可见度与生态观察彼此关联。";
  }
  const localizedCard = cardCopy(card);
  return state.language === "en"
    ? `${localizedCard.reading} Install it in the ${targetLabel(card.target)}.`
    : `${localizedCard.reading} 将它安装至「${targetLabel(card.target)}」。`;
}

function triggerHaptic(pattern) {
  const explorerPattern = Array.isArray(pattern) && state.experienceMode === "explorer" ? pattern.map((value) => Math.max(8, Math.round(value * .68))) : pattern;
  if (!state.reducedIntensity && typeof navigator.vibrate === "function") navigator.vibrate(explorerPattern);
  const duration = Array.isArray(pattern) ? Math.max(...pattern) : Number(pattern) || 40;
  pulseXRControllers(state.reducedIntensity ? .24 : state.experienceMode === "explorer" ? .38 : .58, duration);
}

function registerEchoFragment(scanNumber) {
  const fragment = echoFragments[scanNumber - 1];
  if (!fragment) return;
  state.echoes.push({ ...fragment, createdAt: state.time });
}

function registerZoneObservation(zone) {
  const observation = lifeObservations.find((item) => item.zone === zone.key);
  if (!observation || state.discoveries.some((item) => item.zone === observation.zone)) return;
  state.discoveries.push(observation);
  updateFieldLog();
}

function updateFieldLog() {
  elements.discoveryCount.textContent = `${String(state.discoveries.length).padStart(2, "0")} / 04`;
  elements.discoveryList.replaceChildren();
  lifeObservations.forEach((observation) => {
    const observed = state.discoveries.some((item) => item.zone === observation.zone);
    const item = document.createElement("li");
    item.classList.toggle("observed", observed);
    const name = state.language === "en" ? observation.nameEn : observation.name;
    const detail = state.language === "en" ? observation.detailEn : observation.detail;
    item.textContent = observed ? `${name} — ${detail}` : (state.language === "en" ? "Descend to this habitat to record it" : "下潜至该生境后即可记录");
    elements.discoveryList.append(item);
  });
}

async function refreshXRAvailability() {
  xrSupported = false;
  if (navigator.xr?.isSessionSupported) {
    try {
      xrSupported = await navigator.xr.isSessionSupported("immersive-vr");
    } catch {
      xrSupported = false;
    }
  }
  renderImmersiveControls();
}

function compileXRShader(gl, type, source) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const message = gl.getShaderInfoLog(shader) || "Unknown WebGL shader error";
    gl.deleteShader(shader);
    throw new Error(message);
  }
  return shader;
}

function initXRRenderer(gl) {
  const vertexSource = `
    attribute vec3 aPosition;
    uniform mat4 uProjection;
    uniform mat4 uView;
    uniform float uTime;
    uniform float uDepth;
    void main() {
      vec3 particle = aPosition;
      particle.y += sin(uTime * 0.00045 + particle.x * 1.7) * 0.16;
      particle.x += cos(uTime * 0.00022 + particle.z) * 0.08;
      gl_Position = uProjection * uView * vec4(particle, 1.0);
      gl_PointSize = 2.3 + uDepth * 2.2;
    }
  `;
  const fragmentSource = `
    precision mediump float;
    uniform vec3 uParticleColor;
    uniform float uPulse;
    void main() {
      vec2 centre = gl_PointCoord - vec2(0.5);
      if (dot(centre, centre) > 0.25) discard;
      float glow = 0.48 + uPulse * 0.52;
      gl_FragColor = vec4(uParticleColor * glow, 0.72);
    }
  `;
  const program = gl.createProgram();
  gl.attachShader(program, compileXRShader(gl, gl.VERTEX_SHADER, vertexSource));
  gl.attachShader(program, compileXRShader(gl, gl.FRAGMENT_SHADER, fragmentSource));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program) || "WebGL link error");

  const positions = [];
  for (let index = 0; index < 260; index += 1) {
    positions.push((Math.random() - .5) * 18, (Math.random() - .5) * 9, -1.5 - Math.random() * 24);
  }
  xrProgram = program;
  xrParticleBuffer = gl.createBuffer();
  xrParticleCount = positions.length / 3;
  gl.bindBuffer(gl.ARRAY_BUFFER, xrParticleBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(positions), gl.STATIC_DRAW);
  gl.enable(gl.DEPTH_TEST);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
}

function pulseXRControllers(intensity = .55, duration = 45) {
  if (!xrSession) return;
  Array.from(xrSession.inputSources || []).forEach((source) => {
    const gamepad = source.gamepad;
    const actuator = gamepad?.hapticActuators?.[0];
    if (actuator?.pulse) actuator.pulse(intensity, duration).catch(() => {});
    else if (gamepad?.vibrationActuator?.playEffect) {
      gamepad.vibrationActuator.playEffect("dual-rumble", {
        duration,
        strongMagnitude: intensity,
        weakMagnitude: intensity * .65,
      }).catch(() => {});
    }
  });
}

function updateXRControllerInput(delta) {
  if (!xrSession || !state.active || state.returning) return;
  let vertical = 0;
  Array.from(xrSession.inputSources || []).forEach((source) => {
    const axes = source.gamepad?.axes || [];
    const candidate = Math.abs(axes[3] || 0) > Math.abs(axes[1] || 0) ? axes[3] : axes[1];
    if (Math.abs(candidate || 0) > .18) vertical += candidate;
  });
  if (vertical) state.targetDepth = Math.max(0, Math.min(1120, state.targetDepth + vertical * 105 * delta));
}

let xrLastFrameAt = 0;
function renderXRFrame(time, frame) {
  const session = frame.session;
  session.requestAnimationFrame(renderXRFrame);
  if (!xrReferenceSpace || !xrGl || !xrProgram) return;
  const pose = frame.getViewerPose(xrReferenceSpace);
  if (!pose) return;

  const delta = Math.min(.06, Math.max(0, (time - xrLastFrameAt) / 1000));
  xrLastFrameAt = time;
  updateXRControllerInput(delta);
  const layer = session.renderState.baseLayer;
  const progress = Math.min(1, state.depth / 1200);
  const zoneIndex = zoneProfiles.findIndex((zone) => zone.key === getZone().key);
  const colours = [[.02, .22, .32], [.015, .12, .22], [.008, .055, .13], [.002, .018, .06]];
  const background = colours[Math.max(0, zoneIndex)];

  xrGl.bindFramebuffer(xrGl.FRAMEBUFFER, layer.framebuffer);
  xrGl.clearColor(background[0], background[1], background[2], 1);
  xrGl.clear(xrGl.COLOR_BUFFER_BIT | xrGl.DEPTH_BUFFER_BIT);
  xrGl.useProgram(xrProgram);
  xrGl.bindBuffer(xrGl.ARRAY_BUFFER, xrParticleBuffer);
  const positionLocation = xrGl.getAttribLocation(xrProgram, "aPosition");
  xrGl.enableVertexAttribArray(positionLocation);
  xrGl.vertexAttribPointer(positionLocation, 3, xrGl.FLOAT, false, 0, 0);
  xrGl.uniform1f(xrGl.getUniformLocation(xrProgram, "uTime"), time);
  xrGl.uniform1f(xrGl.getUniformLocation(xrProgram, "uDepth"), progress);
  xrGl.uniform1f(xrGl.getUniformLocation(xrProgram, "uPulse"), state.sonarPulse);
  xrGl.uniform3f(xrGl.getUniformLocation(xrProgram, "uParticleColor"), .54 - progress * .18, .96 - progress * .28, .92);

  pose.views.forEach((view) => {
    const viewport = layer.getViewport(view);
    xrGl.viewport(viewport.x, viewport.y, viewport.width, viewport.height);
    xrGl.uniformMatrix4fv(xrGl.getUniformLocation(xrProgram, "uProjection"), false, view.projectionMatrix);
    xrGl.uniformMatrix4fv(xrGl.getUniformLocation(xrProgram, "uView"), false, view.transform.inverse.matrix);
    xrGl.drawArrays(xrGl.POINTS, 0, xrParticleCount);
  });
}

function handleXRSessionEnded() {
  xrSession = null;
  xrReferenceSpace = null;
  xrLastFrameAt = 0;
  document.body.classList.remove("xr-session-active");
  renderImmersiveControls();
  const copy = immersiveLanguageCopy();
  showEvent(copy.xrEndedTitle, copy.xrEnded, 4200);
}

async function startXRSession() {
  const copy = immersiveLanguageCopy();
  if (!xrSupported || !navigator.xr?.requestSession) {
    showEvent(copy.xrUnsupportedTitle, copy.xrUnsupported, 6200);
    return;
  }
  try {
    const session = await navigator.xr.requestSession("immersive-vr", {
      optionalFeatures: ["local-floor", "bounded-floor", "hand-tracking"],
    });
    const gl = xrCanvas.getContext("webgl", { xrCompatible: true, antialias: true, alpha: false });
    if (!gl) throw new Error("WebGL is unavailable");
    if (gl.makeXRCompatible) await gl.makeXRCompatible();
    session.updateRenderState({ baseLayer: new XRWebGLLayer(session, gl) });
    xrGl = gl;
    initXRRenderer(gl);
    try {
      xrReferenceSpace = await session.requestReferenceSpace("local-floor");
    } catch {
      xrReferenceSpace = await session.requestReferenceSpace("local");
    }
    xrSession = session;
    session.addEventListener("end", handleXRSessionEnded, { once: true });
    session.addEventListener("select", () => {
      scan();
      pulseXRControllers(.68, 70);
    });
    if (!state.active) {
      makeAudio();
      if (audio?.context.state === "suspended") audio.context.resume();
      elements.startScreen.classList.add("hidden");
      resetSession();
    }
    document.body.classList.add("xr-session-active");
    renderImmersiveControls();
    showEvent(copy.xrStartedTitle, copy.xrStarted, 6200);
    xrLastFrameAt = performance.now();
    session.requestAnimationFrame(renderXRFrame);
  } catch {
    if (xrSession) xrSession = null;
    renderImmersiveControls();
    showEvent(copy.xrFailedTitle, copy.xrFailed, 6200);
  }
}

async function toggleXRSession() {
  if (xrSession) {
    await xrSession.end().catch(() => {});
    return;
  }
  await startXRSession();
}

function sendWearablePacket(packet) {
  if (!wearableWriter) return;
  const encoded = new TextEncoder().encode(`${JSON.stringify(packet)}\n`);
  wearableWriteQueue = wearableWriteQueue
    .then(() => wearableWriter?.write(encoded))
    .catch(() => {
      wearableWriter = null;
      wearablePort = null;
      renderImmersiveControls();
    });
}

function sendWearableEvent(event, intensity = .5) {
  sendWearablePacket({
    type: "event",
    event,
    intensity: state.reducedIntensity ? intensity * .45 : intensity,
    depthM: Math.round(state.depth),
    simulatedPressureBar: Number((1 + state.depth / 10).toFixed(1)),
    habitat: getZone().key,
    actuatorCommand: false,
  });
}

function updateWearableTelemetry(now) {
  if (!wearableWriter || now - lastWearableTelemetryAt < 250) return;
  lastWearableTelemetryAt = now;
  sendWearablePacket({
    type: "telemetry",
    depthM: Math.round(state.depth),
    simulatedPressureBar: Number((1 + state.depth / 10).toFixed(1)),
    habitat: getZone().key,
    orientation: Math.round(state.orientation),
    reducedIntensity: state.reducedIntensity,
    pressureIsPhysical: false,
    depthEnvelope: Number(Math.pow(state.depth / MAX_DEPTH, .74).toFixed(2)),
    actuatorCommand: false,
  });
}

async function disconnectWearableBridge(showFeedback = true) {
  const copy = immersiveLanguageCopy();
  const writer = wearableWriter;
  const port = wearablePort;
  wearableWriter = null;
  wearablePort = null;
  renderImmersiveControls();
  try {
    if (writer) {
      await writer.close().catch(() => {});
      writer.releaseLock();
    }
    if (port) await port.close().catch(() => {});
  } finally {
    if (showFeedback) showEvent(copy.wearableDisconnectedTitle, copy.wearableDisconnectedText, 4200);
  }
}

async function toggleWearableBridge() {
  const copy = immersiveLanguageCopy();
  if (wearableWriter) {
    await disconnectWearableBridge(true);
    return;
  }
  if (!navigator.serial?.requestPort) {
    showEvent(copy.wearableUnsupportedTitle, copy.wearableUnsupported, 6200);
    return;
  }
  try {
    wearablePort = await navigator.serial.requestPort();
    await wearablePort.open({ baudRate: 115200 });
    wearableWriter = wearablePort.writable.getWriter();
    renderImmersiveControls();
    sendWearablePacket({ type: "hello", protocol: "abyssal-descent-v1", pressureIsPhysical: false, actuatorCommand: false });
    showEvent(copy.wearableConnectedTitle, copy.wearableConnectedText, 6200);
  } catch {
    wearablePort = null;
    wearableWriter = null;
    renderImmersiveControls();
    showEvent(copy.wearableUnsupportedTitle, copy.wearableUnsupported, 5200);
  }
}

function setStabilizing(active) {
  if (!state.active || state.completed) active = false;
  state.stabilizing = active;
  elements.stabilizeButton.setAttribute("aria-pressed", String(active));
}

function playStackTone() {
  if (!audio || state.muted) return;
  const now = audio.context.currentTime;
  const tone = audio.context.createOscillator();
  const gain = audio.context.createGain();
  tone.type = "sine";
  tone.frequency.setValueAtTime(330, now);
  tone.frequency.linearRampToValueAtTime(525, now + .16);
  gain.gain.setValueAtTime(state.reducedIntensity ? .018 : .043, now);
  gain.gain.exponentialRampToValueAtTime(.001, now + .26);
  tone.connect(gain).connect(audio.master);
  tone.start(now);
  tone.stop(now + .28);
}

function updateStackTargets() {
  document.querySelectorAll(".stack-target").forEach((target) => {
    const targetName = target.dataset.target;
    const hasCard = fieldCards.some((card) => card.target === targetName && state.equipment[card.id]);
    target.classList.toggle("equipped", hasCard);
    target.dataset.status = hasCard ? (state.language === "en" ? "SYSTEM ONLINE" : "系统已连接") : "";
  });
  const english = state.language === "en";
  elements.diverStackLabel.textContent = state.equipment.buoyancy ? (english ? "Buoyancy stabiliser active" : "浮力稳定已启用") : (english ? "Steady navigation posture" : "稳定航行姿态");
  elements.sonarStackLabel.textContent = state.equipment.sonar ? (english ? "Pulse sonar active" : "脉冲声呐已启用") : (english ? "Awaiting sonar module" : "等待声呐模块");
  elements.habitatStackLabel.textContent = state.equipment.lumen ? (english ? "Living edges visible" : "生命边界已显现") : (english ? "Observe before deciding" : "先观察，再决定");
}

function setDropGuidance(cardId, hoveredTarget = null) {
  const card = cardForId(cardId);
  document.querySelectorAll(".stack-target").forEach((target) => {
    const isHovered = target === hoveredTarget;
    const isMatch = Boolean(card) && target.dataset.target === card.target;
    target.classList.toggle("valid-drop", isMatch);
    target.classList.toggle("drag-over", isHovered && isMatch);
    target.classList.toggle("invalid-drop", isHovered && !isMatch);
  });
}

function animateInvalidBay(targetName) {
  const target = document.querySelector(`.stack-target[data-target="${targetName}"]`);
  if (!target) return;
  target.classList.remove("invalid-feedback");
  requestAnimationFrame(() => target.classList.add("invalid-feedback"));
  window.setTimeout(() => target.classList.remove("invalid-feedback"), 420);
}

function animateModuleSnap(cardId, targetName, originPoint = null) {
  const source = document.querySelector(`.field-card[data-card="${cardId}"]`);
  const target = document.querySelector(`.stack-target[data-target="${targetName}"]`);
  if (!target) return;
  target.classList.remove("install-success");
  requestAnimationFrame(() => target.classList.add("install-success"));
  window.setTimeout(() => target.classList.remove("install-success"), 920);
  if (state.reducedIntensity || !source) return;
  const sourceRect = source.getBoundingClientRect();
  const targetRect = target.getBoundingClientRect();
  const flying = source.cloneNode(true);
  flying.classList.add("snap-module");
  flying.style.left = `${originPoint?.x ?? sourceRect.left}px`;
  flying.style.top = `${originPoint?.y ?? sourceRect.top}px`;
  flying.style.width = `${Math.max(96, sourceRect.width)}px`;
  document.body.append(flying);
  const startX = originPoint ? -sourceRect.width / 2 : 0;
  const startY = originPoint ? -sourceRect.height / 2 : 0;
  const endX = targetRect.left + targetRect.width / 2 - (originPoint?.x ?? sourceRect.left) - sourceRect.width / 2;
  const endY = targetRect.top + targetRect.height / 2 - (originPoint?.y ?? sourceRect.top) - sourceRect.height / 2;
  const animation = flying.animate([
    { transform: `translate(${startX}px, ${startY}px) scale(1) rotate(-1deg)`, opacity: .96 },
    { transform: `translate(${endX}px, ${endY}px) scale(.48) rotate(0deg)`, opacity: .15 },
  ], { duration: 430, easing: "cubic-bezier(.2,.8,.25,1)", fill: "forwards" });
  animation.addEventListener("finish", () => flying.remove());
}

function positionDragGhost(event) {
  const ghost = state.dragCard?.ghost;
  if (ghost) ghost.style.transform = `translate(${event.clientX + 14}px, ${event.clientY + 14}px) rotate(2deg)`;
}

function beginCardDrag(event, cardId) {
  if (event.button !== undefined && event.button !== 0) return;
  const card = cardForId(cardId);
  if (!card) return;
  const ghost = document.createElement("div");
  ghost.className = "drag-ghost";
  const localizedCard = cardCopy(card);
  ghost.textContent = state.language === "en" ? `${localizedCard.name}\nINSTALL: ${targetLabel(card.target).toUpperCase()}` : `${localizedCard.name}\n安装至：${targetLabel(card.target)}`;
  document.body.append(ghost);
  state.dragCard = { id: cardId, startX: event.clientX, startY: event.clientY, moved: false, ghost };
  document.body.classList.add("dragging-card");
  setDropGuidance(cardId);
  positionDragGhost(event);
}

function setupPointerCardDrag() {
  window.addEventListener("pointermove", (event) => {
    if (!state.dragCard) return;
    const distance = Math.hypot(event.clientX - state.dragCard.startX, event.clientY - state.dragCard.startY);
    if (distance > 7) state.dragCard.moved = true;
    const hoveredTarget = document.elementFromPoint(event.clientX, event.clientY)?.closest(".stack-target");
    setDropGuidance(state.dragCard.id, hoveredTarget);
    positionDragGhost(event);
  });
  window.addEventListener("pointerup", (event) => {
    if (!state.dragCard) return;
    const { id, moved, ghost } = state.dragCard;
    state.dragCard = null;
    ghost.remove();
    document.body.classList.remove("dragging-card");
    const dropTarget = document.elementFromPoint(event.clientX, event.clientY)?.closest(".stack-target");
    if (moved && dropTarget) {
      state.ignoreNextCardClick = true;
      stackCard(id, dropTarget.dataset.target, { x: event.clientX, y: event.clientY });
      window.setTimeout(() => { state.ignoreNextCardClick = false; }, 0);
    } else if (moved) {
      setDropGuidance(state.selectedCard);
      showEvent(
        state.language === "en" ? "MODULE NOT INSTALLED" : "模块未安装",
        state.language === "en" ? "Release the module over its glowing matching bay, or select the module and then its bay." : "请将模块释放在发光的匹配插槽上，或先点击模块，再点击对应插槽。",
      );
    }
  });
}

function renderCards() {
  elements.cardHand.replaceChildren();
  fieldCards.forEach((card) => {
    if (card.id === "lumen" && !state.habitatPrompted) return;
    const locked = !cardIsUnlocked(card);
    const equipped = Boolean(state.equipment[card.id]);
    const button = document.createElement("button");
    button.type = "button";
    button.className = `field-card${locked ? " locked" : ""}${equipped ? " equipped" : ""}${state.selectedCard === card.id ? " selected" : ""}`;
    button.dataset.card = card.id;
    const localizedCard = cardCopy(card);
    button.setAttribute("aria-label", state.language === "en" ? `${localizedCard.name}. ${locked ? "Locked" : equipped ? "Installed" : "Available"}. ${localizedCard.short}` : `${localizedCard.name}。${locked ? "未解锁" : equipped ? "已安装" : "可安装"}。${localizedCard.short}`);
    button.innerHTML = `<span class="card-icon" aria-hidden="true">${card.icon}</span><span class="card-type">${localizedCard.type}</span><b>${localizedCard.name}</b><small>${locked ? (state.language === "en" ? "Unlock after the first two layer scans" : "完成前两个水层扫描后解锁") : equipped ? (state.language === "en" ? "INSTALLED" : "已安装") : (state.language === "en" ? `INSTALL: ${targetLabel(card.target).toUpperCase()}` : `安装至：${targetLabel(card.target)}`)}</small>`;
    button.addEventListener("click", () => {
      if (state.ignoreNextCardClick) {
        state.ignoreNextCardClick = false;
        return;
      }
      selectCard(card.id);
    });
    button.addEventListener("pointerdown", (event) => {
      if (!locked && !equipped) beginCardDrag(event, card.id);
    });
    elements.cardHand.append(button);
  });
  updateStackTargets();
  setDropGuidance(state.selectedCard);
}

function selectCard(cardId) {
  const card = cardForId(cardId);
  if (!card) return;
  if (!cardIsUnlocked(card)) {
    showEvent(
      state.language === "en" ? "MODULE LOCKED" : "模块未解锁",
      state.language === "en" ? "Complete three ecological scans and reach the deeper habitat to unlock ecological illumination." : "完成三次生态扫描并抵达更深处后，生态照明模块将可用。",
    );
    return;
  }
  if (state.equipment[card.id]) {
    const localizedCard = cardCopy(card);
    showEvent(
      state.language === "en" ? "MODULE ALREADY INSTALLED" : "模块已安装",
      state.language === "en" ? `${localizedCard.name} is active in this observation mission.` : `${localizedCard.name} 正在影响这次观察任务。`,
    );
    return;
  }
  state.selectedCard = state.selectedCard === cardId ? null : cardId;
  elements.cardReading.textContent = cardReadingCopy();
  renderCards();
}

function stackCard(cardId, targetName, originPoint = null) {
  const card = cardForId(cardId);
  if (!card) return;
  if (!cardIsUnlocked(card)) {
    showEvent(
      state.language === "en" ? "MODULE LOCKED" : "模块未解锁",
      state.language === "en" ? "Complete the deeper ecological observation requirement before using this module." : "需要完成更深入的生态观察后，才能使用此模块。",
    );
    return;
  }
  if (card.target !== targetName) {
    animateInvalidBay(targetName);
    const localizedCard = cardCopy(card);
    showEvent(
      state.language === "en" ? "BAY MISMATCH" : "插槽不匹配",
      state.language === "en" ? `${localizedCard.name} belongs in the ${targetLabel(card.target)}.` : `${localizedCard.name} 应安装至「${targetLabel(card.target)}」。`,
    );
    return;
  }
  if (state.equipment[card.id]) return;
  animateModuleSnap(cardId, targetName, originPoint);
  state.equipment[card.id] = true;
  state.selectedCard = null;
  elements.cardReading.textContent = cardCopy(card).reading;
  playStackTone();
  triggerHaptic([12, 28, 18]);
  sendWearableEvent(`module-${card.id}`, .42);
  const localizedCard = cardCopy(card);
  const nextInstruction = state.language === "en"
    ? (card.id === "sonar"
      ? "Press SPACE now to scan the 0–200m sunlight zone and open its species dossier (0/4)."
      : card.id === "lumen"
        ? "Living edges are marked. Continue toward the monitoring beacon."
        : localizedCard.short)
    : (card.id === "sonar"
      ? "现在即可按 SPACE 扫描 0–200m 日光层，并打开本层生物图鉴（0/4）。"
      : card.id === "lumen"
        ? "生命边界已标记。继续前往监测信标。"
        : localizedCard.short);
  showEvent(
    state.language === "en" ? "MODULE INSTALLED" : "模块安装完成",
    state.language === "en" ? `${localizedCard.name} is active. ${nextInstruction}` : `${localizedCard.name} 已启用。${nextInstruction}`,
    4400,
  );
  renderCards();
}

function setupStackInteractions() {
  document.querySelectorAll(".stack-target").forEach((target) => {
    target.addEventListener("click", () => {
      if (state.selectedCard) stackCard(state.selectedCard, target.dataset.target);
    });
    target.addEventListener("keydown", (event) => {
      if (["Enter", "Space"].includes(event.code)) {
        event.preventDefault();
        if (state.selectedCard) stackCard(state.selectedCard, target.dataset.target);
      }
    });
  });
}

function updateInterface() {
  const stage = getStage();
  const displayStage = state.language === "en" && stage.en ? { ...stage, ...stage.en } : stage;
  const taskGuide = getTaskGuide();
  const progress = Math.min(state.depth / 1200, 1);
  const pressure = 1 + state.depth / 10;
  const english = state.language === "en";
  const status = taskGuide?.status || (state.returning
    ? (english ? "RETURN IN PROGRESS · MAINTAIN A STEADY COURSE" : "返航进行中 · 保持平稳航行")
    : (english ? "SYSTEM STANDING BY · YOU MAY ADJUST OR END AT ANY TIME" : "系统待命 · 你可以随时调节或结束任务"));

  elements.depthValue.textContent = String(Math.round(state.depth)).padStart(4, "0");
  elements.pressureText.textContent = `${pressure.toFixed(1)} BAR`;
  elements.pressureMeter.style.width = `${Math.max(8, progress * 100)}%`;
  elements.orientationMeter.style.width = `${state.orientation}%`;
  elements.orientationText.textContent = state.stabilizing
    ? (english ? "CALIBRATING" : "校准中")
    : state.orientation > 72 ? (english ? "STABLE" : "稳定")
      : state.orientation > 42 ? (english ? "ADAPTING" : "适应中")
        : (english ? "CALIBRATE" : "需要校准");
  elements.stageNumber.textContent = taskGuide?.label || displayStage.label;
  elements.stageTitle.textContent = displayStage.title;
  elements.objectiveText.textContent = taskGuide?.objective || displayStage.objective;
  elements.statusText.textContent = `${status}${state.orientation < 73 && !state.returning ? (english ? " · HOLD SHIFT TO CALIBRATE" : " · 长按 SHIFT 校准") : ""}`;
  elements.depthCaption.textContent = displayStage.caption;
  updateZoneInterface();
  renderCleanupGame();
  positionEducationSensor();
  const educationCopy = oceanLanguageCopy();
  const educationMetric = state.depth <= 200 ? educationCopy.sensorMetric : educationCopy.sensorDeepMetric;
  elements.educationSensorMetric.textContent = educationMetric;
  elements.educationSensorButton.setAttribute("aria-label", `${educationCopy.sensorKicker}。${educationMetric}。${educationCopy.sensorAction}`);
  elements.educationSensorButton.classList.toggle("active", state.active && !state.returning && state.depth >= 20);
  document.documentElement.style.setProperty("--depth-progress", progress.toFixed(4));
}

function scan() {
  if (!state.active || state.returning) {
    showEvent(state.language === "en" ? "SONAR SCAN" : "声呐扫描", state.language === "en" ? "Scanning is unavailable before the mission starts or during return." : "任务未开始或正在返航时，无法继续扫描。");
    return;
  }
  if (!state.equipment.sonar) {
    showEvent(state.language === "en" ? "SONAR NOT INSTALLED" : "声呐未安装", state.language === "en" ? "Install the PULSE SONAR MODULE in the SONAR BAY first." : "请先将「脉冲声呐模块」安装至「声呐舱」。");
    return;
  }
  const now = performance.now();
  if (now - state.lastScanAt < 1100) return;
  state.lastScanAt = now;
  state.sonarPulse = 1;
  playPing();
  triggerHaptic([18, 34, 26]);
  sendWearableEvent("sonar", .72);
  const scanZoneKey = getZone().key;
  if (state.scannedProfiles.has(scanZoneKey)) {
    showEvent(
      state.language === "en" ? "LAYER ALREADY RECORDED" : "本层已完成扫描",
      state.language === "en" ? "This water-layer dossier is already recorded. Reopening it now; descend to the next layer for a new record." : "本水层图鉴已经记录，现在为你重新打开；请下潜至下一水层完成新的扫描。",
    );
    window.setTimeout(() => openSpeciesCard(scanZoneKey), 280);
    return;
  }
  unlockSpeciesProfile(scanZoneKey, true);
  state.scans = state.scannedProfiles.size;
  registerEchoFragment(state.scans);
  const fragments = state.language === "en"
    ? [
      "Upper-water life is confirmed. The whale-shark dossier is ready; continue toward the twilight zone.",
      "The upper twilight migration corridor is recorded. Continue toward the lower twilight-zone deep-listening exhibit.",
      "Deep acoustic life is recorded. One water layer remains: the midnight zone.",
      "The midnight-zone echo is recorded. All four species dossiers are now confirmed by sonar.",
    ]
    : [
      "日光层生命活动已确认，鲸鲨图鉴已经生成；接下来前往暮光层。",
      "暮光层上段的昼夜垂直迁移通道已记录；接下来前往暮光层下段。",
      "深海声学生命线索已记录；还剩午夜层需要扫描。",
      "午夜层回声已记录，四个水层的生物图鉴均已获得声呐确认。",
    ];
  showEvent(state.language === "en" ? `WATER-LAYER RECORD ${state.scans}/4` : `水层记录 ${state.scans}/4`, fragments[state.scans - 1]);
  window.setTimeout(() => openSpeciesCard(scanZoneKey), 520);
}

function choose(choice) {
  state.choice = choice;
  state.returning = true;
  state.targetDepth = 0;
  elements.choicePanel.classList.add("hidden");
  showEvent(
    state.language === "en"
      ? (choice === "record" ? "SITE RECORDED" : "BEACON RECOVERED")
      : (choice === "record" ? "现场已记录" : "信标已回收"),
    state.language === "en"
      ? (choice === "record" ? "You leave the habitat undisturbed. Its living signal remains visible beside the echo route during return." : "You carefully detach the beacon. The return echo map will preserve the empty anchor point.")
      : (choice === "record" ? "你选择不扰动栖地。返航途中，回声路线旁仍能看到它持续的生命信号。" : "你谨慎地拆下信标。返航途中，回声路线会保留那个空出的锚点。"),
    5200,
  );
}

function updateMotion(delta) {
  const descending = state.keys.has("ArrowDown") || state.keys.has("KeyW");
  const ascending = state.keys.has("ArrowUp") || state.keys.has("KeyS");
  const modifier = (state.reducedIntensity ? 0.62 : state.experienceMode === "explorer" ? .78 : 1) * (state.stabilizing ? .52 : 1);

  if (state.active && !state.completed) {
    if (state.returning) {
      state.targetDepth = Math.max(0, state.targetDepth - 70 * delta * modifier);
    } else {
      if (descending) state.targetDepth = Math.min(1120, state.targetDepth + 105 * delta * modifier);
      if (ascending) state.targetDepth = Math.max(0, state.targetDepth - 105 * delta * modifier);
    }
  }

  const previousDepth = state.depth;
  state.depth += (state.targetDepth - state.depth) * Math.min(1, delta * 2.1);
  state.depth = Math.max(0, Math.min(1120, state.depth));
  const scanGate = [
    { boundary: 200, hold: 198, key: "sunlit", en: "Scan the 0–200m sunlight zone before entering the twilight zone.", zh: "进入暮光层前，请先扫描 0–200m 日光层并打开鲸鲨图鉴。" },
    { boundary: 600, hold: 598, key: "twilight", en: "Scan the 200–600m upper twilight-zone segment before entering the lower segment.", zh: "进入暮光层下段前，请先扫描 200–600m 暮光层上段并记录本层图鉴。" },
    { boundary: 1000, hold: 998, key: "deep", en: "Scan the 600–1000m lower twilight-zone segment before entering the midnight zone.", zh: "进入午夜层前，请先扫描 600–1000m 暮光层下段并记录本层图鉴。" },
    { boundary: 1040, hold: 1038, key: "midnight", en: "Scan the midnight zone before approaching the monitoring beacon.", zh: "接近监测信标前，请先扫描午夜层并记录本层图鉴。" },
  ].find((gate) => state.depth >= gate.boundary && !state.scannedProfiles.has(gate.key));
  if (!state.returning && scanGate) {
    state.depth = scanGate.hold;
    state.targetDepth = Math.min(state.targetDepth, scanGate.hold);
    const promptKey = `scan-gate-${scanGate.key}`;
    if (!state.educationPrompted.has(promptKey)) {
      state.educationPrompted.add(promptKey);
      showEvent(state.language === "en" ? "WATER-LAYER SCAN REQUIRED" : "需要完成本层扫描", state.language === "en" ? scanGate.en : scanGate.zh, 4600);
    }
  }
  state.velocity = Math.abs(state.depth - previousDepth) / Math.max(delta, .001);
  state.maxDepth = Math.max(state.maxDepth, state.depth);
  updateZoneExperience();

  const buoyancySupport = state.equipment.buoyancy ? .52 : 1;
  const sensoryLoad = (Math.max(0, state.velocity - 38) * .32 + Math.max(0, state.depth - 580) * .075) * buoyancySupport * (state.reducedIntensity ? .7 : state.experienceMode === "explorer" ? .78 : 1);
  const calibrationSupport = state.stabilizing ? 36 : 0;
  const orientationTarget = Math.max(24, Math.min(100, 100 - sensoryLoad + calibrationSupport));
  state.orientation += (orientationTarget - state.orientation) * Math.min(1, delta * (state.stabilizing ? 4.4 : 1.8));
  state.orientation = Math.max(24, Math.min(100, state.orientation));

  if (!state.orientationPrompted && state.depth >= 640 && state.orientation < 73 && !state.equipment.buoyancy) {
    state.orientationPrompted = true;
    showEvent(state.language === "en" ? "ORIENTATION SHIFT" : "方向感变化", state.language === "en" ? "The current is pulling at your reference frame. Hold SHIFT or CALIBRATE to reorient." : "水流正在拉动你的参考框架。长按 SHIFT 或「校准方向」重新定位。", 4600);
  }

  if (!state.returning && state.depth >= 1040 && state.scannedProfiles.size >= 4 && !state.showedChoice) {
    state.targetDepth = 1040;
    state.showedChoice = true;
    elements.choicePanel.classList.remove("hidden");
    showEvent(state.language === "en" ? "OBSERVATION DECISION" : "观察决策点", state.language === "en" ? "The monitoring beacon is visible. The final action is yours to choose." : "监测信标已出现。最终行动由你决定。");
  }
  if (!state.habitatPrompted && state.depth >= 560 && state.scannedProfiles.size >= 2) {
    state.habitatPrompted = true;
    showEvent(state.language === "en" ? "ECOLOGY ILLUMINATION UNLOCKED" : "生态照明模块已解锁", state.language === "en" ? "Install the ECOLOGY ILLUMINATION MODULE in the ECOLOGY BAY to reveal living edges before deciding." : "现在可将「生态照明模块」安装至「生态观察舱」，在作出决定前看见容易被忽略的生命边界。", 4800);
    renderCards();
  }
  if (!state.returning && state.experienceMode === "explorer" && state.depth >= 30 && !state.educationPrompted.has("cleanup")) {
    state.educationPrompted.add("cleanup");
    showEvent(
      state.language === "en" ? "OPTIONAL PLASTIC PATROL STARTED" : "可选塑料巡护已开始",
      state.language === "en" ? "Select glowing plastic to collect points. Reach 80 to unlock souvenir eligibility where a participating venue has enabled the programme; staff verification and stock apply." : "点击或选择发光塑料获得积分。达到80分后，可在正式参与活动的场馆解锁周边兑换资格，需由工作人员现场核验并以库存为准。",
      5600,
    );
  }
  if (!state.returning && state.experienceMode !== "explorer" && state.depth >= 160 && !state.educationPrompted.has("plastic")) {
    state.educationPrompted.add("plastic");
    showEvent(
      state.language === "en" ? "VISIBLE HUMAN TRACE" : "发现可见的人类痕迹",
      state.language === "en" ? "Plastic fragments are moving through the sunlit current. Observe their route, then open OCEAN ACTION for the pollution learning extension." : "塑料碎片正随日光层水流移动。观察它们的路径，并可打开「海洋行动」查看污染科普。",
      5200,
    );
  }
  if (!state.returning && state.depth >= 40 && !state.educationPrompted.has("acidification")) {
    state.educationPrompted.add("acidification");
    showEvent(
      state.language === "en" ? "CHEMISTRY REQUIRES MONITORING" : "化学变化需要监测",
      state.language === "en" ? "Atmospheric CO₂ first enters through the sea surface and changes seawater chemistry. Open the acidification guide to see why pH must be measured and how mixing can carry this change across depths." : "大气中的二氧化碳首先从海表进入并改变海水化学。打开酸化科普可了解为什么必须测量 pH，以及海水混合如何让这种变化影响不同深度。",
      5600,
    );
  }
  if (state.returning && state.depth < 4 && state.choice && !state.completed) {
    state.completed = true;
    window.setTimeout(() => finishSession(false), 800);
  }
}

function drawSceneArtwork(progress) {
  if (!sceneArtwork.complete || !sceneArtwork.naturalWidth) return;
  const scale = Math.max(width / sceneArtwork.naturalWidth, height / sceneArtwork.naturalHeight);
  const drawWidth = sceneArtwork.naturalWidth * scale;
  const drawHeight = sceneArtwork.naturalHeight * scale;
  const shift = Math.sin(state.time * .00008) * 18 + progress * 42;
  const x = (width - drawWidth) * .5 - shift;
  const y = (height - drawHeight) * .5 + progress * 20;
  ctx.save();
  ctx.globalAlpha = state.reducedIntensity ? .33 : .52 + Math.min(.16, progress * .16);
  ctx.drawImage(sceneArtwork, x, y, drawWidth, drawHeight);
  ctx.restore();
}

function drawGradient(progress) {
  const visualProgress = Math.max(0, progress - (state.equipment.lumen ? .075 : 0));
  const topLight = Math.max(5, 28 - visualProgress * 21);
  const middleLight = Math.max(8, 38 - visualProgress * 25);
  const gradient = ctx.createLinearGradient(0, 0, 0, height);
  gradient.addColorStop(0, `hsl(${207 - visualProgress * 16}, ${62 - visualProgress * 18}%, ${topLight}%)`);
  gradient.addColorStop(.46, `hsl(${201 - visualProgress * 18}, 68%, ${middleLight}%)`);
  gradient.addColorStop(1, `hsl(${221 - visualProgress * 8}, 75%, ${Math.max(3, 13 - visualProgress * 8)}%)`);
  ctx.save();
  ctx.globalAlpha = sceneArtwork.complete ? .61 : 1;
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);
  ctx.restore();
}

function drawSubmersibleViewport() {
  if (!state.active) return;
  ctx.save();
  const edge = ctx.createLinearGradient(0, 0, width, 0);
  edge.addColorStop(0, "rgba(0, 7, 19, .48)");
  edge.addColorStop(.12, "rgba(0, 7, 19, .08)");
  edge.addColorStop(.88, "rgba(0, 7, 19, .08)");
  edge.addColorStop(1, "rgba(0, 7, 19, .48)");
  ctx.fillStyle = edge;
  ctx.fillRect(0, 0, width, height);
  ctx.globalAlpha = state.reducedIntensity ? .22 : .42;
  ctx.strokeStyle = "rgba(163, 237, 243, .65)";
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.moveTo(0, height * .2);
  ctx.quadraticCurveTo(width * .06, height * .1, width * .16, 0);
  ctx.moveTo(width, height * .2);
  ctx.quadraticCurveTo(width * .94, height * .1, width * .84, 0);
  ctx.stroke();
  ctx.fillStyle = "rgba(0, 7, 19, .27)";
  ctx.fillRect(0, height - 45, width, 45);
  ctx.strokeStyle = "rgba(130, 219, 227, .34)";
  ctx.beginPath();
  ctx.moveTo(width * .39, height - 16);
  ctx.lineTo(width * .61, height - 16);
  ctx.stroke();
  ctx.restore();
}

function drawLightRays(progress) {
  if (progress > .67) return;
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  ctx.globalAlpha = (1 - progress) * .13;
  for (let i = 0; i < 4; i += 1) {
    const x = width * (.09 + i * .29) + Math.sin(state.time * .00025 + i) * 60;
    const beam = ctx.createLinearGradient(x, 0, x + 120, height);
    beam.addColorStop(0, "rgba(193,255,247,.45)");
    beam.addColorStop(1, "rgba(61,206,233,0)");
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(x - 28, 0);
    ctx.lineTo(x + 38, 0);
    ctx.lineTo(x + 210, height);
    ctx.lineTo(x - 140, height);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

function drawParticles(progress) {
  ctx.save();
  particles.forEach((particle) => {
    const drift = Math.sin(state.time * .00045 * particle.speed + particle.phase) * 21;
    const travel = (state.time * .000021 * particle.speed + progress * (1.1 + particle.speed)) % 1;
    const y = ((particle.y + travel) % 1) * height;
    const x = particle.x * width + drift;
    const alpha = (.15 + particle.size * .07) * (1 - progress * .35);
    ctx.fillStyle = `hsla(${particle.hue}, 92%, 82%, ${Math.max(.04, alpha)})`;
    ctx.beginPath();
    ctx.arc(x, y, particle.size * (1 + progress * .3), 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.restore();
}

function drawReef(progress) {
  const reefAlpha = Math.max(0, Math.min(1, (progress - .18) * 4)) * Math.max(0, 1 - (progress - .56) * 1.8);
  if (!reefAlpha) return;
  ctx.save();
  ctx.globalAlpha = reefAlpha;
  ctx.translate(0, height * .84);
  ctx.fillStyle = "rgba(3, 27, 51, .92)";
  ctx.beginPath();
  ctx.moveTo(0, 160);
  for (let x = -20; x <= width + 20; x += 36) {
    const y = Math.sin(x * .022 + state.time * .00012) * 18 - 25 - Math.abs(Math.cos(x * .041)) * 64;
    ctx.quadraticCurveTo(x + 18, y - 20, x + 36, y);
  }
  ctx.lineTo(width, 180);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "rgba(76, 222, 204, .34)";
  ctx.lineWidth = 1.3;
  for (let i = 0; i < 14; i += 1) {
    const x = (i / 13) * width;
    const stem = 18 + (i % 4) * 14;
    ctx.beginPath();
    ctx.moveTo(x, 15);
    ctx.bezierCurveTo(x + 10, -stem, x - 18, -stem * 1.6, x + (i % 2 ? 19 : -16), -stem * 2.2);
    ctx.stroke();
  }
  ctx.restore();
}

function drawDeepLife(progress) {
  if (progress < .55) return;
  ctx.save();
  const opacity = Math.min(state.equipment.lumen ? .98 : .75, (progress - .55) * (state.equipment.lumen ? 3.2 : 2.2));
  const x = width * (.67 + Math.sin(state.time * .00014) * .055);
  const y = height * (.43 + Math.cos(state.time * .00017) * .03);
  ctx.globalAlpha = opacity;
  const glow = ctx.createRadialGradient(x, y, 1, x, y, 115);
  glow.addColorStop(0, "rgba(116,255,229,.34)");
  glow.addColorStop(1, "rgba(116,255,229,0)");
  ctx.fillStyle = glow;
  ctx.beginPath(); ctx.arc(x, y, 115, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "rgba(168,255,241,.74)";
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.ellipse(x, y, 29, 10, -.28, 0, Math.PI * 2);
  ctx.stroke();
  for (let i = 0; i < 5; i += 1) {
    ctx.beginPath();
    ctx.moveTo(x + 18, y + (i - 2) * 3);
    ctx.bezierCurveTo(x + 65, y - 37 + i * 14, x + 98, y + 30 + i * 5, x + 132, y - 12 + i * 5);
    ctx.stroke();
  }
  if (state.equipment.lumen) {
    ctx.fillStyle = "rgba(157, 255, 238, .72)";
    for (let i = 0; i < 12; i += 1) {
      const angle = i * (Math.PI * 2 / 12) + state.time * .0006;
      ctx.beginPath();
      ctx.arc(x + Math.cos(angle) * (42 + (i % 3) * 12), y + Math.sin(angle) * (25 + (i % 4) * 9), 1.4, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

function drawZoneCreatures() {
  if (!state.active) return;
  const zone = getZone();
  const pulse = state.reducedIntensity ? .48 : .78;
  ctx.save();

  if (zone.key === "sunlit") {
    const whaleX = width * (.04 + ((state.time * .000018) % 1.12));
    const whaleY = height * (.36 + Math.sin(state.time * .0002) * .03);
    ctx.globalAlpha = pulse * .7;
    ctx.fillStyle = "rgba(76, 136, 157, .72)";
    ctx.strokeStyle = "rgba(195, 244, 248, .7)";
    ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.ellipse(whaleX, whaleY, 100, 29, -.04, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(whaleX - 92, whaleY); ctx.lineTo(whaleX - 132, whaleY - 32); ctx.lineTo(whaleX - 119, whaleY + 3); ctx.lineTo(whaleX - 137, whaleY + 28); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(whaleX - 12, whaleY - 25); ctx.lineTo(whaleX + 14, whaleY - 57); ctx.lineTo(whaleX + 32, whaleY - 18); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(whaleX + 10, whaleY + 20); ctx.lineTo(whaleX + 55, whaleY + 49); ctx.lineTo(whaleX + 35, whaleY + 11); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "rgba(224, 255, 246, .66)";
    for (let spot = 0; spot < 26; spot += 1) {
      const spotX = whaleX - 55 + (spot % 9) * 14 + Math.sin(spot * 4) * 3;
      const spotY = whaleY - 12 + Math.floor(spot / 9) * 11 + Math.cos(spot * 3) * 3;
      ctx.beginPath(); ctx.arc(spotX, spotY, spot % 3 === 0 ? 2.2 : 1.3, 0, Math.PI * 2); ctx.fill();
    }

    const mantaX = width * (.78 + Math.sin(state.time * .00013) * .07);
    const mantaY = height * (.61 + Math.cos(state.time * .00019) * .03);
    ctx.globalAlpha = pulse * .58;
    ctx.fillStyle = "rgba(32, 75, 99, .78)";
    ctx.beginPath();
    ctx.moveTo(mantaX - 54, mantaY); ctx.quadraticCurveTo(mantaX - 10, mantaY - 36, mantaX, mantaY - 6);
    ctx.quadraticCurveTo(mantaX + 20, mantaY - 37, mantaX + 60, mantaY + 2);
    ctx.quadraticCurveTo(mantaX + 13, mantaY + 17, mantaX, mantaY + 8);
    ctx.quadraticCurveTo(mantaX - 22, mantaY + 18, mantaX - 54, mantaY); ctx.fill();
    ctx.strokeStyle = "rgba(178, 237, 237, .55)"; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(mantaX + 3, mantaY + 8); ctx.quadraticCurveTo(mantaX + 16, mantaY + 45, mantaX + 27, mantaY + 55); ctx.stroke();

    const turtleX = width * (.47 + Math.sin(state.time * .00016) * .06);
    const turtleY = height * (.7 + Math.cos(state.time * .00018) * .028);
    ctx.globalAlpha = pulse * .72;
    ctx.fillStyle = "rgba(76, 134, 106, .8)";
    ctx.strokeStyle = "rgba(189, 240, 202, .58)";
    ctx.beginPath(); ctx.ellipse(turtleX, turtleY, 27, 18, -.16, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(turtleX + 27, turtleY - 4, 10, 7, -.16, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    [[-16, -14], [-16, 14], [12, -17], [12, 17]].forEach(([finX, finY]) => {
      ctx.beginPath(); ctx.ellipse(turtleX + finX, turtleY + finY, 15, 6, finY < 0 ? -.55 : .55, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    });
    ctx.strokeStyle = "rgba(205, 250, 210, .45)";
    for (let line = -1; line <= 1; line += 1) {
      ctx.beginPath(); ctx.moveTo(turtleX - 15, turtleY + line * 7); ctx.lineTo(turtleX + 15, turtleY + line * 5); ctx.stroke();
    }

    const reefSharkX = width * (.92 - ((state.time * .000025) % .82));
    const reefSharkY = height * (.2 + Math.sin(state.time * .00022) * .04);
    ctx.globalAlpha = pulse * .44;
    ctx.fillStyle = "rgba(26, 72, 92, .78)";
    ctx.strokeStyle = "rgba(180, 240, 239, .48)";
    ctx.beginPath(); ctx.ellipse(reefSharkX, reefSharkY, 54, 13, .02, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(reefSharkX - 48, reefSharkY); ctx.lineTo(reefSharkX - 76, reefSharkY - 18); ctx.lineTo(reefSharkX - 70, reefSharkY + 2); ctx.lineTo(reefSharkX - 78, reefSharkY + 16); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(reefSharkX + 4, reefSharkY - 11); ctx.lineTo(reefSharkX + 21, reefSharkY - 33); ctx.lineTo(reefSharkX + 28, reefSharkY - 9); ctx.closePath(); ctx.fill();

    const humpbackX = width * (.22 + Math.sin(state.time * .00006) * .05);
    const humpbackY = height * (.17 + Math.cos(state.time * .00008) * .02);
    ctx.globalAlpha = pulse * .2;
    ctx.fillStyle = "rgba(126, 169, 188, .74)";
    ctx.beginPath(); ctx.ellipse(humpbackX, humpbackY, 72, 17, -.05, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(humpbackX - 62, humpbackY); ctx.lineTo(humpbackX - 87, humpbackY - 18); ctx.lineTo(humpbackX - 81, humpbackY); ctx.lineTo(humpbackX - 87, humpbackY + 18); ctx.closePath(); ctx.fill();

    ctx.globalAlpha = pulse * .82;
    for (let fish = 0; fish < 18; fish += 1) {
      const x = width * (.2 + (fish % 6) * .055) + Math.sin(state.time * .0009 + fish) * 9;
      const y = height * (.56 + Math.floor(fish / 6) * .035) + Math.cos(state.time * .001 + fish) * 7;
      ctx.fillStyle = fish % 3 === 0 ? "rgba(255, 180, 102, .9)" : fish % 3 === 1 ? "rgba(116, 225, 255, .88)" : "rgba(255, 238, 136, .86)";
      ctx.beginPath(); ctx.ellipse(x, y, 6, 3.3, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.moveTo(x - 5, y); ctx.lineTo(x - 10, y - 4); ctx.lineTo(x - 10, y + 4); ctx.closePath(); ctx.fill();
    }
  } else if (zone.key === "twilight") {
    ctx.globalAlpha = pulse;
    for (let fish = 0; fish < 30; fish += 1) {
      const lane = Math.floor(fish / 6);
      const x = width * .24 + ((fish * 37 + state.time * .032) % (width * .52));
      const y = height * (.29 + lane * .055) + Math.sin(state.time * .0011 + fish) * 10;
      ctx.fillStyle = "rgba(126, 239, 226, .82)";
      ctx.beginPath();
      ctx.moveTo(x + 9, y);
      ctx.lineTo(x - 6, y - 4);
      ctx.lineTo(x - 1, y);
      ctx.lineTo(x - 6, y + 4);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "rgba(224, 255, 244, .95)";
      ctx.beginPath(); ctx.arc(x + 1, y, 1.2, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = pulse * .62;
    ctx.strokeStyle = "rgba(168, 222, 248, .72)";
    ctx.fillStyle = "rgba(48, 89, 125, .6)";
    for (let fish = 0; fish < 5; fish += 1) {
      const x = width * (.18 + fish * .15) + Math.sin(state.time * .00026 + fish) * 15;
      const y = height * (.7 + Math.cos(state.time * .00021 + fish) * .06);
      ctx.beginPath(); ctx.moveTo(x + 16, y); ctx.lineTo(x - 10, y - 8); ctx.lineTo(x - 16, y); ctx.lineTo(x - 10, y + 8); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x - 4, y - 6); ctx.lineTo(x + 2, y - 17); ctx.lineTo(x + 4, y - 4); ctx.stroke();
    }
    const jellyX = width * (.76 + Math.sin(state.time * .00012) * .025);
    const jellyY = height * (.38 + Math.cos(state.time * .0002) * .035);
    ctx.globalAlpha = pulse * .7;
    ctx.strokeStyle = "rgba(149, 225, 255, .88)";
    ctx.fillStyle = "rgba(122, 219, 255, .16)";
    ctx.beginPath(); ctx.ellipse(jellyX, jellyY, 27, 15, 0, Math.PI, Math.PI * 2); ctx.fill(); ctx.stroke();
    for (let tentacle = 0; tentacle < 5; tentacle += 1) {
      ctx.beginPath();
      ctx.moveTo(jellyX - 18 + tentacle * 9, jellyY + 1);
      ctx.bezierCurveTo(jellyX - 22 + tentacle * 10, jellyY + 24, jellyX + 16 - tentacle * 5, jellyY + 40, jellyX - 13 + tentacle * 8, jellyY + 57);
      ctx.stroke();
    }

    const squidX = width * (.33 + Math.sin(state.time * .00014) * .045);
    const squidY = height * (.48 + Math.cos(state.time * .00017) * .05);
    ctx.globalAlpha = pulse * .64;
    ctx.fillStyle = "rgba(89, 101, 171, .68)";
    ctx.strokeStyle = "rgba(192, 206, 255, .65)";
    ctx.beginPath(); ctx.ellipse(squidX, squidY, 18, 34, -.12, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    for (let arm = 0; arm < 6; arm += 1) {
      ctx.beginPath(); ctx.moveTo(squidX - 11 + arm * 4, squidY + 25); ctx.bezierCurveTo(squidX - 25 + arm * 5, squidY + 47, squidX + 16 - arm * 3, squidY + 58, squidX - 10 + arm * 5, squidY + 76); ctx.stroke();
    }

    ctx.globalAlpha = pulse * .5;
    ctx.strokeStyle = "rgba(151, 245, 255, .65)";
    for (let colony = 0; colony < 3; colony += 1) {
      const baseX = width * (.52 + colony * .08) + Math.sin(state.time * .00018 + colony) * 12;
      const baseY = height * (.2 + colony * .07);
      for (let bell = 0; bell < 5; bell += 1) {
        ctx.beginPath(); ctx.arc(baseX + bell * 10, baseY + Math.sin(state.time * .0008 + bell) * 8, 4, Math.PI, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(baseX + bell * 10, baseY + 1); ctx.lineTo(baseX + bell * 10, baseY + 14); ctx.stroke();
      }
    }
  } else if (zone.key === "deep") {
    const x = width * (.57 + Math.sin(state.time * .00012) * .045);
    const y = height * (.42 + Math.cos(state.time * .00017) * .035);
    ctx.globalAlpha = pulse;
    ctx.fillStyle = "rgba(47, 31, 74, .76)";
    ctx.strokeStyle = "rgba(174, 127, 255, .78)";
    ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.ellipse(x, y, 31, 20, -.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "rgba(176, 232, 255, .95)";
    ctx.beginPath(); ctx.arc(x - 8, y - 4, 3.6, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(x + 8, y - 4, 3.6, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "rgba(198, 163, 255, .72)";
    for (let arm = 0; arm < 8; arm += 1) {
      ctx.beginPath();
      ctx.moveTo(x - 18 + arm * 5, y + 12);
      ctx.bezierCurveTo(x - 40 + arm * 8, y + 43, x + 18 - arm * 3, y + 50, x - 25 + arm * 8, y + 70);
      ctx.stroke();
    }

    const whaleX = width * (1.16 - ((state.time * .000012) % 1.34));
    const whaleY = height * (.25 + Math.sin(state.time * .00011) * .025);
    ctx.globalAlpha = pulse * .28;
    ctx.fillStyle = "rgba(128, 151, 178, .7)";
    ctx.strokeStyle = "rgba(212, 234, 245, .42)";
    ctx.beginPath(); ctx.ellipse(whaleX, whaleY, 134, 31, .03, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(whaleX + 121, whaleY); ctx.lineTo(whaleX + 160, whaleY - 25); ctx.lineTo(whaleX + 153, whaleY); ctx.lineTo(whaleX + 160, whaleY + 25); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(whaleX - 25, whaleY + 21); ctx.lineTo(whaleX - 70, whaleY + 50); ctx.lineTo(whaleX - 48, whaleY + 12); ctx.closePath(); ctx.fill();
    ctx.globalAlpha = pulse * .3;
    ctx.strokeStyle = "rgba(180, 228, 255, .66)";
    for (let ring = 0; ring < 3; ring += 1) {
      const radius = 38 + ((state.time * .035 + ring * 42) % 130);
      ctx.beginPath(); ctx.arc(whaleX - 118, whaleY - 2, radius, 0, Math.PI * 2); ctx.stroke();
    }

    const dragonX = width * (.24 + Math.sin(state.time * .00018) * .035);
    const dragonY = height * (.66 + Math.cos(state.time * .00023) * .04);
    ctx.globalAlpha = pulse * .8;
    ctx.strokeStyle = "rgba(245, 92, 148, .8)";
    ctx.fillStyle = "rgba(39, 22, 50, .84)";
    ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.ellipse(dragonX, dragonY, 39, 7, -.14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(dragonX - 36, dragonY); ctx.lineTo(dragonX - 57, dragonY - 13); ctx.lineTo(dragonX - 53, dragonY + 10); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "rgba(255, 166, 205, .95)";
    for (let light = 0; light < 9; light += 1) { ctx.beginPath(); ctx.arc(dragonX - 18 + light * 5, dragonY + Math.sin(light) * 4, 1.25, 0, Math.PI * 2); ctx.fill(); }

    const eelX = width * (.76 + Math.sin(state.time * .00012) * .035);
    const eelY = height * (.7 + Math.cos(state.time * .00018) * .03);
    ctx.globalAlpha = pulse * .52;
    ctx.strokeStyle = "rgba(125, 244, 206, .78)";
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(eelX - 72, eelY); ctx.bezierCurveTo(eelX - 34, eelY - 42, eelX + 20, eelY + 38, eelX + 67, eelY - 8); ctx.stroke();
    ctx.fillStyle = "rgba(169, 255, 223, .9)"; ctx.beginPath(); ctx.arc(eelX + 68, eelY - 9, 5, 0, Math.PI * 2); ctx.fill();

    ctx.globalAlpha = pulse * .62;
    ctx.strokeStyle = "rgba(126, 213, 255, .52)";
    for (let jelly = 0; jelly < 4; jelly += 1) {
      const x = width * (.35 + jelly * .1) + Math.sin(state.time * .0002 + jelly) * 9;
      const y = height * (.78 + Math.cos(state.time * .00018 + jelly) * .024);
      ctx.beginPath(); ctx.ellipse(x, y, 9, 16, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x, y - 14); ctx.lineTo(x, y + 14); ctx.stroke();
    }
  } else {
    const x = width * (.55 + Math.sin(state.time * .0001) * .025);
    const y = height * (.47 + Math.cos(state.time * .00013) * .02);
    ctx.globalAlpha = pulse;
    ctx.fillStyle = "rgba(7, 13, 27, .94)";
    ctx.strokeStyle = "rgba(83, 155, 184, .58)";
    ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.ellipse(x, y, 44, 24, .1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x - 38, y); ctx.lineTo(x - 67, y - 17); ctx.lineTo(x - 58, y + 12); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "rgba(160, 236, 255, .95)";
    ctx.beginPath(); ctx.arc(x + 14, y - 5, 3.2, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "rgba(255, 204, 126, .92)";
    ctx.beginPath(); ctx.moveTo(x + 2, y - 17); ctx.quadraticCurveTo(x + 29, y - 65, x + 42, y - 46); ctx.stroke();
    ctx.fillStyle = "rgba(255, 206, 129, .98)";
    ctx.beginPath(); ctx.arc(x + 42, y - 46, 4, 0, Math.PI * 2); ctx.fill();

    const sharkX = width * (1.08 - ((state.time * .000022) % 1.25));
    const sharkY = height * (.27 + Math.sin(state.time * .00015) * .04);
    ctx.globalAlpha = pulse * .5;
    ctx.fillStyle = "rgba(20, 42, 63, .82)";
    ctx.strokeStyle = "rgba(102, 183, 205, .58)";
    ctx.beginPath(); ctx.ellipse(sharkX, sharkY, 77, 19, -.02, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(sharkX + 65, sharkY); ctx.lineTo(sharkX + 101, sharkY - 26); ctx.lineTo(sharkX + 91, sharkY + 3); ctx.lineTo(sharkX + 104, sharkY + 24); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(sharkX - 6, sharkY - 15); ctx.lineTo(sharkX + 19, sharkY - 49); ctx.lineTo(sharkX + 30, sharkY - 13); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(sharkX - 9, sharkY + 14); ctx.lineTo(sharkX + 22, sharkY + 40); ctx.lineTo(sharkX + 10, sharkY + 10); ctx.closePath(); ctx.fill();

    const squidX = width * (.18 + Math.sin(state.time * .00009) * .035);
    const squidY = height * (.54 + Math.cos(state.time * .00012) * .025);
    ctx.globalAlpha = pulse * .24;
    ctx.fillStyle = "rgba(71, 43, 93, .78)";
    ctx.strokeStyle = "rgba(167, 116, 219, .55)";
    ctx.beginPath(); ctx.ellipse(squidX, squidY, 26, 48, -.18, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    for (let arm = 0; arm < 7; arm += 1) {
      ctx.beginPath(); ctx.moveTo(squidX - 16 + arm * 5, squidY + 36); ctx.bezierCurveTo(squidX - 35 + arm * 7, squidY + 77, squidX + 24 - arm * 5, squidY + 82, squidX - 13 + arm * 6, squidY + 109); ctx.stroke();
    }

    const octoX = width * (.74 + Math.sin(state.time * .00012) * .035);
    const octoY = height * (.72 + Math.cos(state.time * .00015) * .03);
    ctx.globalAlpha = pulse * .68;
    ctx.fillStyle = "rgba(172, 121, 224, .56)";
    ctx.strokeStyle = "rgba(226, 193, 255, .62)";
    ctx.beginPath(); ctx.ellipse(octoX, octoY, 19, 17, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(octoX - 17, octoY - 13, 18, 9, -.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(octoX + 17, octoY - 13, 18, 9, .5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    for (let arm = 0; arm < 6; arm += 1) {
      ctx.beginPath(); ctx.moveTo(octoX - 11 + arm * 4, octoY + 12); ctx.bezierCurveTo(octoX - 22 + arm * 5, octoY + 28, octoX + 18 - arm * 4, octoY + 34, octoX - 14 + arm * 5, octoY + 45); ctx.stroke();
    }

    const tripodX = width * .36;
    const tripodY = height * .82;
    ctx.globalAlpha = pulse * .6;
    ctx.strokeStyle = "rgba(164, 213, 227, .62)";
    ctx.fillStyle = "rgba(28, 56, 76, .85)";
    ctx.beginPath(); ctx.ellipse(tripodX, tripodY - 14, 18, 6, -.08, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    [[-13, 26], [0, 36], [13, 25]].forEach(([offset, length]) => { ctx.beginPath(); ctx.moveTo(tripodX + offset * .2, tripodY - 10); ctx.lineTo(tripodX + offset, tripodY + length); ctx.stroke(); });

    ctx.globalAlpha = pulse * .7;
    ctx.fillStyle = "rgba(200, 242, 255, .72)";
    for (let creature = 0; creature < 24; creature += 1) {
      const x = width * (.5 + (creature % 8) * .025) + Math.sin(state.time * .001 + creature) * 5;
      const y = height * (.75 + Math.floor(creature / 8) * .026) + Math.cos(state.time * .0012 + creature) * 4;
      ctx.beginPath(); ctx.arc(x, y, creature % 3 === 0 ? 2 : 1.1, 0, Math.PI * 2); ctx.fill();
    }
  }
  ctx.restore();
}

function drawObservationLife(progress) {
  if (!state.discoveries.length) return;
  ctx.save();
  const visibility = state.equipment.lumen ? .92 : .58;

  if (state.discoveries.some((item) => item.kind === "shoal")) {
    const schoolX = width * (.34 + Math.sin(state.time * .00012) * .07);
    const schoolY = height * (.53 + Math.cos(state.time * .00016) * .025);
    ctx.globalAlpha = visibility * Math.min(1, progress * 2.8);
    ctx.fillStyle = "rgba(171, 255, 243, .9)";
    for (let fish = 0; fish < 22; fish += 1) {
      const wave = Math.sin(state.time * .0012 + fish * 1.7) * 5;
      const x = schoolX + (fish % 6) * 23 + Math.floor(fish / 6) * 9;
      const y = schoolY + Math.floor(fish / 6) * 14 + wave;
      ctx.beginPath();
      ctx.moveTo(x + 9, y);
      ctx.lineTo(x - 6, y - 4);
      ctx.lineTo(x - 1, y);
      ctx.lineTo(x - 6, y + 4);
      ctx.closePath();
      ctx.fill();
    }
  }

  if (state.discoveries.some((item) => item.kind === "jelly")) {
    const x = width * (.73 + Math.sin(state.time * .00011) * .025);
    const y = height * (.32 + Math.sin(state.time * .00019) * .055);
    ctx.globalAlpha = visibility * Math.min(1, Math.max(0, progress - .22) * 3.4);
    ctx.strokeStyle = "rgba(149, 225, 255, .88)";
    ctx.fillStyle = "rgba(122, 219, 255, .13)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.ellipse(x, y, 23, 13, 0, Math.PI, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    for (let tentacle = 0; tentacle < 5; tentacle += 1) {
      ctx.beginPath();
      ctx.moveTo(x - 15 + tentacle * 7, y + 1);
      ctx.bezierCurveTo(x - 18 + tentacle * 9, y + 25, x + 14 - tentacle * 4, y + 35, x - 12 + tentacle * 8, y + 47);
      ctx.stroke();
    }
  }

  if (state.discoveries.some((item) => item.kind === "anemone")) {
    const x = width * .22;
    const y = height * .78;
    ctx.globalAlpha = visibility * Math.min(1, Math.max(0, progress - .42) * 3.4);
    ctx.strokeStyle = "rgba(118, 255, 216, .85)";
    ctx.lineWidth = 1.4;
    for (let stem = 0; stem < 12; stem += 1) {
      const startX = x + (stem - 6) * 6;
      const sway = Math.sin(state.time * .001 + stem) * 11;
      ctx.beginPath();
      ctx.moveTo(startX, y + 18);
      ctx.bezierCurveTo(startX - 10, y - 10, startX + sway, y - 28, startX + sway * 1.2, y - 52 - (stem % 3) * 8);
      ctx.stroke();
    }
  }
  ctx.restore();
}

function drawBeacon(progress) {
  if (progress < .6) return;
  if (state.returning && state.choice === "recover") return;
  const revealed = state.scannedProfiles.size >= 4;
  const x = width * .5;
  const y = height * .64;
  ctx.save();
  ctx.globalAlpha = revealed ? .94 : .19;
  const glow = ctx.createRadialGradient(x, y, 0, x, y, revealed ? 105 : 45);
  glow.addColorStop(0, "rgba(255,197,112,.85)");
  glow.addColorStop(1, "rgba(255,197,112,0)");
  ctx.fillStyle = glow;
  ctx.beginPath(); ctx.arc(x, y, revealed ? 105 : 45, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "rgba(211, 236, 232, .7)";
  ctx.fillRect(x - 8, y - 19, 16, 39);
  ctx.fillStyle = "#ffca83";
  ctx.beginPath(); ctx.arc(x, y - 21, 6, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "rgba(137,255,231,.75)";
  ctx.beginPath(); ctx.moveTo(x - 21, y + 20); ctx.lineTo(x + 21, y + 20); ctx.stroke();
  ctx.restore();
}

function drawEchoMemory() {
  if (!state.echoes.length) return;
  const centerX = width * .5;
  const centerY = height * .48;
  ctx.save();
  ctx.lineWidth = 1.15;
  ctx.setLineDash([5, 7]);

  state.echoes.forEach((echo, index) => {
    const reveal = Math.min(1, Math.max(0, (state.time - echo.createdAt) / 900));
    const x = centerX + echo.x * width;
    const y = centerY + echo.y * height;
    ctx.globalAlpha = (.28 + reveal * .42) * (state.reducedIntensity ? .65 : 1);
    ctx.strokeStyle = echo.kind === "life" ? "rgba(164,255,237,.92)" : "rgba(152,224,255,.82)";

    if (index > 0) {
      const previous = state.echoes[index - 1];
      ctx.beginPath();
      ctx.moveTo(centerX + previous.x * width, centerY + previous.y * height);
      ctx.quadraticCurveTo(centerX + (previous.x + echo.x) * width * .5, centerY + (previous.y + echo.y) * height * .5 - 22, x, y);
      ctx.stroke();
    }

    ctx.setLineDash([]);
    if (echo.kind === "reef") {
      ctx.beginPath();
      ctx.arc(x, y, 17 + reveal * 12, Math.PI * .16, Math.PI * 1.1);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(x + 9, y - 2, 8 + reveal * 7, Math.PI * .65, Math.PI * 1.6);
      ctx.stroke();
    } else if (echo.kind === "current") {
      for (let line = 0; line < 3; line += 1) {
        ctx.beginPath();
        ctx.moveTo(x - 22, y + line * 7 - 8);
        ctx.bezierCurveTo(x - 5, y - 17 + line * 8, x + 5, y + 17 + line * 3, x + 29, y + line * 7 - 8);
        ctx.stroke();
      }
    } else {
      ctx.fillStyle = "rgba(168,255,241,.88)";
      for (let dot = 0; dot < 7; dot += 1) {
        const angle = dot * (Math.PI * 2 / 7) + state.time * .0005;
        ctx.beginPath();
        ctx.arc(x + Math.cos(angle) * (8 + dot % 3 * 5), y + Math.sin(angle) * (7 + dot % 2 * 6), 1.5 + reveal, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.setLineDash([5, 7]);
  });

  if (state.echoes.length >= 4) {
    const finalEcho = state.echoes[state.echoes.length - 1];
    ctx.globalAlpha = .54;
    ctx.strokeStyle = "rgba(255,202,131,.82)";
    ctx.beginPath();
    ctx.moveTo(centerX + finalEcho.x * width, centerY + finalEcho.y * height);
    ctx.quadraticCurveTo(width * .55, height * .53, width * .5, height * .64);
    ctx.stroke();
  }
  ctx.restore();
}

function drawReturnConsequence(progress) {
  if (!state.returning || !state.choice || progress < .55) return;
  const x = width * .5;
  const y = height * .64;
  const alpha = Math.min(.92, (progress - .55) * 3.1);
  ctx.save();
  ctx.globalAlpha = alpha;

  if (state.choice === "record") {
    const glow = ctx.createRadialGradient(x, y, 5, x, y, 105);
    glow.addColorStop(0, "rgba(141,255,231,.33)");
    glow.addColorStop(1, "rgba(141,255,231,0)");
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(x, y, 105, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "rgba(169,255,238,.9)";
    for (let dot = 0; dot < 18; dot += 1) {
      const angle = dot * (Math.PI * 2 / 18) + state.time * .00035;
      ctx.beginPath();
      ctx.arc(x + Math.cos(angle) * (25 + dot % 4 * 12), y + Math.sin(angle) * (18 + dot % 3 * 13), 1.2, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    const voidGlow = ctx.createRadialGradient(x, y, 8, x, y, 88);
    voidGlow.addColorStop(0, "rgba(0,5,15,.92)");
    voidGlow.addColorStop(.55, "rgba(0,9,23,.52)");
    voidGlow.addColorStop(1, "rgba(0,9,23,0)");
    ctx.fillStyle = voidGlow;
    ctx.beginPath(); ctx.arc(x, y, 88, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "rgba(255,202,131,.48)";
    ctx.lineWidth = 1.1;
    for (let crack = 0; crack < 5; crack += 1) {
      const angle = crack * (Math.PI * 2 / 5) + .28;
      ctx.beginPath();
      ctx.moveTo(x + Math.cos(angle) * 10, y + Math.sin(angle) * 10);
      ctx.lineTo(x + Math.cos(angle + .1) * 36, y + Math.sin(angle + .1) * 36);
      ctx.lineTo(x + Math.cos(angle - .14) * 52, y + Math.sin(angle - .14) * 52);
      ctx.stroke();
    }
  }
  ctx.restore();
}

function drawOrientationDrift() {
  const strain = Math.max(0, Math.min(1, (76 - state.orientation) / 52));
  if (!strain || state.reducedIntensity) return;
  const sway = Math.sin(state.time * .0016) * strain;
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  ctx.globalAlpha = strain * .18;
  const wash = ctx.createLinearGradient(0, 0, width, height);
  wash.addColorStop(0, "rgba(140,215,255,.34)");
  wash.addColorStop(.5, "rgba(0,0,0,0)");
  wash.addColorStop(1, "rgba(109,165,255,.3)");
  ctx.fillStyle = wash;
  ctx.fillRect(0, 0, width, height);
  ctx.strokeStyle = "rgba(184,231,255,.68)";
  ctx.lineWidth = 1.1;
  for (let ring = 0; ring < 3; ring += 1) {
    ctx.beginPath();
    ctx.ellipse(width * .5 + sway * 34, height * .55 - sway * 22, 85 + ring * 58, 34 + ring * 19, sway * .16, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
}

function drawSonar() {
  if (state.sonarPulse <= 0) return;
  const radius = (1 - state.sonarPulse) * Math.max(width, height) * .55;
  ctx.save();
  ctx.globalAlpha = state.sonarPulse * .6;
  ctx.strokeStyle = "#c9fff6";
  ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.arc(width / 2, height * .57, radius, 0, Math.PI * 2); ctx.stroke();
  ctx.restore();
}

function drawEducationSignals(progress) {
  if (!state.active || state.returning) return;
  ctx.save();

  if (state.experienceMode !== "explorer" && progress > .07 && progress < .34) {
    const visibility = state.reducedIntensity ? .34 : .58;
    const drift = Math.sin(state.time * .00035) * 18;
    const bottleX = width * .72 + drift;
    const bottleY = height * (.3 + Math.sin(state.time * .00022) * .035);
    ctx.globalAlpha = visibility;
    ctx.strokeStyle = "rgba(255, 211, 149, .82)";
    ctx.lineWidth = 1.5;
    ctx.save();
    ctx.translate(bottleX, bottleY);
    ctx.rotate(.26 + Math.sin(state.time * .0003) * .08);
    ctx.strokeRect(-9, -24, 18, 43);
    ctx.strokeRect(-4, -32, 8, 8);
    ctx.beginPath(); ctx.moveTo(-8, 5); ctx.lineTo(8, 5); ctx.stroke();
    ctx.restore();

    const bagX = width * .61 - drift * .35;
    const bagY = height * (.67 + Math.cos(state.time * .00025) * .03);
    ctx.strokeStyle = "rgba(213, 242, 247, .65)";
    ctx.beginPath();
    ctx.moveTo(bagX - 24, bagY - 20); ctx.quadraticCurveTo(bagX, bagY - 31, bagX + 24, bagY - 20);
    ctx.lineTo(bagX + 20, bagY + 24); ctx.quadraticCurveTo(bagX, bagY + 34, bagX - 21, bagY + 23); ctx.closePath(); ctx.stroke();
    ctx.beginPath(); ctx.arc(bagX, bagY - 20, 12, Math.PI, 0); ctx.stroke();
  }

  ctx.restore();
}

function render() {
  const progress = state.depth / 1200;
  drawSceneArtwork(progress);
  drawGradient(progress);
  drawSubmersibleViewport();
  drawLightRays(progress);
  drawParticles(progress);
  drawReef(progress);
  drawZoneCreatures();
  drawDeepLife(progress);
  drawObservationLife(progress);
  drawEducationSignals(progress);
  drawEchoMemory();
  drawBeacon(progress);
  drawReturnConsequence(progress);
  drawOrientationDrift();
  drawSonar();
}

function wrapReportText(context, text, x, y, maxWidth, lineHeight, maxLines = 4) {
  const words = state.language === "en" ? String(text).split(/\s+/) : Array.from(String(text));
  let line = "";
  let lineCount = 0;
  words.forEach((word, index) => {
    if (lineCount >= maxLines) return;
    const spacer = state.language === "en" && line ? " " : "";
    const testLine = `${line}${spacer}${word}`;
    if (context.measureText(testLine).width > maxWidth && line) {
      context.fillText(line, x, y + lineCount * lineHeight);
      line = word;
      lineCount += 1;
    } else {
      line = testLine;
    }
    if (index === words.length - 1 && lineCount < maxLines) context.fillText(line, x, y + lineCount * lineHeight);
  });
}

function saveFieldReport() {
  const english = state.language === "en";
  const reportCanvas = document.createElement("canvas");
  reportCanvas.width = 1600;
  reportCanvas.height = 1000;
  const reportContext = reportCanvas.getContext("2d");
  const gradient = reportContext.createLinearGradient(0, 0, 1600, 1000);
  gradient.addColorStop(0, "#052c46");
  gradient.addColorStop(.55, "#021a34");
  gradient.addColorStop(1, "#010818");
  reportContext.fillStyle = gradient;
  reportContext.fillRect(0, 0, 1600, 1000);

  reportContext.strokeStyle = "rgba(168,255,241,.16)";
  reportContext.lineWidth = 2;
  [170, 260, 350].forEach((radius) => {
    reportContext.beginPath();
    reportContext.arc(1370, 190, radius, 0, Math.PI * 2);
    reportContext.stroke();
  });
  reportContext.fillStyle = "rgba(168,255,241,.06)";
  for (let index = 0; index < 80; index += 1) {
    const x = (index * 193) % 1600;
    const y = (index * 109) % 1000;
    reportContext.beginPath();
    reportContext.arc(x, y, 2 + (index % 3), 0, Math.PI * 2);
    reportContext.fill();
  }

  reportContext.fillStyle = "#a8fff1";
  reportContext.font = "700 24px Arial";
  reportContext.fillText(english ? "ABYSSAL DESCENT / AQUARIUM FIELD REPORT" : "深渊下潜 / 海洋馆观察报告", 90, 90);
  reportContext.fillStyle = "#eefcfb";
  reportContext.font = '400 66px Georgia, "Times New Roman", serif';
  reportContext.fillText(english ? "A record, not a trophy." : "带回一份记录，而不是战利品。", 90, 178);
  reportContext.fillStyle = "rgba(225,247,245,.65)";
  reportContext.font = "400 22px Arial";
  reportContext.fillText(`${english ? "MISSION" : "任务"} ${state.missionId}  ·  ${english ? "MODE" : "模式"} ${state.experienceMode === "explorer" ? (english ? "EXPLORER" : "探索") : (english ? "RESEARCH" : "科考")}`, 92, 222);

  const metrics = [
    [english ? "MAXIMUM DEPTH" : "最大深度", `${Math.round(state.maxDepth)} M`],
    [english ? "SONAR SCANS" : "声呐扫描", String(state.scans).padStart(2, "0")],
    [english ? "HABITATS" : "生境记录", `${state.discoveries.length} / 4`],
    [english ? "DECISION" : "生态决定", state.choice === "record" ? (english ? "RECORD / LEAVE" : "记录 / 保留") : state.choice === "recover" ? (english ? "RECOVER" : "回收信标") : (english ? "EARLY RETURN" : "提前返航")],
  ];
  metrics.forEach(([label, value], index) => {
    const x = 90 + index * 365;
    reportContext.fillStyle = "rgba(4,22,42,.72)";
    reportContext.fillRect(x, 280, 335, 126);
    reportContext.strokeStyle = "rgba(168,255,241,.2)";
    reportContext.strokeRect(x, 280, 335, 126);
    reportContext.fillStyle = "rgba(218,243,241,.62)";
    reportContext.font = "700 17px Arial";
    reportContext.fillText(label, x + 22, 317);
    reportContext.fillStyle = index === 3 ? "#ffca83" : "#a8fff1";
    reportContext.font = '400 31px Georgia, "Times New Roman", serif';
    reportContext.fillText(value, x + 22, 370);
  });

  reportContext.fillStyle = "#a8fff1";
  reportContext.font = "700 18px Arial";
  reportContext.fillText(english ? "SPECIES DOSSIERS / DEPTH ROUTE" : "生物图鉴 / 深度路线", 90, 478);
  speciesProfiles.forEach((rawProfile, index) => {
    const profile = localizedSpeciesProfile(rawProfile);
    const unlocked = state.unlockedProfiles.has(rawProfile.key);
    const scanned = state.scannedProfiles.has(rawProfile.key);
    const x = 90 + (index % 2) * 735;
    const y = 510 + Math.floor(index / 2) * 145;
    reportContext.fillStyle = unlocked ? "rgba(8,58,72,.58)" : "rgba(3,20,37,.48)";
    reportContext.fillRect(x, y, 695, 118);
    reportContext.strokeStyle = unlocked ? "rgba(168,255,241,.28)" : "rgba(205,249,243,.1)";
    reportContext.strokeRect(x, y, 695, 118);
    reportContext.fillStyle = unlocked ? "#eafcf9" : "rgba(220,243,243,.35)";
    reportContext.font = '400 28px Georgia, "Times New Roman", serif';
    reportContext.fillText(`${scanned ? "◎" : unlocked ? "◇" : "○"} ${profile.name}`, x + 22, y + 42);
    reportContext.fillStyle = "rgba(215,243,241,.56)";
    reportContext.font = "400 17px Arial";
    reportContext.fillText(`${rawProfile.scientific}  ·  ${profile.depth}`, x + 22, y + 75);
    reportContext.fillStyle = scanned ? "#a8fff1" : "rgba(220,243,243,.46)";
    reportContext.font = "700 14px Arial";
    reportContext.fillText(scanned ? (english ? "SONAR CONFIRMED" : "声呐确认") : unlocked ? (english ? "VISUAL ENCOUNTER" : "视觉观察") : (english ? "NOT RECORDED" : "未记录"), x + 22, y + 101);
  });

  reportContext.fillStyle = "rgba(232,252,249,.82)";
  reportContext.font = '400 25px Georgia, "Times New Roman", serif';
  wrapReportText(reportContext, elements.summaryText.textContent || elements.summaryReflection.textContent, 90, 846, 1080, 34, 3);
  reportContext.fillStyle = "rgba(210,239,237,.48)";
  reportContext.font = "400 14px Arial";
  if (state.experienceMode === "explorer") {
    reportContext.fillText(english ? `Plastic Patrol: ${state.cleanupScore} / 150 points · ${state.cleanupCollected.size} / 8 items · venue reward is a prototype demo only.` : `塑料巡护：${state.cleanupScore} / 150 积分 · 已拾取 ${state.cleanupCollected.size} / 8｜场馆奖励仅为原型演示。`, 90, 928);
  }
  reportContext.fillText(english ? "Interpretive sources: NOAA Fisheries · Smithsonian Ocean · MBARI · NOAA OAP · UNEP | Digital prototype; wearable system not fabricated." : "科普信息来源：NOAA Fisheries · Smithsonian Ocean · MBARI · NOAA 海洋酸化项目 · UNEP｜数字原型；实体穿戴设备尚未制造。", 90, 958);

  reportCanvas.toBlob((blob) => {
    if (!blob) return;
    const downloadUrl = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = downloadUrl;
    link.download = `${state.missionId}-${english ? "field-report" : "观察报告"}.png`;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
    const copy = experienceLanguageCopy();
    elements.saveReportButton.classList.add("saved");
    elements.saveReportLabel.textContent = copy.reportSavedButton;
    window.setTimeout(() => {
      elements.saveReportButton.classList.remove("saved");
      elements.saveReportLabel.textContent = experienceLanguageCopy().saveReport;
    }, 2600);
    showEvent(copy.reportSaved, copy.reportSavedText, 4200);
  }, "image/png");
}

function finishSession(early) {
  const english = state.language === "en";
  state.active = false;
  setStabilizing(false);
  state.keys.clear();
  elements.choicePanel.classList.add("hidden");
  elements.summaryScreen.classList.remove("hidden");
  elements.summaryDepth.textContent = `${Math.round(state.maxDepth).toString().padStart(4, "0")} M`;
  elements.summaryScans.textContent = String(state.scans).padStart(2, "0");
  elements.summarySpecies.textContent = `${String(state.discoveries.length).padStart(2, "0")} ${english ? "habitats" : "层"}`;
  elements.summaryChoice.textContent = early
    ? (english ? "Early return" : "提前返航")
    : state.choice === "record"
      ? (english ? "Record and leave" : "记录并保留")
      : (english ? "Recover beacon" : "回收信标");
  elements.summaryMissionId.textContent = state.missionId;
  renderCleanupSummary();
  if (early) {
    elements.summaryTitle.textContent = english ? "You chose to return here." : "你选择在此返航。";
    elements.summaryText.textContent = english
      ? "Pausing, calibrating and ending the session are part of responsible immersion, not a mission failure."
      : "暂停、校准和退出是负责任的沉浸体验的一部分，而不是任务失败。";
  } else if (state.choice === "record") {
    elements.summaryTitle.textContent = english ? "You returned with a record, not a trophy." : "你带回了一份记录，而不是一件战利品。";
    elements.summaryText.textContent = state.equipment.lumen
      ? (english ? "The site remains undisturbed. Ecological illumination makes its living edges visible, so position, condition and signal become observation evidence rather than scenery." : "现场保持未受扰动。生态照明模块让生命边界变得可见，因此它的位置、状态与信号成为观察证据，而不只是风景。")
      : (english ? "The site remains undisturbed. Its position, condition and signal become observation evidence rather than mission background." : "现场保持未受扰动。它的位置、状态与信号成为生态系统的观察证据，而不只是任务背景。");
  } else {
    elements.summaryTitle.textContent = english ? "You returned with the beacon and its consequences." : "你带回了信标，也带回了它的后果。";
    elements.summaryText.textContent = state.equipment.lumen
      ? (english ? "Recovered data can support inquiry, while ecological illumination makes habitat disturbance difficult to overlook in the report." : "回收的数据能够支持调查，而生态照明模块也让栖地受到的扰动在观察报告中难以被忽略。")
      : (english ? "Recovered data can support inquiry, while habitat disturbance remains in this observation record." : "回收的数据能够支持调查，而栖地受到的扰动仍留在本次观察报告中。");
  }
  if (audio) audio.master.gain.setTargetAtTime(0, audio.context.currentTime, .35);
}

function resetSession() {
  Object.assign(state, {
    active: true, depth: 0, maxDepth: 0, targetDepth: 0, velocity: 0, scans: 0,
    lastScanAt: 0, sonarPulse: 0, echoes: [], discoveries: [], orientation: 100, stabilizing: false, orientationPrompted: false, activeZone: null, visitedZones: new Set(), choice: null, returning: false,
    showedChoice: false, completed: false, equipment: {}, cleanupCollected: new Set(), cleanupScore: 0, selectedCard: null, habitatPrompted: false, educationPrompted: new Set(),
    unlockedProfiles: new Set(["sunlit"]), scannedProfiles: new Set(), activeSpeciesKey: "sunlit", speciesCardOpen: false, missionId: generateMissionId(),
  });
  elements.speciesCardScreen.classList.add("hidden");
  elements.summaryScreen.classList.add("hidden");
  elements.choicePanel.classList.add("hidden");
  elements.cleanupSummary.classList.add("hidden");
  if (audio) audio.master.gain.setTargetAtTime(state.muted ? 0 : state.reducedIntensity ? .024 : state.experienceMode === "explorer" ? .042 : .055, audio.context.currentTime, .25);
  elements.stabilizeButton.setAttribute("aria-pressed", "false");
  renderCards();
  renderProductControls();
  renderCleanupGame();
  updateFieldLog();
  showEvent(
    state.language === "en" ? "OBSERVATION CRAFT CALIBRATED" : "观察艇校准完成",
    state.language === "en"
      ? "Step 1/5: install the PULSE SONAR MODULE in the SONAR BAY. Experience intensity remains adjustable throughout the mission."
      : "第 1/5 步：将「脉冲声呐模块」安装至「声呐舱」。任务过程中始终可以调节体验强度。",
    4800,
  );
  requestAnimationFrame(positionStackLab);
}

function animate(now) {
  const delta = Math.min(.06, (now - lastFrame) / 1000);
  lastFrame = now;
  state.time = now;
  if (state.active) updateMotion(delta);
  state.sonarPulse = Math.max(0, state.sonarPulse - delta * 0.75);
  updateInterface();
  updateAudio();
  updateWearableTelemetry(now);
  render();
  requestAnimationFrame(animate);
}

elements.startButton.addEventListener("click", () => {
  makeAudio();
  if (audio?.context.state === "suspended") audio.context.resume();
  elements.startScreen.classList.add("hidden");
  resetSession();
});
elements.restartButton.addEventListener("click", () => { if (audio?.context.state === "suspended") audio.context.resume(); resetSession(); });
elements.scanButton.addEventListener("click", scan);
elements.openSpeciesCardButton.addEventListener("click", () => openSpeciesCard(getZone().key));
elements.speciesCardClose.addEventListener("click", closeSpeciesCard);
elements.saveReportButton.addEventListener("click", saveFieldReport);
elements.experienceModeButton.addEventListener("click", () => setExperienceMode(state.experienceMode === "research" ? "explorer" : "research", true));
document.querySelectorAll("[data-mode]").forEach((button) => button.addEventListener("click", () => setExperienceMode(button.dataset.mode)));
elements.previewOpenButton.addEventListener("click", openVRPreview);
elements.wearableSystemButton.addEventListener("click", openWearableSystem);
elements.wearableSystemOpenButton.addEventListener("click", openWearableSystem);
elements.oceanEducationButton.addEventListener("click", () => openOceanEducation());
elements.oceanEducationOpenButton.addEventListener("click", () => openOceanEducation());
elements.oceanEducationSummaryButton.addEventListener("click", () => openOceanEducation());
elements.educationSensorButton.addEventListener("click", () => openOceanEducation("acidification"));
elements.oceanEducationClose.addEventListener("click", closeOceanEducation);
elements.wearableSystemClose.addEventListener("click", closeWearableSystem);
elements.wearableTabs.addEventListener("click", (event) => {
  const button = event.target.closest("[data-wearable-tab-target]");
  if (!button) return;
  const target = button.dataset.wearableTabTarget;
  document.querySelectorAll("[data-wearable-tab-target]").forEach((tab) => tab.classList.toggle("active", tab === button));
  document.querySelectorAll("[data-wearable-panel]").forEach((panel) => { panel.hidden = panel.dataset.wearablePanel !== target; });
  elements.wearableSystemScreen.querySelector(".wearable-system-content").scrollTop = 0;
});
document.querySelectorAll("[data-zone-marker]").forEach((marker) => marker.addEventListener("click", () => renderWearableZone(marker.dataset.zoneMarker)));
elements.wearableDepthSlider.addEventListener("input", renderWearableLab);
elements.wearableResistanceSlider.addEventListener("input", renderWearableLab);
document.querySelectorAll("[data-current]").forEach((button) => button.addEventListener("click", () => {
  wearableCurrent = button.dataset.current;
  renderWearableLab();
}));
document.querySelectorAll("[data-wearable-event]").forEach((button) => button.addEventListener("click", () => triggerWearableLabEvent(button.dataset.wearableEvent)));
elements.wearableDemoButton.addEventListener("click", runWearableDemo);
elements.wearableLabConnectButton.addEventListener("click", toggleWearableBridge);
elements.vrPreviewClose.addEventListener("click", closeVRPreview);
elements.previewSonarButton.addEventListener("click", triggerPreviewSonar);
elements.previewDepthSlider.addEventListener("input", () => {
  previewDepth = Number(elements.previewDepthSlider.value);
  drawVRPreview(performance.now());
});
elements.vrPreviewViewport.addEventListener("pointermove", (event) => {
  const rect = elements.vrPreviewViewport.getBoundingClientRect();
  previewLookX = ((event.clientX - rect.left) / rect.width - .5) * 2;
  previewLookY = ((event.clientY - rect.top) / rect.height - .5) * 2;
});
elements.previewEnterXRButton.addEventListener("click", async () => {
  closeVRPreview();
  await startXRSession();
});
elements.vrButton.addEventListener("click", () => {
  if (!xrSupported && !xrSession) openVRPreview();
  else toggleXRSession();
});
elements.deviceBridgeButton.addEventListener("click", toggleWearableBridge);
elements.languageSelect.addEventListener("change", () => {
  state.language = elements.languageSelect.value;
  applyLanguage();
});
elements.stabilizeButton.addEventListener("pointerdown", (event) => {
  event.preventDefault();
  setStabilizing(true);
});
elements.soundButton.addEventListener("click", () => {
  state.muted = !state.muted;
  elements.soundButton.setAttribute("aria-pressed", String(!state.muted));
  renderControlLabels();
});
elements.intensityButton.addEventListener("click", () => {
  state.reducedIntensity = !state.reducedIntensity;
  document.body.classList.toggle("reduced-intensity", state.reducedIntensity);
  elements.intensityButton.setAttribute("aria-pressed", String(state.reducedIntensity));
  renderControlLabels();
  showEvent(
    state.language === "en" ? "EXPERIENCE INTENSITY UPDATED" : "体验强度已更新",
    state.language === "en"
      ? (state.reducedIntensity ? "Reduced intensity is active; the complete mission remains available." : "Standard intensity has been restored.")
      : (state.reducedIntensity ? "降低强度已启用，任务仍可完整游玩。" : "标准强度已恢复。"),
  );
});
elements.exitButton.addEventListener("click", () => { if (state.active) finishSession(true); });
elements.deckToggle.addEventListener("click", () => {
  elements.stackLab.classList.toggle("deck-collapsed");
  renderDeckToggleLabel();
  positionStackLab();
});
document.querySelectorAll("[data-choice]").forEach((button) => button.addEventListener("click", () => choose(button.dataset.choice)));

window.addEventListener("keydown", (event) => {
  if (event.code === "Escape" && oceanEducationOpen) {
    closeOceanEducation();
    return;
  }
  if (oceanEducationOpen) return;
  if (event.code === "Escape" && wearableSystemOpen) {
    closeWearableSystem();
    return;
  }
  if (wearableSystemOpen) return;
  if (event.code === "Escape" && state.speciesCardOpen) {
    closeSpeciesCard();
    return;
  }
  if (state.speciesCardOpen) return;
  if (event.code === "Escape" && previewOpen) {
    closeVRPreview();
    return;
  }
  if (previewOpen) {
    if (event.code === "Space") {
      event.preventDefault();
      triggerPreviewSonar();
    }
    return;
  }
  if (["ShiftLeft", "ShiftRight"].includes(event.code)) {
    setStabilizing(true);
    return;
  }
  if (["ArrowDown", "ArrowUp", "Space"].includes(event.code)) event.preventDefault();
  if (event.code === "Space") { scan(); return; }
  if (["ArrowDown", "ArrowUp", "KeyW", "KeyS"].includes(event.code)) state.keys.add(event.code);
});
window.addEventListener("keyup", (event) => {
  if (["ShiftLeft", "ShiftRight"].includes(event.code)) setStabilizing(false);
  state.keys.delete(event.code);
});
window.addEventListener("pointerup", () => setStabilizing(false));
window.addEventListener("pointercancel", () => setStabilizing(false));
window.addEventListener("blur", () => setStabilizing(false));
window.addEventListener("resize", () => {
  resizeCanvas();
  if (previewOpen) resizeVRPreviewCanvas();
  positionStackLab();
  cleanupLayoutSignature = "";
});

if ("ResizeObserver" in window && elements.missionPanel) {
  new ResizeObserver(positionStackLab).observe(elements.missionPanel);
  new ResizeObserver(positionExplorerPanels).observe(elements.cleanupHud);
  new ResizeObserver(positionExplorerPanels).observe(elements.telemetry);
}

if (navigator.serial?.addEventListener) {
  navigator.serial.addEventListener("disconnect", () => disconnectWearableBridge(false));
}

resizeCanvas();
setupStackInteractions();
setupPointerCardDrag();
buildCleanupGame();
renderCards();
updateFieldLog();
updateInterface();
applyLanguage();
refreshXRAvailability();
positionStackLab();
requestAnimationFrame(animate);
