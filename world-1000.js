import * as THREE from "./three.module.min.js";
import { HISTORY_TIMELINE, HISTORY_TIMELINE_SUMMARY, formatHistoricalYear } from "./world-timeline-data.js?v=20";
import { resolvePolityProfile } from "./world-polity-profiles.js?v=15";
import { resolveCapitalLocation } from "./world-capital-locations.js?v=1";
import { chinaPolityFeaturesForYear, chinaPolityLayerForYear } from "./world-china-polity-layers.js?v=4";

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));
const canvas = $("#globeCanvas");
const eventPinLayer = $("#eventPinLayer");
const capitalPinLayer = $("#capitalPinLayer");
const panel = $("#historyPanel");
const loadingScreen = $("#loadingScreen");
const requestedYearText = new URLSearchParams(window.location.search).get("year");
const requestedYear = requestedYearText === null ? 800 : Number(requestedYearText);

const state = {
  timelineIndex: nearestTimelineIndex(Number.isFinite(requestedYear) ? requestedYear : 800),
  observationYear: Number.isFinite(requestedYear) ? requestedYear : 800,
  activeTab: "events",
  mapMode: "overlay",
  autoRotate: false,
  playing: false,
  playTimer: null,
  loadToken: 0,
  loadTimer: null,
  currentGeojson: null,
  currentSnapshotFile: null,
  currentMapYear: null,
  currentChinaLayerId: null,
  activeEventIndex: null,
  targetYaw: null,
  targetPitch: null,
  dragging: false,
  pointerTravel: 0,
  pointerStart: { x: 0, y: 0 },
  lastPointer: { x: 0, y: 0 },
  dragVelocity: { x: 0, y: 0 },
  showAncientPlaces: false,
  showCityReferences: false,
  showCuratedReference: true,
  ancientPlaces: null,
  cityReferences: null,
  ancientPlaceIndex: null,
  cityReferenceIndex: null
};

const geoCache = new Map();
const historicalTextureCache = new Map();
const HISTORICAL_TEXTURE_CACHE_LIMIT = 3;
const eventPoints = new Map();
const capitalPoints = new Map();
const cityDisplayNames = {
  Beijing: "北京", Shanghai: "上海", Guangzhou: "广州", Shenzhen: "深圳", Wuhan: "武汉", Chengdu: "成都", Chongqing: "重庆", Nanjing: "南京", Hangzhou: "杭州", Xian: "西安", "Xi'an": "西安", Tianjin: "天津", Harbin: "哈尔滨", Kunming: "昆明", Lhasa: "拉萨", Urumqi: "乌鲁木齐",
  Tokyo: "东京", Kyoto: "京都", Osaka: "大阪", Seoul: "首尔", Pyongyang: "平壤", Hanoi: "河内", Bangkok: "曼谷", Singapore: "新加坡", Jakarta: "雅加达", Manila: "马尼拉", "Kuala Lumpur": "吉隆坡", Delhi: "德里", Mumbai: "孟买", Kolkata: "加尔各答", Chennai: "金奈", Karachi: "卡拉奇", Kabul: "喀布尔", Dhaka: "达卡", Kathmandu: "加德满都", Colombo: "科伦坡",
  London: "伦敦", Paris: "巴黎", Rome: "罗马", Berlin: "柏林", Madrid: "马德里", Lisbon: "里斯本", Vienna: "维也纳", Prague: "布拉格", Warsaw: "华沙", Budapest: "布达佩斯", Athens: "雅典", Moscow: "莫斯科", "Saint Petersburg": "圣彼得堡", Kyiv: "基辅", Istanbul: "伊斯坦布尔", Ankara: "安卡拉", Amsterdam: "阿姆斯特丹", Brussels: "布鲁塞尔", Copenhagen: "哥本哈根", Stockholm: "斯德哥尔摩", Oslo: "奥斯陆", Helsinki: "赫尔辛基", Dublin: "都柏林", Bucharest: "布加勒斯特", Sofia: "索非亚", Belgrade: "贝尔格莱德", Zagreb: "萨格勒布", Sarajevo: "萨拉热窝", Tirana: "地拉那", Minsk: "明斯克", "Los Angeles": "洛杉矶", "San Diego": "圣迭戈", "San Jose": "圣何塞", "Buenos Aires": "布宜诺斯艾利斯", "Cape Town": "开普敦", "Sao Paulo": "圣保罗", "Mexico City": "墨西哥城", "New York City": "纽约", "Washington, D.C.": "华盛顿",
  Cairo: "开罗", Alexandria: "亚历山大", Tripoli: "的黎波里", Tunis: "突尼斯", Algiers: "阿尔及尔", Rabat: "拉巴特", Casablanca: "卡萨布兰卡", Khartoum: "喀土穆", Addis: "亚的斯亚贝巴", Nairobi: "内罗毕", Kampala: "坎帕拉", Kigali: "基加利", Mogadishu: "摩加迪沙", Lagos: "拉各斯", Abuja: "阿布贾", Accra: "阿克拉", Dakar: "达喀尔", Bamako: "巴马科", Kinshasa: "金沙萨", Brazzaville: "布拉柴维尔", Luanda: "罗安达", Harare: "哈拉雷", Lusaka: "卢萨卡", Pretoria: "比勒陀利亚", Johannesburg: "约翰内斯堡", Cape: "开普敦",
  "New York City": "纽约", Washington: "华盛顿", Chicago: "芝加哥", Boston: "波士顿", Philadelphia: "费城", Los: "洛杉矶", "San Francisco": "旧金山", Seattle: "西雅图", Houston: "休斯敦", Miami: "迈阿密", Toronto: "多伦多", Montreal: "蒙特利尔", Vancouver: "温哥华", Ottawa: "渥太华", Mexico: "墨西哥城", Havana: "哈瓦那", Panama: "巴拿马城", Bogota: "波哥大", Lima: "利马", Quito: "基多", Caracas: "加拉加斯", Santiago: "圣地亚哥", Buenos: "布宜诺斯艾利斯", Montevideo: "蒙得维的亚", Brasilia: "巴西利亚", "Rio de Janeiro": "里约热内卢", Sao: "圣保罗",
  Sydney: "悉尼", Melbourne: "墨尔本", Canberra: "堪培拉", Auckland: "奥克兰", Wellington: "惠灵顿"
};
const regionNames = new Intl.DisplayNames(["zh-Hans"], { type: "region" });
let referenceGeojson = null;
const raycaster = new THREE.Raycaster();
const pointerNdc = new THREE.Vector2();
const clock = new THREE.Clock();

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xe7eee9);

