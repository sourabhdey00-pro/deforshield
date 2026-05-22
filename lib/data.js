export const stats = [
  { label: "Forests Monitored", value: 1240, suffix: "" },
  { label: "Deforestation Alerts", value: 86, suffix: "" },
  { label: "Carbon Saved", value: 4.2, suffix: "M tons" },
];

export const sidebarLinks = [
  { id: "dashboard", label: "Dashboard", icon: "LayoutDashboard" },
  { id: "satellite", label: "Satellite Feed", icon: "Satellite" },
  { id: "detection", label: "AI Detection", icon: "ScanSearch" },
  { id: "planner", label: "Afforestation Planner", icon: "Trees" },
  { id: "workflow", label: "Workflow", icon: "GitBranch" },
  { id: "about", label: "About", icon: "Info" },
];

export const mapZones = [
  { id: 1, label: "Amazon Basin", status: "healthy", x: 22, y: 40, description: "Forest cover: 94% — No anomalies" },
  { id: 2, label: "Congo Basin", status: "healthy", x: 52, y: 48, description: "Forest cover: 89% — Stable" },
  { id: 3, label: "Borneo", status: "deforested", x: 72, y: 42, description: "Forest cover: 61% — Active clearing" },
  { id: 4, label: "Mato Grosso", status: "risk", x: 28, y: 58, description: "Forest cover: 72% — High risk zone" },
  { id: 5, label: "Sumatra", status: "deforested", x: 68, y: 50, description: "Forest cover: 55% — Critical loss" },
  { id: 6, label: "Daintree QLD", status: "healthy", x: 80, y: 62, description: "Forest cover: 97% — Protected" },
  { id: 7, label: "Yucatan", status: "risk", x: 18, y: 34, description: "Forest cover: 68% — Fragmentation risk" },
];

export const alerts = [
  { id: 1, region: "Borneo, Indonesia", severity: "critical", time: "2 min ago", area: "8.3 ha" },
  { id: 2, region: "Mato Grosso, Brazil", severity: "high", time: "14 min ago", area: "12.4 ha" },
  { id: 3, region: "Sumatra, Indonesia", severity: "critical", time: "31 min ago", area: "6.1 ha" },
  { id: 4, region: "Yucatan, Mexico", severity: "medium", time: "1h 12m ago", area: "3.8 ha" },
  { id: 5, region: "Chiquitano, Bolivia", severity: "high", time: "2h 44m ago", area: "9.2 ha" },
];

export const forestTrendData = [
  { month: "Jan", coverage: 68.2 },
  { month: "Feb", coverage: 67.8 },
  { month: "Mar", coverage: 67.1 },
  { month: "Apr", coverage: 66.4 },
  { month: "May", coverage: 65.9 },
  { month: "Jun", coverage: 65.2 },
  { month: "Jul", coverage: 64.8 },
  { month: "Aug", coverage: 64.1 },
  { month: "Sep", coverage: 63.7 },
  { month: "Oct", coverage: 63.1 },
  { month: "Nov", coverage: 62.6 },
  { month: "Dec", coverage: 62.0 },
];

export const detectionTimeline = [
  { time: "09:42", event: "Satellite pass completed — Borneo sector 4", severity: "info" },
  { time: "09:38", event: "NDVI anomaly detected — Sumatra north", severity: "warning" },
  { time: "09:21", event: "AI model flagged 6.1 ha clearing event", severity: "critical" },
  { time: "08:55", event: "Baseline image captured — Congo Basin", severity: "info" },
  { time: "08:30", event: "Alert dispatched — Mato Grosso agency", severity: "warning" },
];

export const trees = [
  {
    name: "Neem",
    scientificName: "Azadirachta indica",
    climateSuitability: 92,
    soilCompatibility: 88,
    carbonRestore: 4.2,
    growthRate: "Fast",
    color: "#10b981",
    description: "Drought-resistant pioneer species ideal for degraded tropical soils.",
  },
  {
    name: "Sal",
    scientificName: "Shorea robusta",
    climateSuitability: 85,
    soilCompatibility: 91,
    carbonRestore: 6.8,
    growthRate: "Moderate",
    color: "#34d399",
    description: "High-value timber species with excellent carbon sequestration.",
  },
  {
    name: "Bamboo",
    scientificName: "Phyllostachys edulis",
    climateSuitability: 96,
    soilCompatibility: 78,
    carbonRestore: 3.1,
    growthRate: "Very Fast",
    color: "#6ee7b7",
    description: "Rapid biomass accumulator, ideal for slope stabilization.",
  },
  {
    name: "Teak",
    scientificName: "Tectona grandis",
    climateSuitability: 79,
    soilCompatibility: 84,
    carbonRestore: 8.4,
    growthRate: "Slow",
    color: "#a7f3d0",
    description: "Premium hardwood with highest carbon capture per hectare.",
  },
];

export const plantationZones = [
  { name: "Zone A — Eastern Ghats", area: "240 ha", priority: "high", soil: "Laterite", trees: ["Neem", "Sal"] },
  { name: "Zone B — Sundarbans Buffer", area: "180 ha", priority: "critical", soil: "Alluvial", trees: ["Bamboo"] },
  { name: "Zone C — Aravalli Range", area: "310 ha", priority: "medium", soil: "Sandy loam", trees: ["Neem", "Teak"] },
  { name: "Zone D — Western Ghats", area: "420 ha", priority: "high", soil: "Red laterite", trees: ["Sal", "Teak"] },
];

export const workflowSteps = [
  {
    id: 1,
    icon: "Satellite",
    title: "Satellite Data Acquisition",
    caption: "Sentinel-2 & Landsat imagery captured every 5 days at 10m resolution",
  },
  {
    id: 2,
    icon: "Cpu",
    title: "Image Preprocessing",
    caption: "Atmospheric correction, cloud masking, and radiometric calibration",
  },
  {
    id: 3,
    icon: "BarChart3",
    title: "NDVI / EVI Analysis",
    caption: "Vegetation index computation to detect greenness and biomass change",
  },
  {
    id: 4,
    icon: "Brain",
    title: "CNN AI Detection",
    caption: "ResNet-50 model classifies deforestation with 94.2% accuracy",
  },
  {
    id: 5,
    icon: "Bell",
    title: "Risk Alert Generation",
    caption: "Automated alerts dispatched to forest agencies within 60 seconds",
  },
  {
    id: 6,
    icon: "Trees",
    title: "Afforestation Recommendation",
    caption: "AI suggests optimal species and planting zones based on soil & climate",
  },
];

export const teamRoles = [
  {
    branch: "Aerospace Engineering",
    icon: "Rocket",
    contribution: "Satellite data pipelines, orbital coverage scheduling, remote sensing protocols",
    color: "#3b82f6",
  },
  {
    branch: "AI & Machine Learning",
    icon: "Brain",
    contribution: "CNN deforestation detection, NDVI time-series forecasting, model training",
    color: "#8b5cf6",
  },
  {
    branch: "CS & Business Systems",
    icon: "Monitor",
    contribution: "Dashboard development, afforestation planning tools, stakeholder reporting",
    color: "#10b981",
  },
];