const camera = new THREE.PerspectiveCamera(38, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(0, 0, 6.15);

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.08;

const globeRig = new THREE.Group();
globeRig.rotation.z = THREE.MathUtils.degToRad(-23.44);
scene.add(globeRig);

const earthGroup = new THREE.Group();
globeRig.add(earthGroup);

scene.add(new THREE.HemisphereLight(0xc8d0cb, 0x071014, 1.5));
const keyLight = new THREE.DirectionalLight(0xffffff, 2.15);
keyLight.position.set(-4, 2.8, 5);
scene.add(keyLight);
const edgeLight = new THREE.DirectionalLight(0x9fc7cf, .7);
edgeLight.position.set(4, -1, -3);
scene.add(edgeLight);

let earthMesh;
let baseEarthTexture;
let earthSurfaceImage;
let historicalMesh;
let fadingHistoricalMesh;
let highlightMesh;
let gridGroup;
let ancientPlacesMesh;
let cityReferencesMesh;
let transitionStart = 0;
let mapDisplayPolicy = { default: { display_mode: "reference", label: "资料参照，尚未完成历史审核" }, observations: {}, snapshots: {} };

boot();

async function boot() {
  createCoordinateGrid();
  createGlobeAxis();
  renderTimelineTicks();
  renderLocationSummary();
  bindInterface();
  await loadMapDisplayPolicy();
  renderMoment(HISTORY_TIMELINE[state.timelineIndex]);

  await createEarth();
  await loadReferenceGeography();
  applyBaseGeographyTexture();
  await loadHistoricalSnapshot(HISTORY_TIMELINE[state.timelineIndex], true);
  focusCoordinates(34, 70, true);
  animate();
  requestAnimationFrame(() => loadingScreen.classList.add("is-hidden"));
}

async function loadMapDisplayPolicy() {
  try {
    const response = await loadMapData("./data/release/map-display-policy.json", { cache: "no-store" });
    if (!response.ok) return;
    const policy = await response.json();
    if (policy?.default && policy?.observations && policy?.snapshots) mapDisplayPolicy = policy;
  } catch {
    // Missing review policy must not block local development.
  }
}

function displayPolicyFor(file) {
  return mapDisplayPolicy.snapshots?.[file] || mapDisplayPolicy.default;
}

function observationPolicyFor(year) {
  return mapDisplayPolicy.observations?.[String(year)] || null;
}

function chinaLayerForObservation() {
  return chinaPolityLayerForYear(state.observationYear);
}

function composeHistoricalGeojson(source, sourceFile, year) {
  const layer = chinaPolityLayerForYear(year);
  const chinaFeatures = chinaPolityFeaturesForYear(year);
  const currentSourceFeatures = source.features.filter((feature) => sourceFeatureIsCurrent(feature, year));
  if (!chinaFeatures.length) {
    if (currentSourceFeatures.length === source.features.length) return { geojson: source, layer };
    return {
      layer,
      geojson: {
        type: "FeatureCollection",
        features: currentSourceFeatures,
        __textureKey: `${sourceFile}:current-${year}`
      }
    };
  }

  const rawByName = new Map();
  currentSourceFeatures.forEach((feature) => {
    const name = sourceFeatureName(feature);
    if (!name) return;
    const entries = rawByName.get(name) || [];
    entries.push(feature);
    rawByName.set(name, entries);
  });

  const matchedRawNames = new Set();
  const polishedChinaFeatures = chinaFeatures.map((feature) => {
    const sourceMatch = (feature.properties?.SOURCE_MATCHES || []).find((name) => rawByName.has(name) && sourceNameIsCurrent(name, year));
    if (!sourceMatch) return feature;
    matchedRawNames.add(sourceMatch);
    const rawFeatures = rawByName.get(sourceMatch);
    return {
      ...feature,
      properties: {
        ...feature.properties,
        BORDERPRECISION: 2,
        BOUNDARY_STATUS: "detailed-source-reference",
        CONFIDENCE: "medium",
        SOURCE_TITLES: [...(feature.properties?.SOURCE_TITLES || []), "historical-basemaps GeoJSON：细化轮廓参照"],
        RAW_SOURCE_NAME: sourceMatch
      },
      geometry: mergeSourceGeometries(rawFeatures)
    };
  });

  const retainedSourceFeatures = currentSourceFeatures.filter((feature) => {
    const name = sourceFeatureName(feature);
    if (matchedRawNames.has(name)) return false;
    if (isManagedChinaSourceAlias(name, chinaFeatures)) return false;
    return sourceFeatureIsCurrent(feature, year);
  });
  const deduplicatedFeatures = removeOverlappingSynonyms([...retainedSourceFeatures, ...polishedChinaFeatures], year);
  return {
    layer,
    geojson: {
      type: "FeatureCollection",
      features: deduplicatedFeatures,
      __textureKey: `${sourceFile}:china-${layer.id}:detailed`
    }
  };
}

const chinaManagedAliasGroups = [
  { aliases: ["Zhoa"], managed: ["Western Zhou"] },
  { aliases: ["China"], managed: ["Republic of China", "People's Republic of China"] },
  { aliases: ["Zhou states", "Zhow states"], managed: ["State of Qin", "State of Jin", "State of Qi", "State of Yan", "State of Chu", "Zhou Royal House"] },
  { aliases: ["Qin"], managed: ["State of Qin", "Qin Dynasty"] },
  { aliases: ["Han", "Han Empire"], managed: ["Western Han", "Eastern Han"] },
  { aliases: ["Jin", "Jin Empire"], managed: ["Western Jin", "Eastern Jin"] },
  { aliases: ["Sui Empire"], managed: ["Sui Dynasty"] },
  { aliases: ["Tang Empire"], managed: ["Tang Dynasty"] },
  { aliases: ["Song Empire"], managed: ["Northern Song", "Southern Song"] },
  { aliases: ["Liao"], managed: ["Liao Dynasty"] },
  { aliases: ["Xixia"], managed: ["Western Xia"] },
  { aliases: ["Tufan Empire", "Tibetan Empire", "Tibet"], managed: ["Tibetan Empire"] },
  { aliases: ["Uyghurs"], managed: ["Uyghur Khaganate"] },
  { aliases: ["Mongol Empire"], managed: ["Mongol Empire"] },
  { aliases: ["Yuan Empire", "Great Khanate"], managed: ["Yuan Dynasty"] },
  { aliases: ["Ming Empire", "Ming Chinese Empire"], managed: ["Ming Dynasty"] },
  { aliases: ["Qing Empire", "Manchu Empire"], managed: ["Qing Dynasty"] },
  { aliases: ["Nan Chao", "Nanzhao Kingdom"], managed: ["Nanzhao Kingdom"] },
  { aliases: ["Parhae", "Balhae"], managed: ["Balhae"] },
  { aliases: ["Toba Wei", "Northern Wei"], managed: ["Northern Wei"] },
  { aliases: ["Karkhanids"], managed: ["Kara-Khanid Khanate"] },
  { aliases: ["Kara Khitai Khaganate"], managed: ["Western Liao"] },
  { aliases: ["Chinese Warlords", "Chinese warlords"], managed: ["Republic of China"] },
  { aliases: ["Post-Ming Warlords"], managed: ["Ming Dynasty", "Qing Dynasty"] }
];

function isManagedChinaSourceAlias(name, chinaFeatures) {
  const managedNames = new Set(chinaFeatures.map((feature) => feature.properties?.NAME));
  return chinaManagedAliasGroups.some((group) => (
    group.aliases.includes(name) && group.managed.some((managedName) => managedNames.has(managedName))
  ));
}

function sourceNameIsCurrent(name, year) {
  const profile = resolvePolityProfile(name, year);
  return !profile.covered || profile.existing;
}

function sourceFeatureIsCurrent(feature, year) {
  const name = sourceFeatureName(feature);
  const profile = resolvePolityProfile(name, year);
  return !profile.covered || profile.existing;
}

function removeOverlappingSynonyms(features, year) {
  const canonical = new Map();
  const ordered = [...features].sort((left, right) => featureDetailRank(right) - featureDetailRank(left));
  return ordered.filter((feature) => {
    const profile = resolvePolityProfile(sourceFeatureName(feature), year);
    const key = profile.covered && profile.existing ? profile.nameZh : sourceFeatureName(feature);
    const current = canonical.get(key);
    if (!current) {
      canonical.set(key, feature);
      return true;
    }
    if (featuresSubstantiallyOverlap(current, feature)) return false;
    return true;
  });
}

function featureDetailRank(feature) {
  const precision = Number(feature.properties?.BORDERPRECISION || 1);
  const sourceDetail = geometryVertexCount(feature.geometry) / 1000;
  return precision * 100 + sourceDetail + (feature.properties?.CHINA_MANAGED ? 25 : 0);
}

function geometryVertexCount(geometry) {
  if (!geometry) return 0;
  const polygons = geometry.type === "Polygon" ? [geometry.coordinates] : geometry.type === "MultiPolygon" ? geometry.coordinates : [];
  return polygons.reduce((total, rings) => total + rings.reduce((ringTotal, ring) => ringTotal + ring.length, 0), 0);
}

function featuresSubstantiallyOverlap(left, right) {
  const leftArea = featureArea(left);
  const rightArea = featureArea(right);
  if (!leftArea || !rightArea) return false;
  const smaller = leftArea <= rightArea ? left : right;
  const larger = leftArea <= rightArea ? right : left;
  const samples = representativePoints(smaller.geometry);
  if (!samples.length) return false;
  return samples.filter(([lon, lat]) => geometryContainsPoint(larger.geometry, lon, lat)).length / samples.length >= .75;
}

function geometryContainsPoint(geometry, lon, lat) {
  const polygons = geometry?.type === "Polygon" ? [geometry.coordinates] : geometry?.type === "MultiPolygon" ? geometry.coordinates : [];
  return polygons.some((rings) => pointInPolygon(lon, lat, rings));
}

function sourceFeatureName(feature) {
  return cleanIdentityValue(feature.properties?.NAME || feature.properties?.SUBJECTO || feature.properties?.PARTOF);
}

function mergeSourceGeometries(features) {
  const polygons = features.flatMap((feature) => {
    if (!feature.geometry) return [];
    if (feature.geometry.type === "Polygon") return [feature.geometry.coordinates];
    if (feature.geometry.type === "MultiPolygon") return feature.geometry.coordinates;
    return [];
  });
  if (polygons.length === 1) return { type: "Polygon", coordinates: structuredClone(polygons[0]) };
  return { type: "MultiPolygon", coordinates: structuredClone(polygons) };
}

function chinaOnlyGeojson(layer) {
  return {
    type: "FeatureCollection",
    features: chinaPolityFeaturesForYear(state.observationYear),
    __textureKey: `china-${layer.id}`
  };
}

function reviewStatusLabel(policy) {
  if (!policy) return "资料待核";
  const status = {
    "ready-for-release": "已核准发布",
    "needs-revision": "初核：需修订",
    "research-required": "初核：需补充研究",
    "pending": "资料待核"
  }[policy.review_status] || "资料待核";
  return policy.review_level && policy.review_level !== "L0" ? `${status}（${policy.review_level}）` : status;
}

function renderLocationSummary() {
  const stats = HISTORY_TIMELINE_SUMMARY.eventLocations;
  const sourced = stats.place + stats.reference;
  $("#locationCoverage").textContent = `${stats.total} 条事件均已建立坐标节点`;
  $("#locationMethodSummary").textContent = `${sourced} 条已匹配具体地点或政权中心；${stats.inferred} 条暂以区域参照显示，仍待逐条考订。`;
}

async function createEarth() {
  const textureLoader = new THREE.TextureLoader();
  const loadTexture = (file) => new Promise((resolve) => {
    textureLoader.load(
      `./${file}`,
      resolve,
      undefined,
      () => resolve(null)
    );
  });
  const [surfaceMap, normalMap, specularMap] = await Promise.all([
    loadTexture("earth_atmos_2048.jpg"),
    loadTexture("earth_normal_2048.jpg"),
    loadTexture("earth_specular_2048.jpg")
  ]);

  earthSurfaceImage = surfaceMap?.image || null;
  surfaceMap?.dispose();
  if (normalMap) {
    normalMap.colorSpace = THREE.NoColorSpace;
    normalMap.anisotropy = renderer.capabilities.getMaxAnisotropy();
  }
  if (specularMap) {
    specularMap.colorSpace = THREE.NoColorSpace;
    specularMap.anisotropy = renderer.capabilities.getMaxAnisotropy();
  }

  const geometry = new THREE.SphereGeometry(2, 160, 112);
  earthMesh = new THREE.Mesh(geometry, new THREE.MeshPhongMaterial({
    color: 0x9fc4cc,
    specular: new THREE.Color(0xe5eee8),
    shininess: 7,
    normalMap,
    normalScale: new THREE.Vector2(.16, .16),
    specularMap,
    flatShading: false
  }));
  earthGroup.add(earthMesh);
}

async function loadReferenceGeography() {
  try {
    const file = "world_2010.geojson";
    let geojson = geoCache.get(file);
    if (!geojson) {
      const response = await loadMapData(`./data/historical-basemaps/${file}`);
      if (!response.ok) return;
      geojson = await response.json();
      geoCache.set(file, geojson);
    }
    prepareHistoricalFeatures(geojson, file, 2010);
    referenceGeojson = geojson;
  } catch (error) {
    referenceGeojson = null;
  }
}

async function loadHistoricalSnapshot(moment, immediate = false) {
  const token = ++state.loadToken;
  const observationPolicy = observationPolicyFor(moment.year);
  const displayPolicy = displayPolicyFor(moment.file);
  const chinaLayer = chinaLayerForObservation();
  const canShowCuratedReference = state.showCuratedReference && Boolean(displayPolicy.curated_reference);
  if ((observationPolicy?.display_mode === "no-approved-snapshot" || (moment.isAuditCheckpoint && !moment.mapExact)) && !canShowCuratedReference && !chinaLayer) {
    clearHistoricalLayer();
    state.currentGeojson = null;
    state.currentSnapshotFile = null;
    state.currentMapYear = null;
    $("#snapshotFile").textContent = `暂无可发布的同期快照 · ${reviewStatusLabel(observationPolicy)}`;
    $("#snapshotCount").textContent = "该核查年份尚无经过确认的疆域数据，因此不加载临近年份色块。";
    $("#snapshotMeta").textContent = `历史观察年份：${formatHistoricalYear(state.observationYear, true)}；${observationPolicy?.reason || `最近原始参考为 ${formatHistoricalYear(moment.mapYear, true)}，但其有效范围尚未核定。`}`;
    return;
  }
  if (displayPolicy.display_mode === "suppress-historical-overlay") {
    if (state.showCuratedReference && displayPolicy.curated_reference) {
      return loadCuratedReferenceOverlay(moment, displayPolicy, immediate, token);
    }
    if (chinaLayer) return loadChinaOnlyReference(moment, chinaLayer, immediate, token);
    clearHistoricalLayer();
    state.currentGeojson = null;
    state.currentSnapshotFile = null;
    state.currentMapYear = null;
    const curatedReference = displayPolicy.curated_reference;
    const triage = displayPolicy.triage;
    const candidateNote = curatedReference
      ? ` 已整理出 ${curatedReference.candidate_count} 条中文政权候选（${curatedReference.feature_count} 个原始面），但其边界仍未达到正式发布标准。`
      : "";
    const triageNote = triage
      ? ` 自动初筛：${triage.unnamed_feature_count} 个未命名面，${triage.profile_expired_count} 条名称疑似年代不符。`
      : "";
    $("#snapshotFile").textContent = `${moment.file} · 审核暂停 · ${reviewStatusLabel(displayPolicy)}`;
    $("#snapshotCount").textContent = `该年份的历史面层已暂停展示，不能作为确定疆域使用。${candidateNote}${triageNote}`;
    $("#snapshotMeta").textContent = `历史观察年份：${formatHistoricalYear(state.observationYear, true)}。${displayPolicy.reason}`;
    return;
  }
  if (state.currentSnapshotFile === moment.file && state.currentChinaLayerId === chinaLayer?.id && historicalMesh) {
    state.currentMapYear = moment.mapYear;
    $("#snapshotFile").textContent = moment.file;
    $("#snapshotCount").textContent = "当前地图快照已缓存，拖动年份时不重复重绘疆域。";
    $("#snapshotMeta").textContent = `历史观察年份：${formatHistoricalYear(state.observationYear, true)}；地图参照：${formatHistoricalYear(moment.mapYear, true)}。`;
    preloadAdjacentSnapshots();
    return;
  }
  $("#snapshotFile").textContent = moment.file;
  $("#snapshotCount").textContent = "正在读取历史范围……";
  $("#snapshotMeta").textContent = "正在核对观察年份与地图资料节点……";

  try {
    let geojson = geoCache.get(moment.file);
    if (!geojson) {
      const response = await loadMapData(`./data/historical-basemaps/${moment.file}`);
      if (!response.ok) throw new Error(`Unable to load ${moment.file}`);
      geojson = await response.json();
      geoCache.set(moment.file, geojson);
    }
    if (token !== state.loadToken) return;
    const composed = composeHistoricalGeojson(geojson, moment.file, state.observationYear);
    prepareHistoricalFeatures(composed.geojson, moment.file, moment.mapYear);
    state.currentGeojson = composed.geojson;
    state.currentSnapshotFile = moment.file;
    state.currentMapYear = moment.mapYear;
    state.currentChinaLayerId = composed.layer?.id || null;
    renderCapitalPins(composed.geojson);
    refreshAncientPlaces();
    const mappedFeatures = composed.geojson.features.filter((feature) => feature.geometry);
    const restoredFeatures = mappedFeatures.filter((feature) => feature.__identity.kind === "restored");
    const unresolvedFeatures = mappedFeatures.filter((feature) => feature.__identity.kind === "unresolved");
    const mapRelation = moment.mapExact
      ? `本节点使用 ${formatHistoricalYear(moment.mapYear ?? moment.year, true)} 的地图快照。`
      : `版图参照 ${formatHistoricalYear(moment.mapYear, true)}，与事件年份相差 ${Math.abs(moment.mapYear - moment.year)} 年。`;
    $("#snapshotCount").textContent = `包含 ${mappedFeatures.length} 个可点击区域；其中 ${restoredFeatures.length} 个名称由原始附属字段恢复，${unresolvedFeatures.length} 个以待考编号标示。${mapRelation}`;
    const observationYear = state.observationYear;
    const descriptionRelation = observationYear === moment.year
      ? "叙事与事件资料均对应当前观察年份。"
      : `叙事与事件使用最接近的资料节点：${formatHistoricalYear(moment.year, true)}。`;
    $("#snapshotMeta").textContent = `历史观察年份：${formatHistoricalYear(observationYear, true)}；地图快照：${formatHistoricalYear(moment.mapYear, true)}。${descriptionRelation}`;
    swapHistoricalLayer(getHistoricalTexture(composed.geojson.__textureKey || moment.file, composed.geojson), immediate);
    preloadAdjacentSnapshots();
  } catch (error) {
    $("#snapshotCount").textContent = "该时间节点的地图数据暂时不可用。";
    $("#snapshotMeta").textContent = `历史观察年份：${formatHistoricalYear(state.observationYear, true)}；地图快照加载失败，可稍后重试。`;
  }
}

async function loadCuratedReferenceOverlay(moment, displayPolicy, immediate, token) {
  const reference = displayPolicy.curated_reference;
  try {
    const response = await loadMapData(`./${reference.file}`, { cache: "no-store" });
    if (!response.ok) throw new Error(`Unable to load ${reference.file}`);
    const geojson = await response.json();
    if (token !== state.loadToken) return;
    const composed = composeHistoricalGeojson(geojson, reference.file, state.observationYear);
    prepareHistoricalFeatures(composed.geojson, reference.file, moment.mapYear);
    state.currentGeojson = composed.geojson;
    state.currentSnapshotFile = reference.file;
    state.currentMapYear = moment.mapYear;
    state.currentChinaLayerId = composed.layer?.id || null;
    renderCapitalPins(composed.geojson);
    refreshAncientPlaces();
    $("#snapshotFile").textContent = `${moment.file} · 全量历史轮廓参考`;
    const chinaNote = composed.layer ? ` 中国部分已叠加 ${composed.layer.features.length} 个原创教学概览政权面。` : "";
    const contextNote = reference.contextual_feature_count ? `其中 ${reference.contextual_feature_count} 个文化或族群范围采用低透明虚线。` : "";
    $("#snapshotCount").textContent = `完整显示 ${reference.feature_count} 个历史轮廓；${reference.candidate_count} 个政权已完成名称与年代初核，${reference.unresolved_feature_count || 0} 个区域仍以待考样式显示。${contextNote}${chinaNote}`;
    $("#snapshotMeta").textContent = `历史观察年份：${formatHistoricalYear(state.observationYear, true)}；轮廓采用 ${formatHistoricalYear(moment.mapYear, true)} 快照。彩色实线、文化虚线与待考细线表示不同资料状态。`;
    swapHistoricalLayer(getHistoricalTexture(composed.geojson.__textureKey || reference.file, composed.geojson), immediate);
  } catch {
    state.showCuratedReference = false;
    syncCuratedReferenceToggle();
    $("#snapshotCount").textContent = "全量历史轮廓参考层暂时无法读取，已保持正式地图暂停状态。";
  }
}

async function loadChinaOnlyReference(moment, layer, immediate, token) {
  const geojson = chinaOnlyGeojson(layer);
  if (token !== state.loadToken) return;
  prepareHistoricalFeatures(geojson, geojson.__textureKey, moment.mapYear);
  state.currentGeojson = geojson;
  state.currentSnapshotFile = moment.file;
  state.currentMapYear = moment.mapYear;
  state.currentChinaLayerId = layer.id;
  renderCapitalPins(geojson);
  refreshAncientPlaces();
  $("#snapshotFile").textContent = `${moment.file} · 中国原创教学概览层`;
  $("#snapshotCount").textContent = `当前快照未展示可发布的全球政权面；中国部分显示 ${geojson.features.length} 个经分期整理的教学概览政权区域。`;
  $("#snapshotMeta").textContent = `历史观察年份：${formatHistoricalYear(state.observationYear, true)}；中国层：${layer.id}。边界用于政权关系学习，不替代省级或精确历史疆界。`;
  swapHistoricalLayer(getHistoricalTexture(geojson.__textureKey, geojson), immediate);
}

function swapHistoricalLayer(texture, immediate) {
  const material = new THREE.MeshBasicMaterial({
    map: texture,
    transparent: true,
    opacity: immediate ? mapOpacity() : 0,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -1
  });
  const nextMesh = new THREE.Mesh(new THREE.SphereGeometry(2.012, 192, 128), material);
  nextMesh.visible = true;
  earthGroup.add(nextMesh);

  if (historicalMesh) {
    if (fadingHistoricalMesh) disposeHistoricalMesh(fadingHistoricalMesh);
    fadingHistoricalMesh = historicalMesh;
  }
  historicalMesh = nextMesh;
  transitionStart = immediate ? 0 : performance.now();
  applyMapMode();
}

function clearHistoricalLayer() {
  clearFeatureHighlight();
  if (historicalMesh) disposeHistoricalMesh(historicalMesh);
  if (fadingHistoricalMesh) disposeHistoricalMesh(fadingHistoricalMesh);
  historicalMesh = null;
  fadingHistoricalMesh = null;
  transitionStart = 0;
}

function makeHistoricalTexture(geojson) {
  const textureCanvas = document.createElement("canvas");
  textureCanvas.width = historicalTextureWidth();
  textureCanvas.height = textureCanvas.width / 2;
  const ctx = textureCanvas.getContext("2d");
  const width = textureCanvas.width;
  const height = textureCanvas.height;
  ctx.clearRect(0, 0, width, height);
  ctx.lineJoin = "round";
  ctx.lineCap = "round";

  const features = geojson.features
    .filter((feature) => feature.geometry)
    .sort((a, b) => featureRenderPriority(a) - featureRenderPriority(b) || featureArea(b) - featureArea(a));

  features.forEach((feature) => {
    const identity = featureIdentity(feature);
    const name = identity.name;
    const precision = Number(feature.properties.BORDERPRECISION || 1);
    const color = polityColor(name);
    const major = isMajorPolityFeature(feature);
    const unresolved = identity.kind === "unresolved";
    const contextual = ["文化", "文化人群", "历史背景范围"].includes(feature.properties?.OBJECT_TYPE);
    ctx.fillStyle = unresolved
      ? "rgba(154,164,156,.20)"
      : contextual
        ? rgba(color, .30)
        : rgba(color, major ? (precision >= 2 ? .74 : .66) : .50);
    const detailedBoundary = feature.properties?.BOUNDARY_STATUS === "detailed-source-reference";
    ctx.strokeStyle = major
      ? (detailedBoundary ? "rgba(30,48,44,.90)" : "rgba(49,64,59,.78)")
      : contextual
        ? "rgba(63,75,70,.54)"
        : unresolved
          ? "rgba(72,82,78,.34)"
          : "rgba(48,62,57,.68)";
    ctx.lineWidth = major
      ? (detailedBoundary ? 1.55 : precision >= 3 ? 1.65 : precision === 2 ? 1.35 : 1.05)
      : contextual ? .8 : unresolved ? .55 : .9;
    ctx.setLineDash(contextual ? [4, 3] : unresolved ? [2, 4] : []);
    const polygons = feature.geometry.type === "Polygon" ? [feature.geometry.coordinates] : feature.geometry.coordinates;
    polygons.forEach((rings) => {
      clearPoliticalFootprint(ctx, rings, width, height);
      drawPolygon(ctx, rings, width, height);
    });
  });
  features.filter((feature) => shouldDrawMapLabel(feature)).forEach((feature) => drawPolityLabel(ctx, feature, width, height));
  ctx.setLineDash([]);

  const texture = new THREE.CanvasTexture(textureCanvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
  return texture;
}

function featureRenderPriority(feature) {
  const identity = featureIdentity(feature);
  const explicitPriority = Number(feature.properties?.POLITICAL_PRIORITY) || 0;
  if (identity.kind === "unresolved") return 0;
  if (["文化", "文化人群", "历史背景范围"].includes(feature.properties?.OBJECT_TYPE)) return 1;
  if (feature.properties?.OBJECT_TYPE === "历史范围参考") return 2 + explicitPriority / 10;
  if (feature.properties?.CHINA_MANAGED) return 4 + explicitPriority / 10;
  return 3 + explicitPriority / 10;
}

function clearPoliticalFootprint(ctx, rings, width, height) {
  ctx.save();
  ctx.globalCompositeOperation = "destination-out";
  ctx.fillStyle = "rgba(0,0,0,1)";
  ctx.strokeStyle = "rgba(0,0,0,1)";
  ctx.lineWidth = 1.25;
  ctx.setLineDash([]);
  drawPolygon(ctx, rings, width, height);
  ctx.restore();
}

function getHistoricalTexture(file, geojson) {
  const key = `${file}:${historicalTextureWidth()}`;
  const cached = historicalTextureCache.get(key);
  if (cached) {
    historicalTextureCache.delete(key);
    historicalTextureCache.set(key, cached);
    return cached;
  }
  const texture = makeHistoricalTexture(geojson);
  historicalTextureCache.set(key, texture);
  trimHistoricalTextureCache();
  return texture;
}

function textureIsInUse(texture) {
  return historicalMesh?.material.map === texture || fadingHistoricalMesh?.material.map === texture;
}

function trimHistoricalTextureCache() {
  while (historicalTextureCache.size > HISTORICAL_TEXTURE_CACHE_LIMIT) {
    const evictable = [...historicalTextureCache.entries()].find(([, texture]) => !textureIsInUse(texture));
    if (!evictable) return;
    const [key, texture] = evictable;
    historicalTextureCache.delete(key);
    texture.dispose();
  }
}

function historicalTextureWidth() {
  const compact = window.matchMedia("(max-width: 760px)").matches;
  const preferred = compact ? 2048 : 4096;
  return Math.min(preferred, renderer.capabilities.maxTextureSize || preferred);
}

function drawPolygon(ctx, rings, width, height) {
  for (const shift of [-width, 0, width]) {
    ctx.beginPath();
    rings.forEach((ring) => {
      let previous = null;
      let wrap = 0;
      ring.forEach(([lon, lat], index) => {
        const rawX = ((lon + 180) / 360) * width;
        if (previous !== null) {
          const delta = rawX + wrap - previous;
          if (delta > width / 2) wrap -= width;
          if (delta < -width / 2) wrap += width;
        }
        const x = rawX + wrap + shift;
        const y = ((90 - lat) / 180) * height;
        if (index === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
        previous = x - shift;
      });
      ctx.closePath();
    });
    ctx.fill("evenodd");
    ctx.stroke();
  }
}

function applyBaseGeographyTexture() {
  if (!earthMesh) return;
  baseEarthTexture?.dispose();
  baseEarthTexture = referenceGeojson ? makeBaseGeographyTexture(referenceGeojson) : makeFallbackEarthTexture();
  earthMesh.material.map = baseEarthTexture;
  earthMesh.material.color.set(0xffffff);
  earthMesh.material.needsUpdate = true;
}

function makeBaseGeographyTexture(geojson) {
  const textureCanvas = document.createElement("canvas");
  textureCanvas.width = Math.min(4096, renderer.capabilities.maxTextureSize || 4096);
  textureCanvas.height = textureCanvas.width / 2;
  const ctx = textureCanvas.getContext("2d");

  if (earthSurfaceImage) {
    // Retain real terrain cues while keeping the political overlay legible.
    ctx.filter = "saturate(.42) brightness(1.2) contrast(.78)";
    ctx.drawImage(earthSurfaceImage, 0, 0, textureCanvas.width, textureCanvas.height);
    ctx.filter = "none";
    ctx.fillStyle = "rgba(222, 234, 229, .40)";
    ctx.fillRect(0, 0, textureCanvas.width, textureCanvas.height);
  } else {
    const ocean = ctx.createLinearGradient(0, 0, 0, textureCanvas.height);
    ocean.addColorStop(0, "#c8e3e8");
    ocean.addColorStop(.52, "#b9d8df");
    ocean.addColorStop(1, "#a9cad4");
    ctx.fillStyle = ocean;
    ctx.fillRect(0, 0, textureCanvas.width, textureCanvas.height);
  }

  ctx.fillStyle = earthSurfaceImage ? "rgba(224, 230, 207, .14)" : "#d6e0cb";
  ctx.strokeStyle = "rgba(0,0,0,0)";
  ctx.lineWidth = 0;
  ctx.setLineDash([]);
  geojson.features.filter((feature) => feature.geometry).forEach((feature) => {
    const polygons = feature.geometry.type === "Polygon" ? [feature.geometry.coordinates] : feature.geometry.coordinates;
    polygons.forEach((rings) => drawPolygon(ctx, rings, textureCanvas.width, textureCanvas.height));
  });
  const texture = new THREE.CanvasTexture(textureCanvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
  return texture;
}

function drawPolityLabel(ctx, feature, width, height) {
  const label = mapLabelForFeature(feature);
  const area = featureArea(feature);
  if (!label || area < .0012) return;
  const point = representativePoints(feature.geometry)[0];
  if (!point) return;
  const [lon, lat] = point;
  const fontSize = THREE.MathUtils.clamp(Math.round(13 + Math.sqrt(area) * 10), 13, 28);
  const baseX = ((lon + 180) / 360) * width;
  const baseY = ((90 - lat) / 180) * height;
  ctx.save();
  ctx.font = `600 ${fontSize}px SimSun, Songti SC, serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.lineJoin = "round";
  ctx.lineWidth = Math.max(2, fontSize * .22);
  ctx.strokeStyle = "rgba(247,244,232,.82)";
  ctx.fillStyle = "rgba(41,53,51,.94)";
  for (const shift of [-width, 0, width]) {
    ctx.strokeText(label, baseX + shift, baseY);
    ctx.fillText(label, baseX + shift, baseY);
  }
  ctx.restore();
}

function mapLabelForFeature(feature) {
  const identity = featureIdentity(feature);
  if (identity.kind === "unresolved") return "";
  if (feature.properties?.DISPLAY_NAME_ZH) return feature.properties.DISPLAY_NAME_ZH;
  const profile = resolvePolityProfile(identity.name, HISTORY_TIMELINE[state.timelineIndex].year);
  if (profile.covered) return profile.nameZh;
  return translatePolityName(identity.name);
}

function shouldDrawMapLabel(feature) {
  const label = mapLabelForFeature(feature);
  if (!label) return false;
  const contextual = ["文化", "文化人群", "历史背景范围"].includes(feature.properties?.OBJECT_TYPE);
  return featureArea(feature) >= (contextual ? .006 : .0018);
}

function isMajorPolityFeature(feature) {
  const identity = featureIdentity(feature);
  if (identity.kind === "unresolved") return false;
  const year = HISTORY_TIMELINE[state.timelineIndex].year;
  const profile = resolvePolityProfile(identity.name, year);
  return profile.covered && profile.existing;
}

function renderMoment(moment) {
  if (!displayPolicyFor(moment.file).curated_reference) state.showCuratedReference = false;
  syncCuratedReferenceToggle();
  const observationYear = state.observationYear;
  const matchingNarrative = observationYear === moment.year;
  state.activeEventIndex = null;
  clearFeatureHighlight();
  $("#eraKicker").textContent = `${moment.era} · ${moment.kicker}`;
  $("#heroYear").textContent = formatHistoricalYear(observationYear);
  $("#heroTitle").textContent = moment.subtitle;
  $("#observationMeta").textContent = matchingNarrative
    ? `历史观察年份：${formatHistoricalYear(observationYear, true)} · 叙事与事件资料：同年`
    : `历史观察年份：${formatHistoricalYear(observationYear, true)} · 叙事与事件资料：最近节点 ${formatHistoricalYear(moment.year, true)}`;
  $("#timelineYear").textContent = formatHistoricalYear(observationYear, true);
  $("#timelineHint").textContent = moment.title;
  $("#panelEra").textContent = "本年事件";
  $("#panelYear").textContent = matchingNarrative
    ? `${formatHistoricalYear(observationYear, true)} · 共 ${moment.events.length} 条`
    : `${formatHistoricalYear(observationYear, true)} · 相邻资料 ${formatHistoricalYear(moment.year, true)}`;
  $("#panelSubtitle").textContent = moment.subtitle;
  $("#panelTitle").textContent = moment.title;
  $("#leadNarrative").textContent = moment.narrative;
  $("#readingQuestion").textContent = moment.question;
  $("#panelTags").innerHTML = moment.tags.map((tag) => `<span>${tag}</span>`).join("");
  $("#worldThreads").innerHTML = moment.threads.map(([area, text]) => `
    <article><span>${area}</span><p>${text}</p></article>
  `).join("");
  $("#eventList").innerHTML = moment.events.map(([title, text, lat, lon, type], index) => `
    <button class="event-card" type="button" data-event-index="${index}">
      <span>${String(index + 1).padStart(2, "0")} · ${type}${moment.events[index][5] ? ` · ${moment.events[index][5]}` : ""}</span>
      <strong>${title}</strong>
      <p>${text}</p>
      <em>${eventLocationLabel(moment.events[index][6])}</em>
    </button>
  `).join("");
  $("#eventListSummary").textContent = matchingNarrative
    ? `${formatHistoricalYear(observationYear, true)} · 全部 ${moment.events.length} 条记录`
    : `${formatHistoricalYear(observationYear, true)} · 展示最近资料节点 ${formatHistoricalYear(moment.year, true)} 的 ${moment.events.length} 条记录`;
  $$(".event-card").forEach((button) => button.addEventListener("click", () => focusEvent(Number(button.dataset.eventIndex))));
  renderEventPins(moment);
  hidePolityDetail();
  setTab("events");
  updateTimelineProgress();
}

function renderEventPins(moment) {
  eventPinLayer.innerHTML = "";
  eventPoints.clear();
  moment.events.forEach(([title, , lat, lon, type, , location], index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `event-pin ${!location || location.confidence < .6 ? "is-inferred" : "is-verified"}`;
    button.dataset.eventIndex = String(index);
    button.title = `${title}${location?.name ? ` · ${location.name}` : ""}`;
    button.innerHTML = `<i></i><span>${type}</span><strong>${title}</strong>`;
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      focusEvent(index);
    });
    eventPinLayer.appendChild(button);
    eventPoints.set(index, latLonToVector(lat, lon, 2.052));
  });
}

function renderCapitalPins(geojson) {
  capitalPinLayer.innerHTML = "";
  capitalPoints.clear();
  const year = HISTORY_TIMELINE[state.timelineIndex].year;
  const cities = new Map();

  geojson.features.filter((feature) => feature.geometry).forEach((feature) => {
    const identity = featureIdentity(feature);
    if (identity.kind === "unresolved") return;
    const profile = resolvePolityProfile(identity.name, year);
    if (!profile.covered || !profile.existing) return;
    const capital = resolveCapitalLocation(profile.capital);
    if (!capital) return;
    const key = `${capital.lat.toFixed(3)},${capital.lon.toFixed(3)}`;
    if (!cities.has(key)) cities.set(key, { ...capital, polity: profile.nameZh });
  });

  cities.forEach((city, key) => {
    const marker = document.createElement("div");
    marker.className = "capital-pin";
    marker.title = `${city.polity} · 首都：${city.name}`;
    marker.innerHTML = `<i></i><span>${city.name}</span>`;
    capitalPinLayer.appendChild(marker);
    capitalPoints.set(key, { marker, point: latLonToVector(city.lat, city.lon, 2.056) });
  });
}

async function toggleAncientPlaces() {
  state.showAncientPlaces = !state.showAncientPlaces;
  if (state.showAncientPlaces && !state.ancientPlaces) {
    const response = await loadMapData("./data/geo-reference/pleiades-places.json");
    if (!response.ok) {
      state.showAncientPlaces = false;
      return;
    }
    state.ancientPlaces = await response.json();
    state.ancientPlaceIndex = createReferenceIndex(state.ancientPlaces.timed);
  }
  refreshAncientPlaces();
  syncReferenceLayerButtons();
}

async function toggleCityReferences() {
  state.showCityReferences = !state.showCityReferences;
  if (state.showCityReferences && !state.cityReferences) {
    const response = await loadMapData("./data/geo-reference/world-cities-study.json");
    if (!response.ok) {
      state.showCityReferences = false;
      return;
    }
    const dataset = await response.json();
    state.cityReferences = {
      ...dataset,
      cities: dataset.cities.filter(hasCityReferenceInfo)
    };
    state.cityReferenceIndex = createReferenceIndex(state.cityReferences.cities);
  }
  refreshCityReferences();
  syncReferenceLayerButtons();
}

function refreshAncientPlaces() {
  disposeReferenceMesh(ancientPlacesMesh);
  ancientPlacesMesh = null;
  if (!state.showAncientPlaces || !state.ancientPlaces) return;
  const year = HISTORY_TIMELINE[state.timelineIndex].year;
  const active = state.ancientPlaces.timed.filter((place) => (
    (place.start === null || year >= place.start) && (place.end === null || year <= place.end)
  ));
  const rendered = samplePoints(active, 6200);
  state.ancientPlaceIndex = createReferenceIndex(rendered);
  ancientPlacesMesh = createReferencePoints(rendered, 0xc15d46, .019, .7);
}

function refreshCityReferences() {
  disposeReferenceMesh(cityReferencesMesh);
  cityReferencesMesh = null;
  if (!state.showCityReferences || !state.cityReferences) return;
  cityReferencesMesh = createReferencePoints(state.cityReferences.cities, 0x3a718a, .018, .58);
}

function samplePoints(points, limit) {
  if (points.length <= limit) return points;
  const step = Math.ceil(points.length / limit);
  return points.filter((_, index) => index % step === 0);
}

function createReferencePoints(records, color, size, opacity) {
  const positions = new Float32Array(records.length * 3);
  records.forEach((record, index) => {
    const point = latLonToVector(record.lat, record.lon, 2.058);
    positions.set([point.x, point.y, point.z], index * 3);
  });
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const material = new THREE.PointsMaterial({ color, size, transparent: true, opacity, depthWrite: false, sizeAttenuation: true });
  const mesh = new THREE.Points(geometry, material);
  earthGroup.add(mesh);
  return mesh;
}

function disposeReferenceMesh(mesh) {
  if (!mesh) return;
  earthGroup.remove(mesh);
  mesh.geometry.dispose();
  mesh.material.dispose();
}

function syncReferenceLayerButtons() {
  [["#ancientPlacesToggle", state.showAncientPlaces], ["#cityReferencesToggle", state.showCityReferences]].forEach(([selector, active]) => {
    const button = $(selector);
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

function createReferenceIndex(records, cellSize = 1) {
  const buckets = new Map();
  records.forEach((record) => {
    const key = referenceCellKey(record.lat, record.lon, cellSize);
    if (!buckets.has(key)) buckets.set(key, []);
    buckets.get(key).push(record);
  });
  return { buckets, cellSize, lonCells: Math.ceil(360 / cellSize) };
}

function referenceCellKey(lat, lon, cellSize) {
  const latCell = Math.floor((lat + 90) / cellSize);
  const lonCell = Math.floor((normalizeLongitude(lon) + 180) / cellSize);
  return `${latCell}:${lonCell}`;
}

function findNearestReference(index, lat, lon, limit, filter = () => true) {
  if (!index) return null;
  const latCell = Math.floor((lat + 90) / index.cellSize);
  const lonCell = Math.floor((normalizeLongitude(lon) + 180) / index.cellSize);
  const cellRadius = Math.max(1, Math.ceil(limit / index.cellSize));
  let closest = null;
  for (let row = latCell - cellRadius; row <= latCell + cellRadius; row += 1) {
    for (let column = lonCell - cellRadius; column <= lonCell + cellRadius; column += 1) {
      const wrappedColumn = (column + index.lonCells) % index.lonCells;
      const records = index.buckets.get(`${row}:${wrappedColumn}`) || [];
      records.forEach((record) => {
        if (!filter(record)) return;
        const distance = angularDistance(lat, lon, record.lat, record.lon);
        if (distance <= limit && (!closest || distance < closest.distance)) closest = { record, distance };
      });
    }
  }
  return closest;
}

function findNearbyReferences(index, lat, lon, limit, filter = () => true) {
  if (!index) return [];
  const latCell = Math.floor((lat + 90) / index.cellSize);
  const lonCell = Math.floor((normalizeLongitude(lon) + 180) / index.cellSize);
  const cellRadius = Math.max(1, Math.ceil(limit / index.cellSize));
  const results = [];
  for (let row = latCell - cellRadius; row <= latCell + cellRadius; row += 1) {
    if (row < 0 || row > 180) continue;
    for (let column = lonCell - cellRadius; column <= lonCell + cellRadius; column += 1) {
      const wrappedColumn = (column + index.lonCells) % index.lonCells;
      const records = index.buckets.get(`${row}:${wrappedColumn}`) || [];
      records.forEach((record) => {
        if (!filter(record)) return;
        if (angularDistance(lat, lon, record.lat, record.lon) <= limit) results.push(record);
      });
    }
  }
  return results;
}

function angularDistance(latA, lonA, latB, lonB) {
  const latARad = THREE.MathUtils.degToRad(latA);
  const latBRad = THREE.MathUtils.degToRad(latB);
  const deltaLat = latBRad - latARad;
  const deltaLon = THREE.MathUtils.degToRad(normalizeLongitude(lonB - lonA));
  const sinLat = Math.sin(deltaLat / 2);
  const sinLon = Math.sin(deltaLon / 2);
  return THREE.MathUtils.radToDeg(2 * Math.asin(Math.min(1, Math.sqrt(sinLat * sinLat + Math.cos(latARad) * Math.cos(latBRad) * sinLon * sinLon))));
}

function visibleInYear(place, year) {
  return (place.start === null || year >= place.start) && (place.end === null || year <= place.end);
}

function findReferenceAt(clientX, clientY, lat, lon) {
  const limit = 6;
  const year = HISTORY_TIMELINE[state.timelineIndex].year;
  const candidates = [];
  if (state.showCityReferences) {
    findNearbyReferences(state.cityReferenceIndex, lat, lon, limit).forEach((record) => {
      candidates.push({ kind: "city", record });
    });
  }
  if (state.showAncientPlaces) {
    findNearbyReferences(state.ancientPlaceIndex, lat, lon, limit, (record) => visibleInYear(record, year)).forEach((record) => {
      candidates.push({ kind: "place", record });
    });
  }
  const rect = canvas.getBoundingClientRect();
  const cameraPosition = camera.getWorldPosition(new THREE.Vector3());
  const globeCenter = earthGroup.getWorldPosition(new THREE.Vector3());
  let selected = null;
  candidates.forEach(({ kind, record }) => {
    const worldPoint = earthGroup.localToWorld(latLonToVector(record.lat, record.lon, 2.058));
    const normal = worldPoint.clone().sub(globeCenter).normalize();
    const toCamera = cameraPosition.clone().sub(worldPoint).normalize();
    if (normal.dot(toCamera) <= .16) return;
    const projected = worldPoint.clone().project(camera);
    if (projected.z < -1 || projected.z > 1) return;
    const x = rect.left + (projected.x + 1) * .5 * rect.width;
    const y = rect.top + (-projected.y + 1) * .5 * rect.height;
    const distance = Math.hypot(clientX - x, clientY - y);
    const hitRadius = kind === "city" ? 13 : 11;
    if (distance > hitRadius || (selected && distance >= selected.distance)) return;
    selected = { kind, record, distance };
  });
  return selected;
}

function cityNameZh(city) {
  if (city.nameZh) return city.nameZh;
  if (cityDisplayNames[city.name]) return cityDisplayNames[city.name];
  return `${countryNameZh(city.country)}城市（中文名待补）`;
}

function hasCityReferenceInfo(city) {
  return Boolean(
    city
    && cityDisplayNames[city.name]
    && city.country
    && Number.isFinite(city.lat)
    && Number.isFinite(city.lon)
  );
}

function countryNameZh(code) {
  try {
    return regionNames.of(code) || "未知国家或地区";
  } catch (error) {
    return "未知国家或地区";
  }
}

function showReferenceDetail(reference) {
  const { kind, record, distance } = reference;
  state.activeEventIndex = null;
  clearFeatureHighlight();
  $$(".event-pin").forEach((pin) => pin.classList.remove("is-active"));
  const isCity = kind === "city";
  const name = isCity ? cityNameZh(record) : "古代地点（中文名待补）";
  const type = isCity ? "城市坐标资料" : "古代地点资料";
  const summary = isCity
    ? "这是现代城市坐标参照，用于帮助辨认地理位置，不代表该城市在所选历史年份已经存在或属于当时的首都。"
    : "这是 Pleiades 收录的古代地点坐标。其可见范围已按该地点记录的年代区间与当前年份进行筛选。";
  const facts = isCity
    ? [["国家或地区", countryNameZh(record.country)], ["坐标", `${record.lat.toFixed(4)}, ${record.lon.toFixed(4)}`], ["名称状态", "已收录中文名"], ["数据性质", "现代城市参照"]]
    : [["坐标", `${record.lat.toFixed(4)}, ${record.lon.toFixed(4)}`], ["年代范围", formatPlaceRange(record.start, record.end)], ["定位精度", placePrecisionZh(record.precision)], ["数据来源", "Pleiades"]];

  $("#polityDetailType").textContent = type;
  $("#polityName").textContent = name;
  $("#polityAlias").textContent = isCity ? "城市英文原名不在前台展示" : "古代地点外文原名不在前台展示";
  $("#politySummary").textContent = summary;
  const factsElement = $("#polityFacts");
  factsElement.replaceChildren(...facts.map(([label, value]) => {
    const wrapper = document.createElement("div");
    const term = document.createElement("dt");
    const definition = document.createElement("dd");
    term.textContent = label;
    definition.textContent = value;
    wrapper.append(term, definition);
    return wrapper;
  }));
  $("#polityMeta").textContent = `点击点位误差约 ${distance.toFixed(2)}°。`;
  $("#polityDetail").hidden = false;
  panel.classList.remove("is-closed");
}

function formatPlaceRange(start, end) {
  const format = (year) => year < 0 ? `公元前${Math.abs(year)}年` : `公元${year}年`;
  if (start === null && end === null) return "未提供";
  if (start === null) return `早于${format(end)}`;
  if (end === null) return `晚于${format(start)}`;
  return `${format(start)}至${format(end)}`;
}

function placePrecisionZh(value) {
  return ({ precise: "精确", rough: "概略", unknown: "未说明" })[value] || "未说明";
}

function focusEvent(index) {
  const moment = HISTORY_TIMELINE[state.timelineIndex];
  const event = moment.events[index];
  if (!event) return;
  state.activeEventIndex = index;
  focusCoordinates(event[2], event[3]);
  camera.position.z = Math.min(camera.position.z, 4.9);
  clearFeatureHighlight();
  showEventDetail(event);
  panel.classList.remove("is-closed");
  setTab("events");
  $$(".event-card").forEach((card, cardIndex) => card.classList.toggle("is-active", cardIndex === index));
  const active = $(`.event-card[data-event-index="${index}"]`);
  active?.scrollIntoView({ behavior: "smooth", block: "center" });
}

function eventLocationLabel(location) {
  if (!location) return "地点资料待补";
  const status = location.confidence >= .85 ? "已定位" : location.confidence >= .6 ? "参考定位" : "推定位置";
  return `${status} · ${location.name} · ${location.lat.toFixed(3)}, ${location.lon.toFixed(3)}`;
}

function showEventDetail(event) {
  const location = event[6];
  $("#mapInspector").hidden = false;
  $("#mapInspectorEra").textContent = `${formatHistoricalYear(HISTORY_TIMELINE[state.timelineIndex].year, true)} · ${event[4] || "历史事件"}`;
  $("#mapInspectorName").textContent = event[0];
  $("#mapInspectorPrecision").textContent = `${event[1]} ${eventLocationLabel(location)}`;
  $("#polityDetail").hidden = true;
  $$(".event-pin").forEach((pin) => pin.classList.toggle("is-active", Number(pin.dataset.eventIndex) === state.activeEventIndex));
}

function highlightFeature(feature) {
  clearFeatureHighlight();
  if (!feature?.geometry) return;
  const textureCanvas = document.createElement("canvas");
  textureCanvas.width = Math.min(historicalTextureWidth(), 4096);
  textureCanvas.height = textureCanvas.width / 2;
  const ctx = textureCanvas.getContext("2d");
  ctx.fillStyle = "rgba(255,221,128,.76)";
  ctx.strokeStyle = "rgba(255,255,238,1)";
  ctx.lineWidth = 5;
  ctx.lineJoin = "round";
  const polygons = feature.geometry.type === "Polygon" ? [feature.geometry.coordinates] : feature.geometry.coordinates;
  polygons.forEach((rings) => drawPolygon(ctx, rings, textureCanvas.width, textureCanvas.height));
  const texture = new THREE.CanvasTexture(textureCanvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
  highlightMesh = new THREE.Mesh(
    new THREE.SphereGeometry(2.024, 192, 128),
    new THREE.MeshBasicMaterial({ map: texture, transparent: true, opacity: .96, depthWrite: false })
  );
  earthGroup.add(highlightMesh);
}

function clearFeatureHighlight() {
  if (!highlightMesh) return;
  earthGroup.remove(highlightMesh);
  highlightMesh.material.map?.dispose();
  highlightMesh.material.dispose();
  highlightMesh.geometry.dispose();
  highlightMesh = null;
}

function setTimelineIndex(index, options = {}) {
  const nextIndex = THREE.MathUtils.clamp(index, 0, HISTORY_TIMELINE.length - 1);
  if (nextIndex === state.timelineIndex && !options.force) return;
  state.timelineIndex = nextIndex;
  $("#yearSlider").value = String(nextIndex);
  const moment = HISTORY_TIMELINE[nextIndex];
  state.observationYear = moment.year;
  renderMoment(moment);
  scheduleSnapshotLoad(moment, options.immediate);
  const url = new URL(window.location.href);
  url.searchParams.set("year", String(moment.year));
  window.history.replaceState(null, "", url);
}

function scheduleSnapshotLoad(moment, immediate = false) {
  window.clearTimeout(state.loadTimer);
  if (immediate) loadHistoricalSnapshot(moment);
  else state.loadTimer = window.setTimeout(() => loadHistoricalSnapshot(moment), 110);
}

function renderTimelineTicks() {
  $("#yearSlider").max = String(HISTORY_TIMELINE.length - 1);
  $("#yearSlider").value = String(state.timelineIndex);
  $("#timelineTicks").innerHTML = HISTORY_TIMELINE.map((moment, index) => {
    const major = Boolean(moment.isCurated) || [-8000, -3000, -500, 1, 1000, 1492, 1783, 1914, 1945, 2000].includes(moment.year);
    const labeled = [-8000, 1, 1000, 1492, 1783, 2000].includes(moment.year);
    const shortLabel = moment.year < 0 ? `前${Math.abs(moment.year)}` : moment.year === 1 ? "公元1" : moment.year;
    return `<button class="timeline-tick ${major ? "is-major" : ""}" style="left:${index / (HISTORY_TIMELINE.length - 1) * 100}%" data-index="${index}" type="button" aria-label="${formatHistoricalYear(moment.year, true)}"><i></i>${labeled ? `<span>${shortLabel}</span>` : ""}</button>`;
  }).join("");
  $$(".timeline-tick.is-major").forEach((button) => button.addEventListener("click", () => setTimelineIndex(Number(button.dataset.index), { immediate: true })));
  updateTimelineProgress();
}

function updateTimelineProgress() {
  const percent = state.timelineIndex / (HISTORY_TIMELINE.length - 1) * 100;
  $("#yearSlider").style.setProperty("--timeline-progress", `${percent}%`);
  $("#timelineTicks .timeline-tick.is-current")?.classList.remove("is-current");
  $("#timelineTicks").children[state.timelineIndex]?.classList.add("is-current");
}

function nearestTimelineIndex(year) {
  let bestIndex = 0;
  let bestDistance = Number.POSITIVE_INFINITY;
  HISTORY_TIMELINE.forEach((moment, index) => {
    const distance = Math.abs(moment.year - year);
    if (distance < bestDistance) {
      bestDistance = distance;
      bestIndex = index;
    }
  });
  return bestIndex;
}

function parseYearInput(value) {
  const text = String(value || "").trim();
  const match = text.match(/\d+/);
  if (!match) return null;
  const number = Number(match[0]);
  return /公元前|前|BC/i.test(text) || text.startsWith("-") ? -number : number;
}

function jumpToYear() {
  const year = parseYearInput($("#yearSearch").value);
  if (year === null) return;
  setTimelineIndex(nearestTimelineIndex(year), { immediate: true });
  $("#yearSearch").value = "";
}

function setTab(tabName) {
  state.activeTab = tabName;
  $$(".panel-tab").forEach((button) => button.classList.toggle("is-active", button.dataset.tab === tabName));
  $$(".panel-pane").forEach((pane) => pane.classList.toggle("is-active", pane.dataset.pane === tabName));
}

function bindInterface() {
  $$(".panel-tab").forEach((button) => button.addEventListener("click", () => setTab(button.dataset.tab)));
  $$("[data-map-mode]").forEach((button) => button.addEventListener("click", () => {
    state.mapMode = button.dataset.mapMode;
    applyMapMode();
  }));
  $("#ancientPlacesToggle").addEventListener("click", toggleAncientPlaces);
  $("#curatedReferenceToggle").addEventListener("click", toggleCuratedReference);
  $("#cityReferencesToggle").addEventListener("click", toggleCityReferences);
  $("#yearSlider").addEventListener("input", (event) => setTimelineIndex(Number(event.target.value)));
  $("#jumpYearButton").addEventListener("click", jumpToYear);
  $("#yearSearch").addEventListener("keydown", (event) => {
    if (event.key === "Enter") jumpToYear();
  });
  $("#previousYearButton").addEventListener("click", () => setTimelineIndex(state.timelineIndex - 1, { immediate: true }));
  $("#nextYearButton").addEventListener("click", () => setTimelineIndex(state.timelineIndex + 1, { immediate: true }));
  $("#playTimelineButton").addEventListener("click", toggleTimelinePlayback);
  $("#closePanelButton").addEventListener("click", () => panel.classList.add("is-closed"));
  $("#panelToggle").addEventListener("click", () => panel.classList.toggle("is-closed"));
  $("#sourceInfoButton").addEventListener("click", () => {
    panel.classList.remove("is-closed");
    setTab("evidence");
  });
  $("#closePolityButton").addEventListener("click", hidePolityDetail);
  $("#autoRotateButton").addEventListener("click", () => {
    state.autoRotate = !state.autoRotate;
    syncAutoRotateButton();
  });
  $("#resetViewButton").addEventListener("click", resetView);
  $("#zoomInButton").addEventListener("click", () => zoomBy(-.48));
  $("#zoomOutButton").addEventListener("click", () => zoomBy(.48));
  canvas.addEventListener("wheel", (event) => {
    event.preventDefault();
    zoomBy(event.deltaY * .0025);
  }, { passive: false });
  canvas.addEventListener("pointerdown", onPointerDown);
  canvas.addEventListener("pointermove", onPointerMove);
  canvas.addEventListener("pointerup", onPointerUp);
  canvas.addEventListener("pointercancel", onPointerUp);
  window.addEventListener("resize", onResize);
  if (window.matchMedia("(max-width: 760px)").matches) panel.classList.add("is-closed");
  syncAutoRotateButton();
  syncCuratedReferenceToggle();
}

function toggleCuratedReference() {
  const moment = HISTORY_TIMELINE[state.timelineIndex];
  const policy = displayPolicyFor(moment.file);
  if (!policy.curated_reference) {
    state.showCuratedReference = false;
    syncCuratedReferenceToggle();
    panel.classList.remove("is-closed");
    setTab("evidence");
    $("#snapshotCount").textContent = "当前年份尚未整理可显示的历史轮廓参考层。";
    return;
  }
  state.showCuratedReference = !state.showCuratedReference;
  syncCuratedReferenceToggle();
  loadHistoricalSnapshot(moment, true);
}

function syncCuratedReferenceToggle() {
  const button = $("#curatedReferenceToggle");
  const moment = HISTORY_TIMELINE[state.timelineIndex];
  const available = Boolean(displayPolicyFor(moment.file).curated_reference);
  button.disabled = !available;
  button.classList.toggle("is-active", state.showCuratedReference && available);
  button.setAttribute("aria-pressed", String(state.showCuratedReference && available));
}

function toggleTimelinePlayback() {
  state.playing = !state.playing;
  const button = $("#playTimelineButton");
  button.textContent = state.playing ? "Ⅱ" : "▶";
  button.setAttribute("aria-label", state.playing ? "暂停时间轴" : "播放时间轴");
  window.clearInterval(state.playTimer);
  if (!state.playing) return;
  state.playTimer = window.setInterval(() => {
    const next = state.timelineIndex === HISTORY_TIMELINE.length - 1 ? 0 : state.timelineIndex + 1;
    setTimelineIndex(next, { immediate: true });
  }, 3400);
}

function applyMapMode() {
  $$("[data-map-mode]").forEach((button) => button.classList.toggle("is-active", button.dataset.mapMode === state.mapMode));
  if (historicalMesh) {
    historicalMesh.visible = true;
    historicalMesh.material.opacity = transitionStart ? historicalMesh.material.opacity : mapOpacity();
  }
  if (fadingHistoricalMesh) fadingHistoricalMesh.visible = true;
  if (earthMesh) {
    earthMesh.material.color.set(state.mapMode === "terrain" ? 0xe6efec : 0xffffff);
    earthMesh.material.needsUpdate = true;
  }
  if (gridGroup) gridGroup.visible = true;
}

function mapOpacity() {
  if (state.mapMode === "terrain") return .3;
  return state.mapMode === "polities" ? 1 : .84;
}

function onPointerDown(event) {
  state.dragging = true;
  state.autoRotate = false;
  state.targetYaw = null;
  state.targetPitch = null;
  state.pointerTravel = 0;
  state.pointerStart = { x: event.clientX, y: event.clientY };
  state.lastPointer = { x: event.clientX, y: event.clientY };
  state.dragVelocity = { x: 0, y: 0 };
  canvas.setPointerCapture(event.pointerId);
  syncAutoRotateButton();
}

function onPointerMove(event) {
  if (!state.dragging) return;
  const dx = event.clientX - state.lastPointer.x;
  const dy = event.clientY - state.lastPointer.y;
  state.pointerTravel += Math.hypot(dx, dy);
  applyScreenRotation(dx * .006, dy * .0025);
  state.dragVelocity = { x: dx * .00075, y: dy * .00032 };
  state.lastPointer = { x: event.clientX, y: event.clientY };
}

function onPointerUp(event) {
  const wasClick = state.pointerTravel < 5;
  state.dragging = false;
  if (canvas.hasPointerCapture(event.pointerId)) canvas.releasePointerCapture(event.pointerId);
  if (wasClick) inspectMapAt(event.clientX, event.clientY);
}

function inspectMapAt(clientX, clientY) {
  if (!earthMesh || !state.currentGeojson) return;
  const rect = canvas.getBoundingClientRect();
  pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
  pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(pointerNdc, camera);
  const intersection = raycaster.intersectObject(earthMesh, true)[0];
  if (!intersection) return;
  const local = earthGroup.worldToLocal(intersection.point.clone());
  const radius = local.length();
  const lat = THREE.MathUtils.radToDeg(Math.asin(local.y / radius));
  const lon = normalizeLongitude(THREE.MathUtils.radToDeg(Math.atan2(-local.z, local.x)));
  const reference = findReferenceAt(clientX, clientY, lat, lon);
  if (reference) {
    showReferenceDetail(reference);
    return;
  }
  const feature = findFeatureAt(lon, lat, state.currentGeojson.features);
  if (!feature) {
    $("#mapInspector").hidden = false;
    $("#mapInspectorEra").textContent = formatHistoricalYear(HISTORY_TIMELINE[state.timelineIndex].year, true);
    $("#mapInspectorName").textContent = "未标注区域";
    $("#mapInspectorPrecision").textContent = "此处可能是海洋、资料空白或未被当前数据集覆盖。";
    return;
  }
  showPolity(feature);
}

function showPolity(feature) {
  state.activeEventIndex = null;
  $$(".event-pin").forEach((pin) => pin.classList.remove("is-active"));
  $("#mapInspector").hidden = true;
  const profile = renderPolityProfile(feature);
  const translated = profile.nameZh;
  const precision = Number(feature.properties.BORDERPRECISION || 1);
  const precisionText = boundaryPrecisionText(precision);
  highlightFeature(feature);
  $("#mapInspector").hidden = false;
  $("#mapInspectorEra").textContent = formatHistoricalYear(HISTORY_TIMELINE[state.timelineIndex].year, true);
  $("#mapInspectorName").textContent = translated;
  $("#mapInspectorPrecision").textContent = `${precisionText}；已高亮这一记录的完整范围。`;
  $("#mapInspector").hidden = true;
  $("#polityDetail").hidden = false;
  panel.classList.remove("is-closed");
}

function hidePolityDetail() {
  clearFeatureHighlight();
  $("#polityDetail").hidden = true;
  $("#mapInspector").hidden = true;
}

function findFeatureAt(lon, lat, features) {
  const matches = [];
  for (let index = 0; index < features.length; index += 1) {
    const feature = features[index];
    if (!feature.geometry) continue;
    const polygons = feature.geometry.type === "Polygon" ? [feature.geometry.coordinates] : feature.geometry.coordinates;
    if (polygons.some((rings) => pointInPolygon(lon, lat, rings))) matches.push(feature);
  }
  return matches.sort((a, b) => featureRenderPriority(b) - featureRenderPriority(a) || featureArea(a) - featureArea(b))[0] || null;
}

function pointInPolygon(lon, lat, rings) {
  if (!rings.length || !pointInRing(lon, lat, rings[0])) return false;
  return !rings.slice(1).some((ring) => pointInRing(lon, lat, ring));
}

function pointInRing(lon, lat, ring) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const xi = unwrapLongitude(ring[i][0], lon);
    const yi = ring[i][1];
    const xj = unwrapLongitude(ring[j][0], lon);
    const yj = ring[j][1];
    const intersects = yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / ((yj - yi) || Number.EPSILON) + xi;
    if (intersects) inside = !inside;
  }
  return inside;
}

function focusCoordinates(lat, lon, immediate = false) {
  const point = latLonToVector(0, lon);
  const targetYaw = -Math.atan2(point.x, point.z);
  const targetPitch = THREE.MathUtils.clamp(
    THREE.MathUtils.degToRad(lat * .8),
    -MAX_GLOBE_PITCH,
    MAX_GLOBE_PITCH
  );
  if (immediate) {
    earthGroup.rotation.set(0, targetYaw, 0);
    globeRig.rotation.x = targetPitch;
    return;
  }
  state.targetYaw = closestYaw(targetYaw, earthGroup.rotation.y);
  state.targetPitch = targetPitch;
}

function resetView() {
  state.targetYaw = closestYaw(0, earthGroup.rotation.y);
  state.targetPitch = 0;
  camera.position.z = 6.15;
  state.autoRotate = false;
  state.dragVelocity = { x: 0, y: 0 };
  syncAutoRotateButton();
}

function zoomBy(amount) {
  camera.position.z = THREE.MathUtils.clamp(camera.position.z + amount, 2.72, 7.8);
}

function syncAutoRotateButton() {
  $("#autoRotateButton").classList.toggle("is-active", state.autoRotate);
}

function animate() {
  requestAnimationFrame(animate);
  const delta = Math.min(clock.getDelta(), .05);
  if (state.targetYaw !== null) {
    const deltaYaw = normalizeAngle(state.targetYaw - earthGroup.rotation.y);
    earthGroup.rotation.y += deltaYaw * .075;
    if (Math.abs(deltaYaw) < .003) state.targetYaw = null;
  } else if (state.autoRotate && !state.dragging) {
    applyScreenRotation(delta * .055, 0);
  } else if (!state.dragging) {
    applyScreenRotation(state.dragVelocity.x, state.dragVelocity.y);
    state.dragVelocity.x *= .94;
    state.dragVelocity.y *= .94;
  }
  if (state.targetPitch !== null) {
    const deltaPitch = state.targetPitch - globeRig.rotation.x;
    globeRig.rotation.x += deltaPitch * .075;
    if (Math.abs(deltaPitch) < .003) state.targetPitch = null;
  }

  updateHistoricalTransition();
  updateEventPinPositions();
  updateCapitalPinPositions();
  renderer.render(scene, camera);
}

function updateHistoricalTransition() {
  if (!transitionStart || !historicalMesh) return;
  const progress = Math.min((performance.now() - transitionStart) / 650, 1);
  historicalMesh.material.opacity = progress * mapOpacity();
  if (fadingHistoricalMesh) fadingHistoricalMesh.material.opacity = (1 - progress) * mapOpacity();
  if (progress >= 1) {
    transitionStart = 0;
    if (fadingHistoricalMesh) {
      disposeHistoricalMesh(fadingHistoricalMesh);
      fadingHistoricalMesh = null;
    }
    trimHistoricalTextureCache();
  }
}

function updateEventPinPositions() {
  earthGroup.updateMatrixWorld(true);
  eventPinLayer.classList.toggle("is-zoomed", camera.position.z < 4.9);
  const rect = canvas.getBoundingClientRect();
  const cameraPosition = camera.position.clone();
  $$(".event-pin").forEach((pin) => {
    const local = eventPoints.get(Number(pin.dataset.eventIndex));
    if (!local) return;
    const world = local.clone().applyMatrix4(earthGroup.matrixWorld);
    const normal = world.clone().normalize();
    const toCamera = cameraPosition.clone().sub(world).normalize();
    const projected = world.clone().project(camera);
    const visible = normal.dot(toCamera) > .18
      && projected.z > -1 && projected.z < 1
      && Math.abs(projected.x) <= 1.04 && Math.abs(projected.y) <= 1.04;
    pin.style.opacity = visible ? "1" : "0";
    pin.style.pointerEvents = visible ? "auto" : "none";
    pin.style.left = `${(projected.x + 1) * .5 * rect.width}px`;
    pin.style.top = `${(-projected.y + 1) * .5 * rect.height}px`;
  });
}

function updateCapitalPinPositions() {
  const rect = canvas.getBoundingClientRect();
  const cameraPosition = camera.position.clone();
  capitalPoints.forEach(({ marker, point }) => {
    const world = point.clone().applyMatrix4(earthGroup.matrixWorld);
    const normal = world.clone().normalize();
    const toCamera = cameraPosition.clone().sub(world).normalize();
    const projected = world.clone().project(camera);
    const visible = normal.dot(toCamera) > .16
      && projected.z > -1 && projected.z < 1
      && Math.abs(projected.x) <= 1.04 && Math.abs(projected.y) <= 1.04;
    marker.style.opacity = visible ? "1" : "0";
    marker.style.left = `${(projected.x + 1) * .5 * rect.width}px`;
    marker.style.top = `${(-projected.y + 1) * .5 * rect.height}px`;
  });
}

const MAX_GLOBE_PITCH = THREE.MathUtils.degToRad(50);

function applyScreenRotation(horizontal, vertical = 0) {
  if (horizontal) earthGroup.rotation.y += horizontal;
  if (vertical) globeRig.rotation.x = THREE.MathUtils.clamp(globeRig.rotation.x + vertical, -MAX_GLOBE_PITCH, MAX_GLOBE_PITCH);
}

function createCoordinateGrid() {
  const material = new THREE.LineBasicMaterial({ color: 0x526d72, transparent: true, opacity: .26, depthWrite: false });
  gridGroup = new THREE.Group();
  const radius = 2.034;
  for (let lat = -60; lat <= 60; lat += 30) {
    const points = [];
    for (let lon = -180; lon <= 180; lon += 3) points.push(latLonToVector(lat, lon, radius));
    gridGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(points), material));
  }
  for (let lon = -150; lon <= 180; lon += 30) {
    const points = [];
    for (let lat = -88; lat <= 88; lat += 3) points.push(latLonToVector(lat, lon, radius));
    gridGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(points), material));
  }
  earthGroup.add(gridGroup);
}

function createGlobeAxis() {
  const material = new THREE.MeshBasicMaterial({ color: 0x96733e, transparent: true, opacity: .62 });
  const axis = new THREE.Mesh(new THREE.CylinderGeometry(.015, .015, 4.6, 10), material);
  globeRig.add(axis);
  [-2.28, 2.28].forEach((y) => {
    const cap = new THREE.Mesh(new THREE.SphereGeometry(.055, 12, 12), material.clone());
    cap.position.y = y;
    globeRig.add(cap);
  });
}

function closestYaw(target, current) {
  return current + normalizeAngle(target - current);
}

function normalizeAngle(angle) {
  return Math.atan2(Math.sin(angle), Math.cos(angle));
}

function createAtmosphere() {
  const vertexShader = `varying vec3 vNormal; varying vec3 vPosition; void main(){vNormal=normalize(normalMatrix*normal);vec4 mvPosition=modelViewMatrix*vec4(position,1.0);vPosition=mvPosition.xyz;gl_Position=projectionMatrix*mvPosition;}`;
  const fragmentShader = `varying vec3 vNormal; varying vec3 vPosition; void main(){vec3 viewDirection=normalize(-vPosition);float rim=pow(1.0-max(dot(vNormal,viewDirection),0.0),3.2);gl_FragColor=vec4(0.28,0.72,0.78,rim*0.42);}`;
  scene.add(new THREE.Mesh(
    new THREE.SphereGeometry(2.12, 96, 72),
    new THREE.ShaderMaterial({ vertexShader, fragmentShader, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })
  ));
}

function createStarfield() {
  const positions = [];
  const random = seededRandom(1492);
  for (let i = 0; i < 1900; i += 1) {
    const radius = 16 + random() * 34;
    const theta = random() * Math.PI * 2;
    const phi = Math.acos(2 * random() - 1);
    positions.push(radius * Math.sin(phi) * Math.cos(theta), radius * Math.cos(phi), radius * Math.sin(phi) * Math.sin(theta));
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  scene.add(new THREE.Points(geometry, new THREE.PointsMaterial({ color: 0xd7d1bd, size: .035, transparent: true, opacity: .62 })));
}

function makeFallbackEarthTexture() {
  const textureCanvas = document.createElement("canvas");
  textureCanvas.width = 1024;
  textureCanvas.height = 512;
  const ctx = textureCanvas.getContext("2d");
  const ocean = ctx.createLinearGradient(0, 0, 0, textureCanvas.height);
  ocean.addColorStop(0, "#173844");
  ocean.addColorStop(.5, "#0a2731");
  ocean.addColorStop(1, "#112d37");
  ctx.fillStyle = ocean;
  ctx.fillRect(0, 0, textureCanvas.width, textureCanvas.height);
  const texture = new THREE.CanvasTexture(textureCanvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function makeCloudTexture() {
  const cloudCanvas = document.createElement("canvas");
  cloudCanvas.width = 1024;
  cloudCanvas.height = 512;
  const ctx = cloudCanvas.getContext("2d");
  const random = seededRandom(42);
  ctx.filter = "blur(12px)";
  for (let i = 0; i < 180; i += 1) {
    ctx.fillStyle = `rgba(236,239,228,${.018 + random() * .06})`;
    ctx.beginPath();
    ctx.ellipse(random() * 1024, random() * 512, 12 + random() * 46, 3 + random() * 11, random() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.filter = "none";
  const texture = new THREE.CanvasTexture(cloudCanvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function latLonToVector(lat, lon, radius = 2.055) {
  const phi = THREE.MathUtils.degToRad(90 - lat);
  const theta = THREE.MathUtils.degToRad(lon + 180);
  return new THREE.Vector3(-radius * Math.sin(phi) * Math.cos(theta), radius * Math.cos(phi), radius * Math.sin(phi) * Math.sin(theta));
}

function preloadAdjacentSnapshots() {
  [state.timelineIndex - 1, state.timelineIndex + 1].forEach(async (index) => {
    const moment = HISTORY_TIMELINE[index];
    if (!moment || geoCache.has(moment.file)) return;
    const observationPolicy = observationPolicyFor(moment.year);
    const displayPolicy = displayPolicyFor(moment.file);
    if (observationPolicy?.display_mode === "no-approved-snapshot" || displayPolicy.display_mode === "suppress-historical-overlay") return;
    try {
      const response = await loadMapData(`./data/historical-basemaps/${moment.file}`);
      if (response.ok) {
        const geojson = await response.json();
        prepareHistoricalFeatures(geojson, moment.file, moment.mapYear);
        geoCache.set(moment.file, geojson);
      }
    } catch (error) {
      // A missing adjacent snapshot does not block the active year.
    }
  });
}

function onResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
}

function disposeHistoricalMesh(mesh) {
  earthGroup.remove(mesh);
  if (![...historicalTextureCache.values()].includes(mesh.material.map)) mesh.material.map?.dispose();
  mesh.material.dispose();
  mesh.geometry.dispose();
}

function prepareHistoricalFeatures(geojson, file, mapYear) {
  if (geojson.__prepared) return;
  geojson.features.forEach((feature, index) => {
    feature.__index = index;
    feature.__area = feature.geometry ? geometryAreaHint(feature.geometry) : Number.POSITIVE_INFINITY;
    feature.__identity = resolveFeatureIdentity(feature, index, file, mapYear);
  });
  geojson.__prepared = true;
}

function resolveFeatureIdentity(feature, index, file, mapYear) {
  const properties = feature.properties || {};
  const directName = cleanIdentityValue(properties.NAME);
  if (directName) return { name: directName, kind: "direct", source: "NAME" };

  const referenceName = cleanIdentityValue(properties.REFERENCE_NAME);
  if (referenceName) return { name: referenceName, kind: "reference", source: "REFERENCE_NAME" };

  for (const key of ["ABBREVN", "SUBJECTO", "PARTOF"]) {
    const value = cleanIdentityValue(properties[key]);
    if (value && !/^(true|false|unclaimed|unknown|none|n\/a|\d+)$/i.test(value)) {
      return { name: value, kind: "restored", source: key };
    }
  }

  const yearCode = mapYear < 0 ? `BC${String(Math.abs(mapYear)).padStart(4, "0")}` : String(mapYear).padStart(4, "0");
  const fileCode = file.replace(/^world_|\.geojson$/g, "").toUpperCase();
  return {
    name: `待考区域 ${yearCode}-${String(index + 1).padStart(4, "0")}`,
    kind: "unresolved",
    source: fileCode
  };
}

function cleanIdentityValue(value) {
  if (value === null || value === undefined) return "";
  return String(value).replace(/\s+/g, " ").trim();
}

function featureIdentity(feature) {
  return feature.__identity || resolveFeatureIdentity(
    feature,
    feature.__index || 0,
    state.currentSnapshotFile || "world_unknown.geojson",
    state.currentMapYear ?? HISTORY_TIMELINE[state.timelineIndex].mapYear
  );
}

function displayFeatureName(feature) {
  return profileForFeature(feature).nameZh || "待译政权区域";
}

function profileForFeature(feature) {
  const identity = featureIdentity(feature);
  const profile = resolvePolityProfile(identity.name, HISTORY_TIMELINE[state.timelineIndex].year);
  if (feature.properties?.DISPLAY_NAME_ZH) profile.nameZh = feature.properties.DISPLAY_NAME_ZH;
  else if (!profile.covered && identity.kind !== "unresolved") profile.nameZh = translatePolityName(identity.name) || "待译政权区域";
  if (identity.kind === "unresolved") profile.nameZh = "待译政权区域";
  return profile;
}

function renderPolityProfile(feature, introduction = "") {
  const identity = featureIdentity(feature);
  const profile = profileForFeature(feature);
  const profileType = profile.covered ? "政权资料卡" : "待补资料卡";
  const facts = [
    ["首都", profile.capital],
    ["存续", profile.lifespan],
    ["当年统治者", profile.ruler],
    ["职衔", profile.office]
  ];
  const dataStatus = featureDataStatus(feature);
  if (dataStatus.boundary) facts.push(["边界状态", dataStatus.boundary]);
  if (dataStatus.confidence) facts.push(["资料置信度", dataStatus.confidence]);
  if (dataStatus.sources) facts.push(["资料依据", dataStatus.sources]);

  $("#polityDetailType").textContent = profileType;
  $("#polityName").textContent = profile.nameZh;
  $("#polityAlias").textContent = identity.kind === "unresolved"
    ? "该区域尚未完成中文政权译名核对"
    : "历史地图原名已转换为中文展示";
  $("#politySummary").textContent = profile.summary;
  const factsElement = $("#polityFacts");
  factsElement.replaceChildren(...facts.map(([label, value]) => {
    const wrapper = document.createElement("div");
    const term = document.createElement("dt");
    const definition = document.createElement("dd");
    term.textContent = label;
    definition.textContent = value;
    wrapper.append(term, definition);
    return wrapper;
  }));

  const notes = [introduction, featureIdentityNote(feature), profile.note];
  $("#polityMeta").textContent = notes.filter(Boolean).join("");
  return profile;
}

function featureDataStatus(feature) {
  const properties = feature.properties || {};
  const boundary = properties.BOUNDARY_STATUS === "reference-only-requires-l2-boundary-review"
    ? "政权参考面，待 L2 边界复核"
    : properties.BOUNDARY_STATUS === "detailed-source-reference"
      ? "已采用资料库细化轮廓；仍按教学用途展示"
    : properties.BOUNDARY_STATUS === "original-generalized-teaching-reference"
      ? "原创教学概览边界，不含省级区划"
      : properties.BOUNDARY_STATUS === "contextual-cultural-reference"
        ? "文化或族群活动范围，不等同于国家疆域"
      : properties.BOUNDARY_STATUS === "unreviewed-source-reference"
        ? "原始历史快照参考轮廓，尚未逐区审核"
      : "";
  const confidence = properties.CONFIDENCE === "low"
    ? "低：名称与年代已初核，边界未认证"
    : properties.CONFIDENCE === "medium"
      ? "中：适合识别政权关系，细部边界仍待持续核校"
      : "";
  const sourceTitles = Array.isArray(properties.SOURCE_TITLES) ? properties.SOURCE_TITLES.filter(Boolean) : [];
  return { boundary, confidence, sources: sourceTitles.join("；") };
}

function featureIdentityNote(feature) {
  const identity = featureIdentity(feature);
  if (feature.properties?.BOUNDARY_STATUS === "detailed-source-reference") {
    return "该政权已使用历史边界资料中的细化轮廓，并统一为本网站的中文政权名称。";
  }
  if (feature.properties?.BOUNDARY_STATUS === "original-generalized-teaching-reference") {
    return "此面为按政权关系绘制的原创教学概览层，未使用教材扫描图或省级行政边界。";
  }
  if (feature.properties?.BOUNDARY_STATUS === "contextual-cultural-reference") {
    return "该范围来自历史快照的文化或族群背景层，使用虚线和低透明度显示，不作为国家疆界。";
  }
  if (feature.properties?.BOUNDARY_STATUS === "unreviewed-source-reference") {
    return "该轮廓用于补足同时代空间背景，尚未完成逐区史学复核，因此不作为确定疆域。";
  }
  if (identity.kind === "direct") return "名称来自当前历史地图快照。";
  if (identity.kind === "reference") return "名称由相同几何轮廓的公开历史地图参照补足，并保留资料类型说明。";
  if (identity.kind === "restored") return "原始主名称为空，现已从地图附属字段补足记录。";
  const context = modernGeographicContext(feature);
  return `原始快照没有提供可核实的历史名称，因此保留唯一待考编号${context ? `；其范围约涉及今天的${context}` : ""}，未用现代地名冒充古代政权。`;
}

function modernGeographicContext(feature) {
  if (feature.__modernContext !== undefined) return feature.__modernContext;
  if (!referenceGeojson || !feature.geometry) return "";
  const names = [];
  for (const [lon, lat] of representativePoints(feature.geometry)) {
    const match = findNamedFeatureAt(lon, lat, referenceGeojson.features);
    if (!match) continue;
    const name = translatePolityName(cleanIdentityValue(match.properties?.NAME));
    if (name && !names.includes(name)) names.push(name);
    if (names.length >= 3) break;
  }
  feature.__modernContext = names.join("、");
  return feature.__modernContext;
}

function findNamedFeatureAt(lon, lat, features) {
  const matches = [];
  for (const feature of features) {
    if (!feature.geometry || !cleanIdentityValue(feature.properties?.NAME)) continue;
    const polygons = feature.geometry.type === "Polygon" ? [feature.geometry.coordinates] : feature.geometry.coordinates;
    if (polygons.some((rings) => pointInPolygon(lon, lat, rings))) matches.push(feature);
  }
  return matches.sort((a, b) => featureArea(a) - featureArea(b))[0] || null;
}

function representativePoints(geometry) {
  const polygons = geometry.type === "Polygon" ? [geometry.coordinates] : geometry.coordinates;
  return polygons
    .map((rings) => ({ rings, area: polygonAreaHint(rings), point: interiorPoint(rings) }))
    .filter((entry) => entry.point)
    .sort((a, b) => b.area - a.area)
    .slice(0, 5)
    .map((entry) => entry.point);
}

function interiorPoint(rings) {
  const outer = rings[0];
  if (!outer?.length) return null;
  const longitudes = outer.map(([lon]) => unwrapLongitude(lon, outer[0][0]));
  const latitudes = outer.map(([, lat]) => lat);
  const minLon = Math.min(...longitudes);
  const maxLon = Math.max(...longitudes);
  const minLat = Math.min(...latitudes);
  const maxLat = Math.max(...latitudes);
  for (let row = 1; row <= 7; row += 1) {
    for (let column = 1; column <= 7; column += 1) {
      const lon = normalizeLongitude(minLon + ((maxLon - minLon) * column) / 8);
      const lat = minLat + ((maxLat - minLat) * row) / 8;
      if (pointInPolygon(lon, lat, rings)) return [lon, lat];
    }
  }
  return [normalizeLongitude(outer[0][0]), outer[0][1]];
}

function featureArea(feature) {
  if (Number.isFinite(feature.__area)) return feature.__area;
  return feature.geometry ? geometryAreaHint(feature.geometry) : Number.POSITIVE_INFINITY;
}

function geometryAreaHint(geometry) {
  const polygons = geometry.type === "Polygon" ? [geometry.coordinates] : geometry.coordinates;
  return polygons.reduce((total, rings) => total + polygonAreaHint(rings), 0);
}

function polygonAreaHint(rings) {
  if (!rings?.length) return 0;
  return Math.max(0, sphericalRingArea(rings[0]) - rings.slice(1).reduce((total, ring) => total + sphericalRingArea(ring), 0));
}

function sphericalRingArea(ring) {
  if (!ring?.length) return 0;
  let total = 0;
  for (let index = 0; index < ring.length; index += 1) {
    const [lonA, latA] = ring[index];
    const [lonB, latB] = ring[(index + 1) % ring.length];
    let deltaLon = THREE.MathUtils.degToRad(lonB - lonA);
    if (deltaLon > Math.PI) deltaLon -= Math.PI * 2;
    if (deltaLon < -Math.PI) deltaLon += Math.PI * 2;
    total += deltaLon * (2 + Math.sin(THREE.MathUtils.degToRad(latA)) + Math.sin(THREE.MathUtils.degToRad(latB)));
  }
  return Math.abs(total / 2);
}

function polityColor(name) {
  let hash = 2166136261;
  for (let i = 0; i < name.length; i += 1) hash = Math.imul(hash ^ name.charCodeAt(i), 16777619);
  const palette = ["#d38c69", "#d7b264", "#8db5a5", "#6f9db2", "#9b8fc0", "#b78290", "#7da278", "#c89b72", "#7692a5", "#a0a36f"];
  return palette[Math.abs(hash) % palette.length];
}

function rgba(hex, alpha) {
  const value = hex.replace("#", "");
  const number = Number.parseInt(value, 16);
  return `rgba(${number >> 16},${(number >> 8) & 255},${number & 255},${alpha})`;
}

function boundaryPrecisionText(precision) {
  if (precision >= 3) return "资料中标为较明确边界，仍不等同于现代测绘国界";
  if (precision === 2) return "依据多类资料重建的参考范围";
  return "约略或推定范围，具体边缘存在较大争议";
}

function translatePolityName(name) {
  const dictionary = {
    "Song Empire": "宋朝", Liao: "辽朝", "Byzantine Empire": "拜占庭帝国", "Fatimid Caliphate": "法蒂玛哈里发国",
    "Chola state": "朱罗王朝", "Kyivan Rus": "基辅罗斯", "Holy Roman Empire": "神圣罗马帝国", "Abbasid Caliphate": "阿拔斯哈里发国",
    "Achaemenid Empire": "阿契美尼德波斯帝国", "Roman Empire": "罗马帝国", "Roman Republic": "罗马共和国", "Han Empire": "汉帝国",
    "Tang Empire": "唐朝", "Sui Empire": "隋朝", "Jin Empire": "晋朝", "Yuan Empire": "元朝",
    Qin: "秦国", "Empire of Alexander": "亚历山大帝国", "Mauryan Empire": "孔雀帝国", "Mongol Empire": "蒙古帝国",
    "Ming Empire": "明朝", "Qing Empire": "清朝", "Ottoman Empire": "奥斯曼帝国", "Mughal Empire": "莫卧儿帝国",
    "Austro-Hungarian Empire": "奥匈帝国", "German Empire": "德意志帝国", "Russian Empire": "俄罗斯帝国",
    "Empire of Japan": "日本帝国", "Manchu Empire": "清帝国", "British Raj": "英属印度",
    "Sasanian Empire": "萨珊帝国", "Tufan Empire": "吐蕃帝国", "Kingdom of Kapisa": "迦毕试王国",
    "Kingdom of Sind": "信德王国",
    "Achaemenid Empire": "阿契美尼德波斯帝国", "Carthaginian Empire": "迦太基共和国", Carthage: "迦太基共和国",
    "Roman Republic": "罗马共和国", Rome: "罗马共和国", "Roman Empire": "罗马帝国", "Ptolemaic Kingdom": "托勒密埃及",
    "Seleucid Kingdom": "塞琉古帝国", Parthia: "帕提亚帝国", "Parthian Empire": "帕提亚帝国", Meroe: "库施王国（麦罗埃时期）",
    Axum: "阿克苏姆王国", Numidia: "努米底亚王国", Mauretania: "毛里塔尼亚王国", "Nabatean Kingdom": "纳巴泰王国",
    Saba: "萨巴王国", "Himyarite Kingdom": "希木叶尔王国", "Mauryan Empire": "孔雀帝国", "Gupta Empire": "笈多帝国",
    "Kushan Empire": "贵霜帝国", Satavahanihara: "萨塔瓦哈纳王朝", "Greek city-states": "古希腊城邦",
    "Macedon and Hellenic League": "马其顿及希腊同盟", "Kingdom of Antigonus": "安提柯王国", "Kingdom of Kassander": "卡山德王国", "Kingdom of Lysimachus": "吕西马科斯王国",
    Xiongnu: "匈奴帝国", Koguryo: "高句丽", Paekche: "百济", Silla: "新罗", Judea: "犹太地区",
    "Teotihuacán": "特奥蒂瓦坎文明", Moche: "莫切文明", Nazca: "纳斯卡文明", "Monte Albán": "蒙特阿尔班萨波特克政权",
    Chavin: "查文文化", Olmec: "奥尔梅克文明", Paracas: "帕拉卡斯文化",
    "Eastern Roman Empire": "东罗马帝国", "Western Roman Empire": "西罗马帝国", Persia: "萨珊波斯", "Empire of Ghana": "加纳帝国",
    "Hunnic Empire": "匈人帝国", Jin: "东晋", Ruanruan: "柔然汗国", Gaya: "伽倻",
    Ghana: "加纳帝国", Mali: "马里帝国", Songhai: "桑海帝国", Kanem: "卡涅姆帝国", "Bornu-Kanem": "卡涅姆-博尔努帝国",
    "Great Zimbabwe": "大津巴布韦王国", Ethiopia: "埃塞俄比亚帝国", Benin: "贝宁王国", Oyo: "奥约帝国", Congo: "刚果王国",
    "Hausa States": "豪萨诸城邦", Luba: "卢巴王国", Lunda: "隆达王国", Asante: "阿散蒂帝国", Dahomey: "达荷美王国",
    "Almohad Caliphate": "穆瓦希德哈里发国", "Hafsid Caliphate": "哈夫斯王朝", "Mamluke Sultanate": "马穆鲁克苏丹国",
    Makkura: "马库里亚王国", Alwa: "阿洛迪亚王国", Funj: "丰吉苏丹国", Darfur: "达尔富尔苏丹国", Wadai: "瓦达伊苏丹国",
    "Mossi States": "莫西诸王国", "Expansionist Kingdom of Merina": "梅里纳王国",
    "Khmer Empire": "高棉帝国", Ayutthaya: "阿瑜陀耶王国", Sukhothai: "素可泰王国", "Srivijaya Empire": "室利佛逝帝国",
    Bagan: "蒲甘王国", Pagan: "蒲甘王国", "Sultanate of Delhi": "德里苏丹国", Vijayanagara: "毗奢耶那伽罗帝国",
    Bengal: "孟加拉苏丹国", Champa: "占城", Goryeo: "高丽", "Đại Việt": "大越", "Timurid Empire": "帖木儿帝国", "Safavid Empire": "萨法维帝国",
    Malacca: "马六甲苏丹国", "Lan Na": "兰纳王国", Laos: "澜沧王国", Orissa: "奥里萨的伽阇波提王朝",
    "Kara Khitai Khaganate": "西辽", "Kwarizm-Shah": "花剌子模沙朝", "Chagatai Khanate": "察合台汗国", "Golden Horde": "金帐汗国", "Crimean Khanate": "克里米亚汗国",
    "Tiahuanaco Empire": "蒂亚瓦纳科文明", "Huari Empire": "瓦里帝国", "Maya city-states": "玛雅城邦", "Chimú Empire": "奇穆王国",
    "Inca Empire": "印加帝国", "Mexihcah (Triple Alliance)": "阿兹特克三邦同盟", Muisca: "穆伊斯卡联盟", Iroquois: "易洛魁联盟", "Wallmapu (Mapuche)": "马普切地区",
    "Zapotec Empire": "萨波特克诸邦", "Mixtec Empire": "米斯特克诸邦", "Aymara kingdoms": "艾马拉诸王国", Taino: "泰诺酋邦",
    Tungus: "通古斯人", "Paleo-Siberian hunter-gatherers": "古西伯利亚狩猎采集区",
    "Chinese warlords": "中国军阀控制区", Mongolia: "蒙古人民共和国", "French Indo-China": "法属印度支那",
    "United Kingdom of Great Britain and Ireland": "大不列颠及爱尔兰联合王国",
    China: "中国", Japan: "日本", France: "法国", Germany: "德国", Russia: "俄罗斯", USSR: "苏联", "United States": "美国", "United Kingdom": "英国",
    Pakistan: "巴基斯坦", India: "印度", Afghanistan: "阿富汗", Iran: "伊朗", Iraq: "伊拉克", Turkey: "土耳其",
    Kazakhstan: "哈萨克斯坦", Uzbekistan: "乌兹别克斯坦", Turkmenistan: "土库曼斯坦", Tajikistan: "塔吉克斯坦", Kyrgyzstan: "吉尔吉斯斯坦",
    Nepal: "尼泊尔", Bhutan: "不丹", Bangladesh: "孟加拉国", Myanmar: "缅甸", Thailand: "泰国", Vietnam: "越南", Korea: "朝鲜半岛",
    Italy: "意大利", Spain: "西班牙", Portugal: "葡萄牙", Poland: "波兰", Ukraine: "乌克兰", Greece: "希腊", Egypt: "埃及"
  };
  return dictionary[name] || "";
}

function normalizeLongitude(lon) {
  return ((lon + 180) % 360 + 360) % 360 - 180;
}

function unwrapLongitude(value, around) {
  let result = value;
  while (result - around > 180) result -= 360;
  while (result - around < -180) result += 360;
  return result;
}

function seededRandom(seed) {
  let value = seed >>> 0;
  return () => {
    value = (value * 1664525 + 1013904223) >>> 0;
    return value / 4294967296;
  };
}

async function loadMapData(path){const name=path.split('/').pop();const response=await fetch('./map-'+name+'.gz');if(!response.ok)return response;return new Response(response.body.pipeThrough(new DecompressionStream('gzip')))}
