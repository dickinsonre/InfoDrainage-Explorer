export interface TimelineFeature {
  name: string;
  cat: string;
  region: string;
  major: boolean;
  transformative?: boolean;
}

export interface TimelineRelease {
  version: string;
  year: number;
  milestone: boolean;
  headline: string;
  features: TimelineFeature[];
}

export interface ComparisonFeature {
  name: string;
  vals: (string | boolean)[];
}

export interface ComparisonCategory {
  cat: string;
  features: ComparisonFeature[];
}

export interface QuizQuestion {
  id: number;
  cat: string;
  diff: string;
  q: string;
  opts: string[];
  correct: number;
  explain: string;
}

export interface SitemapChild {
  id: string;
  title: string;
  guid?: string;
  loaded: boolean;
}

export interface SitemapSection {
  id: string;
  title: string;
  guid?: string;
  loaded: boolean;
  complete?: boolean;
  children?: SitemapChild[];
}

export interface FactsData {
  engine: { name: string; routing: string; equations: string; adopted: string };
  manning: { equation: string; default_n: string };
  colebrook_white: { equation: string; ks_storm: string; ks_sanitary: string; viscosity: string };
  cv: { equation: string; default: string; range: string; winter: string; cv_times_cr: string };
  runoff_methods: number;
  swc_innovation: string;
  licensing_tiers: string[];
  file_format: string;
  c3d_min_version: string;
  conductivity: { material: string; porosity: string; k: string }[];
}

export interface AppData {
  timeline: TimelineRelease[];
  comparison: ComparisonCategory[];
  quiz: QuizQuestion[];
  sitemap: SitemapSection[];
  facts: FactsData;
}

export const BASE_URL = "https://help.autodesk.com/view/INFDS/ENU/?guid=";

export const APP_DATA: AppData = {
  timeline: [
    {
      version: "2017.2", year: 2017, milestone: false,
      headline: "Foundation Release",
      features: [
        { name: "Profile view revamp", cat: "ui", region: "global", major: false },
        { name: "GIS import wizard", cat: "data_io", region: "global", major: false },
        { name: "SBUH runoff method", cat: "hydrology", region: "usa", major: true },
        { name: "Variable outfall matrix", cat: "hydraulics", region: "global", major: false },
        { name: "Welcome screen", cat: "ui", region: "global", major: false }
      ]
    },
    {
      version: "2017.3", year: 2017, milestone: false,
      headline: "Reporting & Export",
      features: [
        { name: "GIS Export Wizard", cat: "data_io", region: "global", major: true },
        { name: "Plot Profile + CAD export", cat: "reporting", region: "global", major: true },
        { name: "Take Off Data reports", cat: "reporting", region: "global", major: false },
        { name: "Box culvert connections", cat: "hydraulics", region: "global", major: false },
        { name: "Synchronize manhole elevations", cat: "design", region: "global", major: false }
      ]
    },
    {
      version: "2018.1", year: 2018, milestone: false,
      headline: "Pipe Sizing Revolution",
      features: [
        { name: "Preliminary Pipe Sizing wizard", cat: "design", region: "global", major: true },
        { name: "Preliminary Sizing Ribbon", cat: "ui", region: "global", major: false },
        { name: "HEC-22 pipe sizing report", cat: "reporting", region: "usa", major: true },
        { name: "Methode de Caquot report", cat: "reporting", region: "europe", major: true },
        { name: "IDF Table (NOAA, KOSTRA)", cat: "rainfall", region: "global", major: true },
        { name: "Chamber stormwater control", cat: "swc", region: "global", major: true },
        { name: "Cv Calculator", cat: "hydrology", region: "global", major: false },
        { name: "Seasonal Cv values", cat: "hydrology", region: "uk", major: false },
        { name: "Colebrook-White option", cat: "hydraulics", region: "global", major: true }
      ]
    },
    {
      version: "2018.2", year: 2018, milestone: false,
      headline: "HEC-22 Inlets & Data Exchange",
      features: [
        { name: "HEC-22 Inlet calculations", cat: "design", region: "usa", major: true },
        { name: "Simplified Modified Rational", cat: "hydrology", region: "usa", major: true },
        { name: "CSV/XLS/TXT import/export", cat: "data_io", region: "global", major: true },
        { name: "Minimal excavation pipe sizing", cat: "design", region: "global", major: false },
        { name: "Rainfall Viewer", cat: "ui", region: "global", major: false },
        { name: "Edit in Profile view", cat: "ui", region: "global", major: false },
        { name: "NOAA Atlas 14 support", cat: "rainfall", region: "usa", major: true },
        { name: "FEH 2013 support", cat: "rainfall", region: "uk", major: true }
      ]
    },
    {
      version: "2019.1", year: 2019, milestone: true,
      headline: "SWMM5 Engine Adoption -- TURNING POINT",
      features: [
        { name: "EPA SWMM 5 simulation engine", cat: "engine", region: "global", major: true, transformative: true },
        { name: "Hydraulic LIDs (beyond SWMM5)", cat: "swc", region: "global", major: true, transformative: true },
        { name: "User-defined conduits", cat: "hydraulics", region: "global", major: false },
        { name: "PIMP (Percentage Impermeable)", cat: "hydrology", region: "uk", major: false },
        { name: "Urban creep", cat: "hydrology", region: "uk", major: false },
        { name: "Chinese design rainfall", cat: "rainfall", region: "china", major: true }
      ]
    },
    {
      version: "2020.1", year: 2020, milestone: false,
      headline: "Hydraulic LID Maturity",
      features: [
        { name: "SWC backwater analysis", cat: "swc", region: "global", major: true },
        { name: "Manhole sizing wizard", cat: "design", region: "global", major: true },
        { name: "Regional modes (UK/USA/Global)", cat: "ui", region: "global", major: true },
        { name: "Multiple rainfall datasets", cat: "rainfall", region: "global", major: true },
        { name: "Cellular Storage SWC", cat: "swc", region: "global", major: true },
        { name: "Hydro-Brakes calculator", cat: "design", region: "uk", major: false },
        { name: "ReFH2 Unit Hydrograph", cat: "hydrology", region: "uk", major: true },
        { name: "MicroDrainage import/export", cat: "data_io", region: "uk", major: true }
      ]
    },
    {
      version: "2020.2", year: 2020, milestone: true,
      headline: "Civil 3D Integration Launch",
      features: [
        { name: "InfoDrainage for Civil 3D plugin", cat: "integration", region: "global", major: true, transformative: true },
        { name: "Audit Reports", cat: "reporting", region: "global", major: true },
        { name: "Properties panel", cat: "ui", region: "global", major: false },
        { name: "Connection entry/exit losses", cat: "hydraulics", region: "global", major: false },
        { name: "Dendritic numbering", cat: "design", region: "global", major: false }
      ]
    },
    {
      version: "2021.1", year: 2021, milestone: false,
      headline: "3D Visualization",
      features: [
        { name: "3D Views with animation", cat: "ui", region: "global", major: true },
        { name: "Views Ribbon", cat: "ui", region: "global", major: false },
        { name: "Rural Runoff Calculator", cat: "hydrology", region: "uk", major: false }
      ]
    },
    {
      version: "2021.2", year: 2021, milestone: false,
      headline: "Sanitary Sewer Design",
      features: [
        { name: "Sanitary sewer design", cat: "design", region: "global", major: true },
        { name: "EN752 Discharge Units", cat: "design", region: "uk", major: false },
        { name: "Base Flow inflow type", cat: "hydrology", region: "global", major: false },
        { name: "Advanced pipe design", cat: "design", region: "global", major: false }
      ]
    },
    {
      version: "2021.5", year: 2021, milestone: false,
      headline: "2D Engine Upgrade",
      features: [
        { name: "New faster 2D deluge engine", cat: "engine", region: "global", major: true },
        { name: "Irregular triangular meshes", cat: "engine", region: "global", major: false }
      ]
    },
    {
      version: "2021.6", year: 2021, milestone: true,
      headline: "1D-2D Coupled Analysis",
      features: [
        { name: "1D-2D coupled analysis", cat: "engine", region: "global", major: true, transformative: true }
      ]
    },
    {
      version: "2021.7", year: 2021, milestone: false,
      headline: "Civil 3D Catchments",
      features: [
        { name: "Import/Export catchments in C3D", cat: "integration", region: "global", major: true },
        { name: "Annotations for plan view", cat: "ui", region: "global", major: false },
        { name: "Critical by Return Period", cat: "reporting", region: "global", major: false }
      ]
    },
    {
      version: "2023.0", year: 2023, milestone: false,
      headline: "CAD Import + Rebranding",
      features: [
        { name: "Import pipes/manholes from CAD", cat: "data_io", region: "global", major: true },
        { name: "SWMM Runoff method", cat: "hydrology", region: "global", major: true }
      ]
    },
    {
      version: "2023.2", year: 2023, milestone: false,
      headline: "Countrification",
      features: [
        { name: "Australian rainfall (ARR19/BOM)", cat: "rainfall", region: "australia", major: true },
        { name: "US rainfall (NOAA/NRCS)", cat: "rainfall", region: "usa", major: true },
        { name: "US-Survey feet", cat: "ui", region: "usa", major: false }
      ]
    },
    {
      version: "2023.3", year: 2023, milestone: false,
      headline: "Autodesk Integration",
      features: [
        { name: "Extended datasets in Civil 3D", cat: "integration", region: "global", major: true },
        { name: "Improved meshing engine", cat: "engine", region: "global", major: false },
        { name: "RealDWG integration", cat: "data_io", region: "global", major: false },
        { name: "Crash reporting (CER)", cat: "ui", region: "global", major: false }
      ]
    },
    {
      version: "2024.0", year: 2024, milestone: false,
      headline: "Design Logic + Localization",
      features: [
        { name: "Design Logic Switch", cat: "design", region: "global", major: true },
        { name: "FEH 2022 support", cat: "rainfall", region: "uk", major: true },
        { name: "Localization (5 languages)", cat: "ui", region: "global", major: true },
        { name: "Arc pipes for Civil 3D", cat: "integration", region: "global", major: false }
      ]
    },
    {
      version: "2024.1", year: 2024, milestone: false,
      headline: "HGL/EGL + Part Families",
      features: [
        { name: "HGL and EGL in profile view", cat: "reporting", region: "global", major: true },
        { name: "Part-family awareness", cat: "design", region: "global", major: true },
        { name: "Improved C3D mapping", cat: "integration", region: "global", major: false }
      ]
    },
    {
      version: "2024.2", year: 2024, milestone: false,
      headline: "Clash Detection",
      features: [
        { name: "Clash Detection tool", cat: "design", region: "global", major: true },
        { name: "HEC-22 improvements", cat: "design", region: "usa", major: false }
      ]
    },
    {
      version: "2024.3", year: 2024, milestone: true,
      headline: "Cloud Analysis",
      features: [
        { name: "Cloud analysis capability", cat: "engine", region: "global", major: true, transformative: true },
        { name: "Clash detection for SWCs", cat: "design", region: "global", major: false },
        { name: "HEC-22 multiple inlet types", cat: "design", region: "usa", major: false }
      ]
    },
    {
      version: "2024.4", year: 2024, milestone: true,
      headline: "ML Deluge Flood Mapping",
      features: [
        { name: "Machine Learning deluge", cat: "engine", region: "global", major: true, transformative: true },
        { name: "Results migration to Civil 3D", cat: "integration", region: "global", major: true },
        { name: "Memory leak fixes", cat: "performance", region: "global", major: false }
      ]
    },
    {
      version: "2025.0", year: 2025, milestone: false,
      headline: "ML Deluge + SWC Stamping",
      features: [
        { name: "Pond/swale stamping in ML deluge", cat: "engine", region: "global", major: true },
        { name: "Interactive ML deluge", cat: "engine", region: "global", major: false }
      ]
    },
    {
      version: "2025.1", year: 2025, milestone: false,
      headline: "Flexible Reporting",
      features: [
        { name: "Flexible Reporting (Tech Preview)", cat: "reporting", region: "global", major: true },
        { name: "Enhanced C3D results migration", cat: "integration", region: "global", major: true },
        { name: "HGL/EGL/Freeboard in summary", cat: "reporting", region: "global", major: false }
      ]
    },
    {
      version: "2025.2", year: 2025, milestone: false,
      headline: "Culvert Analysis",
      features: [
        { name: "Culvert analysis (57 types)", cat: "hydraulics", region: "global", major: true },
        { name: "Speed improvements (3D off)", cat: "performance", region: "global", major: false },
        { name: "Flexible Reporting Part 2", cat: "reporting", region: "global", major: false }
      ]
    },
    {
      version: "2025.3", year: 2025, milestone: false,
      headline: "Flexible Reporting Released",
      features: [
        { name: "Flexible Reporting (released)", cat: "reporting", region: "global", major: true },
        { name: "Outfall behavior (gated/non-gated)", cat: "hydraulics", region: "global", major: true }
      ]
    },
    {
      version: "2025.4", year: 2025, milestone: false,
      headline: "Land Use Polygons",
      features: [
        { name: "Land Use/Soil Type polygons", cat: "hydrology", region: "global", major: true }
      ]
    },
    {
      version: "2025.5", year: 2025, milestone: false,
      headline: "Simulation Health",
      features: [
        { name: "Simulation Health Reporting", cat: "reporting", region: "global", major: true }
      ]
    },
    {
      version: "2026.0", year: 2026, milestone: false,
      headline: "Backwards Compatibility",
      features: [
        { name: "Save As previous versions", cat: "data_io", region: "global", major: true },
        { name: "Desbordes rainfall (trimmed)", cat: "rainfall", region: "europe", major: true },
        { name: "Australian rainfall improvements", cat: "rainfall", region: "australia", major: false }
      ]
    },
    {
      version: "2026.1", year: 2026, milestone: false,
      headline: "Autoprofiling + Bend Loss",
      features: [
        { name: "Autoprofiling feature", cat: "design", region: "global", major: true },
        { name: "Bend Loss (AASHTO)", cat: "hydraulics", region: "usa", major: true },
        { name: "Improved Parts List Management", cat: "design", region: "global", major: false }
      ]
    },
    {
      version: "2026.2", year: 2026, milestone: false,
      headline: "Pipe Attributes + Swale Velocity",
      features: [
        { name: "Additional pipe attributes", cat: "design", region: "global", major: false },
        { name: "Swale velocity results", cat: "swc", region: "global", major: true }
      ]
    },
    {
      version: "2026.3", year: 2026, milestone: false,
      headline: "Composite CN + Custom Parts",
      features: [
        { name: "Composite Curve Number reporting", cat: "hydrology", region: "global", major: true },
        { name: "Civil 3D custom parts mapping", cat: "integration", region: "global", major: true }
      ]
    },
    {
      version: "2026.4", year: 2026, milestone: false,
      headline: "Current Release -- Catchment Roundtripping",
      features: [
        { name: "C3D styles preserved on import", cat: "integration", region: "global", major: true },
        { name: "New catchment runoff roundtripping", cat: "integration", region: "global", major: true },
        { name: "Inlet destinations (bioretention/swales)", cat: "swc", region: "global", major: true },
        { name: "Land use/soil type recalc preference", cat: "hydrology", region: "global", major: false }
      ]
    }
  ],

  comparison: [
    {
      cat: "Core Engine", features: [
        { name: "Simulation engine", vals: ["SWMM 5.2.2 (custom)", "SWMM 5.2.x", "Proprietary"] },
        { name: "Routing method", vals: ["Dynamic Wave", "Dynamic Wave / Kinematic", "Dynamic Wave"] },
        { name: "Equations", vals: ["St. Venant", "St. Venant", "St. Venant"] },
        { name: "2D surface analysis", vals: [true, false, true] },
        { name: "1D-2D coupling", vals: [true, false, true] },
        { name: "Cloud simulation", vals: [true, false, true] },
        { name: "ML-based flood mapping", vals: [true, false, false] }
      ]
    },
    {
      cat: "Pipe Friction", features: [
        { name: "Manning equation", vals: [true, true, true] },
        { name: "Colebrook-White", vals: [true, false, true] },
        { name: "Darcy-Weisbach", vals: [false, true, false] }
      ]
    },
    {
      cat: "Hydrology", features: [
        { name: "Total runoff methods", vals: ["16", "3-4", "15+"] },
        { name: "SCS / Curve Number", vals: [true, true, true] },
        { name: "SBUH", vals: [true, false, true] },
        { name: "UK (FSR/FEH/ReFH/ReFH2)", vals: [true, false, true] },
        { name: "Australian (Laurenson)", vals: [true, false, true] },
        { name: "Modified Rational", vals: [true, false, false] },
        { name: "SWMM nonlinear reservoir", vals: [true, true, true] }
      ]
    },
    {
      cat: "Stormwater Controls", features: [
        { name: "Placement", vals: ["In-network", "On-catchment", "In-network"] },
        { name: "Treatment trains", vals: [true, false, true] },
        { name: "Reverse flow through SWC", vals: [true, false, true] },
        { name: "Time of Travel", vals: [true, false, true] },
        { name: "Inlet restrictions", vals: [true, false, true] },
        { name: "Backwater analysis", vals: [true, false, true] }
      ]
    },
    {
      cat: "Design Tools", features: [
        { name: "Auto pipe sizing wizard", vals: [true, false, true] },
        { name: "HEC-22 sizing report", vals: [true, false, false] },
        { name: "Caquot sizing report", vals: [true, false, false] },
        { name: "Clash detection", vals: [true, false, false] },
        { name: "Audit reports", vals: [true, false, false] },
        { name: "Flexible reporting", vals: [true, false, true] },
        { name: "Culvert analysis (57 types)", vals: [true, false, true] },
        { name: "Sanitary sewer design", vals: [true, true, true] }
      ]
    },
    {
      cat: "Integration", features: [
        { name: "Civil 3D roundtrip", vals: [true, false, false] },
        { name: "MicroDrainage files", vals: [true, false, false] },
        { name: "Ruby scripting", vals: [false, false, true] },
        { name: "Python scripting", vals: [false, false, true] },
        { name: "Open source", vals: [false, true, false] },
        { name: "CAD import/export", vals: [true, false, true] },
        { name: "HGL/EGL to Civil 3D", vals: [true, false, false] }
      ]
    },
    {
      cat: "Results & Visualization", features: [
        { name: "HGL/EGL in profile", vals: [true, true, true] },
        { name: "3D animated views", vals: [true, false, true] },
        { name: "AVI video export", vals: [true, false, true] },
        { name: "Simulation health", vals: [true, false, true] },
        { name: "Multiple phases/scenarios", vals: [true, false, true] }
      ]
    },
    {
      cat: "Commercial", features: [
        { name: "Price", vals: ["Subscription", "Free", "Subscription"] },
        { name: "Tiered licensing", vals: [true, false, false] },
        { name: "Localization", vals: ["5 languages", "English", "4 languages"] }
      ]
    }
  ],

  quiz: [
    { id: 1, cat: "engine", diff: "medium", q: "What hydraulic simulation engine does InfoDrainage use internally?", opts: ["HEC-RAS", "EPA SWMM 5.2.2 (customized)", "Mike Urban", "InfoWorks proprietary"], correct: 1, explain: "InfoDrainage uses a customized version of EPA SWMM 5.2.2 with Dynamic Wave routing, adopted in version 2019.1." },
    { id: 2, cat: "hydrology", diff: "easy", q: "How many runoff generation methods does InfoDrainage support?", opts: ["4", "8", "12", "16"], correct: 3, explain: "InfoDrainage supports 16 runoff methods including SCS, SBUH, ToC, FSR, FEH, ReFH, ReFH2, Laurenson, Modified Rational, SWMM, and more." },
    { id: 3, cat: "pipe_friction", diff: "medium", q: "What fixed kinematic viscosity does InfoDrainage use in the Colebrook-White formula?", opts: ["1E-03 m\u00B2/s", "1E-06 m\u00B2/s", "1E-09 m\u00B2/s", "Variable with temperature"], correct: 1, explain: "Fixed at 1 centistoke (1E-06 m\u00B2/s). Temperature effects are ignored." },
    { id: 4, cat: "cv", diff: "hard", q: "In the UK Modified Rational Method, what is Cv (0.75) \u00D7 Cr (1.3)?", opts: ["0.575", "0.975", "1.050", "1.300"], correct: 1, explain: "0.75 \u00D7 1.3 = 0.975 \u2248 1.0. The Modified Rational Method is effectively equivalent to the basic Rational Method." },
    { id: 5, cat: "swc", diff: "hard", q: "How does InfoDrainage's SWC analysis differ from standard SWMM5 LID analysis?", opts: ["Places LIDs on catchments like SWMM5", "Places SWCs IN the network with full hydraulic routing", "Does not support LID analysis", "No difference"], correct: 1, explain: "InfoDrainage places SWCs IN the network for hydraulic routing, reverse flow, and time-of-travel. Standard SWMM5 places LIDs on catchments as hydrological pre-processors." },
    { id: 6, cat: "civil3d", diff: "medium", q: "What Civil 3D version is needed for catchment runoff property roundtripping?", opts: ["Civil 3D 2022", "Civil 3D 2024.1", "Civil 3D 2026.2", "Any version"], correct: 2, explain: "Catchment runoff properties require Civil 3D 2026.2+ with InfoDrainage 2026.4." },
    { id: 7, cat: "flooding", diff: "medium", q: "What happens when water exceeds a non-sealed manhole in InfoDrainage?", opts: ["Water is lost", "Floods into 1000 m\u00B2 area, can re-enter", "Simulation stops", "Stored indefinitely"], correct: 1, explain: "Excess water floods into a 1000 m\u00B2 plan area and can re-enter when system levels drop." },
    { id: 8, cat: "hgl", diff: "medium", q: "Is the HGL in InfoDrainage capped at ground level?", opts: ["Yes, always", "No, shows full surcharge height", "Only in 2D", "User configurable"], correct: 1, explain: "InfoDrainage explicitly does NOT cap HGL at ground level." },
    { id: 9, cat: "history", diff: "hard", q: "In what version did InfoDrainage adopt the SWMM5 engine?", opts: ["2017.2", "2018.1", "2019.1", "2020.1"], correct: 2, explain: "Version 2019.1 was the turning point -- full SWMM5 adoption." },
    { id: 10, cat: "licensing", diff: "easy", q: "Which feature requires more than the Standard license?", opts: ["SuDS design", "Pipe sizing", "Civil 3D integration", "CAD export"], correct: 2, explain: "Civil 3D integration and 1D-2D analysis require the InfoDrainage tier." },
    { id: 11, cat: "rainfall", diff: "medium", q: "How many data points are in InfoDrainage's built-in UK FSR rainfall map?", opts: ["100,000", "1 million", "10 million", "100 million"], correct: 2, explain: "Approximately 10 million digitized points from FSR large-scale maps." },
    { id: 12, cat: "pipe_friction", diff: "easy", q: "What is the typical Manning's n for a smooth concrete pipe?", opts: ["0.003", "0.012", "0.035", "0.100"], correct: 1, explain: "Manning's n \u2248 0.012 for smooth concrete, same in both metric and US customary units." },
    { id: 13, cat: "file_formats", diff: "medium", q: "Which MicroDrainage file format can InfoDrainage both import AND export?", opts: ["MDSX", "SRCX", "MDX", "CASX"], correct: 2, explain: "MDX (network designs) supports both import and export. MDSX, SRCX, CASX are import-only." },
    { id: 14, cat: "history", diff: "hard", q: "When was the Civil 3D integration plugin first released?", opts: ["2019.1", "2020.2", "2021.1", "2023.0"], correct: 1, explain: "Version 2020.2 introduced the InfoDrainage for Civil 3D plugin." },
    { id: 15, cat: "engine", diff: "hard", q: "What is the default ponding area for a non-sealed manhole in InfoDrainage?", opts: ["100 m\u00B2", "500 m\u00B2", "1000 m\u00B2", "User-defined only"], correct: 2, explain: "Non-sealed manholes use a fixed 1000 m\u00B2 ponding area." },
    { id: 16, cat: "hydrology", diff: "medium", q: "Which runoff method is NOT supported in InfoDrainage's cloud simulation?", opts: ["SCS", "Time of Concentration", "ReFH2", "Laurenson"], correct: 2, explain: "ReFH2, SWMM, and Modified Rational (Static) are not yet supported in cloud simulation." },
    { id: 17, cat: "design", diff: "medium", q: "How many pipe sizing report standards does InfoDrainage support?", opts: ["1", "2", "3", "5"], correct: 2, explain: "Three: Full (UK), HEC-22 (USA), and Methode de Caquot (France)." },
    { id: 18, cat: "civil3d", diff: "hard", q: "How are open channels represented when imported into Civil 3D?", opts: ["Pipe Network pipes", "Corridors", "Polylines", "Feature Lines"], correct: 1, explain: "Open channels (rectangular, trapezoidal, triangular) are represented as Corridors in Civil 3D." },
    { id: 19, cat: "swc", diff: "medium", q: "How are SWCs represented in Civil 3D?", opts: ["Pipe networks", "Feature Lines + mesh", "Corridors", "Not supported"], correct: 1, explain: "SWCs are represented using Feature Lines for outlines/edges and a mesh for 3D volume." },
    { id: 20, cat: "history", diff: "hard", q: "When was Machine Learning deluge flood mapping introduced?", opts: ["2023.3", "2024.2", "2024.4", "2025.0"], correct: 2, explain: "Version 2024.4 introduced ML-based deluge flood mapping -- no hydraulic simulation needed." },
    { id: 21, cat: "cv", diff: "hard", q: "What is the recommended Cv for winter conditions in the UK?", opts: ["0.60", "0.75", "0.84", "0.90"], correct: 2, explain: "Cv = 0.84 for winter (higher UCWI). Mean is 0.75, range 0.60-0.90." },
    { id: 22, cat: "engine", diff: "medium", q: "Can InfoDrainage model looped pipe networks?", opts: ["No, dendritic only", "Yes, explicitly supported", "Only with 2D", "Only in premium tier"], correct: 1, explain: "InfoDrainage explicitly supports looped networks with multiple outlets." },
    { id: 23, cat: "design", diff: "medium", q: "What was introduced in version 2024.2 for design validation?", opts: ["Audit Reports", "Clash Detection", "Flexible Reporting", "Simulation Health"], correct: 1, explain: "Version 2024.2 introduced the Clash Detection tool for identifying spatial conflicts." },
    { id: 24, cat: "hydrology", diff: "easy", q: "Which country's rainfall data does InfoDrainage retrieve from the BOM website?", opts: ["UK", "USA", "China", "Australia"], correct: 3, explain: "Australian rainfall data (ARR19) is retrieved from the Bureau of Meteorology (BOM)." },
    { id: 25, cat: "pipe_friction", diff: "hard", q: "What typical ks value does InfoDrainage suggest for storm drainage pipes (Colebrook-White)?", opts: ["0.06 mm", "0.6 mm", "6.0 mm", "60 mm"], correct: 1, explain: "Typical ks = 0.6 mm for storm drainage, 1.5 mm for sanitary sewage." },
    { id: 26, cat: "hgl", diff: "hard", q: "How is velocity calculated for the Energy Grade Line at each node?", opts: ["Maximum of all pipes", "Average of downstream pipes", "Weighted average of ALL incoming and outgoing pipes", "Minimum velocity"], correct: 2, explain: "EGL uses the weighted average velocity from all incoming and outgoing pipes at the node." },
    { id: 27, cat: "history", diff: "medium", q: "When was 1D-2D coupled analysis introduced?", opts: ["2020.2", "2021.1", "2021.6", "2023.0"], correct: 2, explain: "Version 2021.6 introduced 1D-2D coupled analysis as a premium feature." },
    { id: 28, cat: "design", diff: "medium", q: "How many culvert types does InfoDrainage support?", opts: ["12", "28", "57", "100+"], correct: 2, explain: "InfoDrainage supports 57 culvert types including circular, box, ellipse, and arch shapes." },
    { id: 29, cat: "file_formats", diff: "easy", q: "What is InfoDrainage's native file format?", opts: ["MDX", "DWG", "IDDX", "SWMM INP"], correct: 2, explain: "IDDX is InfoDrainage's native file format." },
    { id: 30, cat: "civil3d", diff: "medium", q: "What happens to unsupported InfoDrainage runoff methods when imported into Civil 3D?", opts: ["Lost permanently", "Converted to Time Area with Extended Data preserved", "Simulation fails", "User must choose replacement"], correct: 1, explain: "Unsupported methods default to Time Area, but original data is stored in Extended Properties and restored on export back." }
  ],

  sitemap: [
    {
      id: "welcome", title: "Welcome to InfoDrainage", guid: "GUID-FC6BDDC8-8AD0-4165-8DD0-02AE22974F99", loaded: true, complete: false,
      children: [{ id: "data_collection", title: "Data Collection", guid: "GUID-49F6A94A-5CF1-49A8-89D4-F255332BB9E4", loaded: true }]
    },
    {
      id: "whats_new", title: "What's New in this Version", guid: "GUID-063CBF46-2130-4D98-A9EC-72EED6ED4CB9", loaded: true, complete: true,
      children: [
        { id: "wn_2026_3", title: "What's New 2026.3", guid: "GUID-744ABF56-B422-4D74-8DA7-3D4E6DFB301D", loaded: true },
        { id: "wn_2026_2", title: "What's New 2026.2", guid: "GUID-02F3BC43-EC7A-454A-B034-35CF56145CDF", loaded: true },
        { id: "wn_2026_1", title: "What's New 2026.1", guid: "GUID-7A6202D0-C98F-47FC-B321-DFD60D1CF4AA", loaded: true },
        { id: "wn_2026_0", title: "What's New 2026.0", guid: "GUID-6F364BE9-231D-4CFC-A127-0C63114AF100", loaded: true },
        { id: "wn_2025", title: "What's New 2025 & Earlier", guid: "GUID-68569BED-A308-45BD-A7EF-E0FAA9B678AD", loaded: true },
        { id: "rn", title: "Release Notes", guid: "GUID-BB124960-BDE8-49AD-81F1-B604A9DFA9B2", loaded: true },
        { id: "known", title: "Known Limitations", guid: "GUID-AA596C22-D855-415D-B894-228AEE176860", loaded: true }
      ]
    },
    {
      id: "tutorials", title: "Getting Started Tutorials", guid: "GUID-5C6AA0FE-B6C2-4C34-9D38-02F8E364F37F", loaded: true, complete: false,
      children: [
        { id: "training", title: "On-demand Training (Metric)", guid: "GUID-3DFCDF08-423E-4B4A-B6C1-BDF21FE4402F", loaded: true },
        { id: "usa_tutorials", title: "USA Tutorials", guid: "GUID-5C2D9EC0-C063-4444-B2B1-69AD2F9500EA", loaded: true }
      ]
    },
    {
      id: "background", title: "Background (Reference/Theory)", guid: "GUID-120B1A58-7105-4CF3-9F67-DFB0A713DEC5", loaded: true, complete: true,
      children: [
        { id: "manning", title: "Manning Formula", guid: "GUID-7AF666B9-A164-4C5B-B050-039CA1DC6DA7", loaded: true },
        { id: "cw", title: "Colebrook-White Formula", guid: "GUID-3DDB69A4-B4FB-4494-B1B1-B40FBD8D6F43", loaded: true },
        { id: "rainfall_map", title: "Rainfall Map", guid: "GUID-AF878C7B-44E6-49AF-95BE-EB73D58F53A3", loaded: true },
        { id: "red", title: "RED File Format", guid: "GUID-13C59AD5-3099-4804-A364-55B315604EFC", loaded: true },
        { id: "cv", title: "Volumetric Runoff Coefficient", guid: "GUID-36688B55-70E8-423F-9955-C6B9A2CA6318", loaded: true },
        { id: "uh", title: "Unit Hydrograph", guid: "GUID-ED3E6417-75DD-4A45-8E9B-28823750308A", loaded: true },
        { id: "index_flood", title: "Index Flood", guid: "GUID-68AD1CAB-032D-44C7-A2C0-600E4129C878", loaded: true },
        { id: "runoff", title: "Runoff Generation", guid: "GUID-C26B0F26-A9CD-4E93-9593-89985136286D", loaded: true },
        { id: "mdx", title: "MicroDrainage Files", guid: "GUID-87F31FBF-BD0A-46D8-9E79-35A227B07DCE", loaded: true },
        { id: "analysis", title: "Analysis", guid: "GUID-2AF7964D-1E99-4A73-98CD-BC67C160492D", loaded: true },
        { id: "units", title: "Units Translation", guid: "GUID-F04CCE3B-3FA8-4739-B205-27CF1F821F4C", loaded: true },
        { id: "conductivity", title: "Conductivity Rates", guid: "GUID-610C0873-5C56-4EFF-A5AF-0876E932D344", loaded: true },
        { id: "hgl_egl", title: "HGL and EGL", guid: "GUID-42A05464-AF7F-4F86-8987-6E5291AD04D5", loaded: true },
        { id: "land_use", title: "Land Use/Soil Type Calcs", guid: "GUID-D981D1C0-631D-44C2-B87E-019F038561A7", loaded: true },
        { id: "compat", title: "Backwards Compatibility", guid: "GUID-906F2D48-3019-4C7E-B9DE-FC7D5826BA1B", loaded: true }
      ]
    },
    {
      id: "install", title: "Installation Guide", guid: "GUID-703B27BC-F802-432C-9327-6F39B10DF5B2", loaded: true, complete: false,
      children: [
        { id: "sys_req", title: "System Requirements", guid: "GUID-CE625717-2C71-41CD-BBA1-46D6444CCF2F", loaded: true },
        { id: "innovyze", title: "Innovyze Installation", guid: "GUID-6DCBA8EB-521A-4117-A6D8-060043292B65", loaded: true },
        { id: "autodesk", title: "Autodesk Installation", guid: "GUID-2CDC6BBC-D51D-4230-A53F-75CBAA3D8D08", loaded: true },
        { id: "tiers", title: "InfoDrainage Tiers", guid: "GUID-2176AD45-94D4-4C00-8963-587D4864F477", loaded: true },
        { id: "c3d_install", title: "Installing C3D Plugin", guid: "GUID-1685B88C-5CF6-4A01-8EFA-29794DFA39F9", loaded: true }
      ]
    },
    {
      id: "navigating", title: "Navigating the Interface", guid: "GUID-89812F1C-D9D6-4EBD-A3B1-8252B391D34E", loaded: true, complete: true,
      children: [
        { id: "ribbons_ov", title: "Ribbons Overview", guid: "GUID-C050D49B-8698-4237-94EA-73EE85972C41", loaded: true },
        { id: "bg_data", title: "Background Data", guid: "GUID-30EF9DCD-389F-471F-B4B8-E2079582B93D", loaded: true },
        { id: "bg_images", title: "Background Images", guid: "GUID-3228D49A-0C93-4CF5-A81A-50B37D403E31", loaded: true },
        { id: "world", title: "World Files", guid: "GUID-FCFBC456-1DE8-4D4D-A479-B263A88CA1DE", loaded: true },
        { id: "views", title: "Views", guid: "GUID-F7ED19EC-3210-4F8D-A404-41B71B598A4E", loaded: true },
        { id: "graphs", title: "Graph Tools", guid: "GUID-5FF46BEB-14F9-4A9D-8CF6-3B3E97ADD169", loaded: true },
        { id: "res_graphs", title: "Results Graphs", guid: "GUID-BB940A20-5589-4948-8C2A-D1EAAD9E1F16", loaded: true },
        { id: "status", title: "Status Bar", guid: "GUID-C77BA307-44EC-4A38-9C08-E971A9C9B4C8", loaded: true }
      ]
    },
    {
      id: "ribbons", title: "Ribbons in Detail", guid: "GUID-BF505C0B-3CA4-4644-9604-88589563F08D", loaded: true, complete: false,
      children: [
        { id: "file", title: "File Menu", loaded: false }, { id: "plan", title: "Plan Ribbon", loaded: false },
        { id: "import", title: "Import Ribbon", loaded: false }, { id: "rainfall", title: "Rainfall Ribbon", loaded: false },
        { id: "sizing", title: "Preliminary Sizing", loaded: false }, { id: "build", title: "Build Ribbon", loaded: false },
        { id: "analysis_r", title: "Analysis Ribbon", loaded: false }, { id: "results_r", title: "Results Ribbon", loaded: false },
        { id: "export_r", title: "Export Ribbon", loaded: false }, { id: "views_r", title: "Views Ribbon", loaded: false },
        { id: "help_r", title: "Help Ribbon", loaded: false }, { id: "context", title: "Context Sensitive", loaded: false }
      ]
    },
    {
      id: "civil3d", title: "InfoDrainage for Civil 3D", guid: "GUID-6B71C3EF-02A8-44DA-960D-D7D2FD8F218B", loaded: true, complete: true,
      children: [
        { id: "c3d_export", title: "Export To InfoDrainage", guid: "GUID-50210E8A-D052-4366-8F58-DB81D568114A", loaded: true },
        { id: "c3d_import", title: "Import From InfoDrainage", guid: "GUID-6679C2B7-DFB0-413D-A5A9-0A7713D5F8D2", loaded: true },
        { id: "parts", title: "Part Mapping Manager", guid: "GUID-8ECB4519-6E2E-4C87-9C65-C5D3F56FF435", loaded: true },
        { id: "unsupported", title: "Unsupported Data", guid: "GUID-BB5AFF7B-A06D-4AF6-875F-7EF756DB132F", loaded: true },
        { id: "catchments", title: "Catchment Support", guid: "GUID-212AC6F9-2E2F-4FC1-9C74-B3F8C5633F62", loaded: true },
        { id: "extended", title: "Extended Properties", guid: "GUID-D3B6F169-3F11-4127-B766-FF736192729B", loaded: true }
      ]
    },
    { id: "cloud", title: "Cloud Simulation", guid: "GUID-023669E2-C612-4606-8126-DDEAE775438D", loaded: true, complete: false },
    { id: "contact", title: "Contact Us", guid: "GUID-41125246-B527-42A1-B9FF-A9063313B78C", loaded: true, complete: true }
  ],

  facts: {
    engine: { name: "EPA SWMM 5.2.2 (customized)", routing: "Dynamic Wave", equations: "Full St. Venant", adopted: "2019.1" },
    manning: { equation: "V = (1/n) \u00D7 R^(2/3) \u00D7 S^(1/2)", default_n: "0.012 (concrete)" },
    colebrook_white: { equation: "V = -2\u221A(2gSD) \u00D7 log\u2081\u2080[ks/(3.7D) + \u03BD/(D\u221A(2gSD))]", ks_storm: "0.6 mm", ks_sanitary: "1.5 mm", viscosity: "1E-06 m\u00B2/s (fixed)" },
    cv: { equation: "PR = 0.829\u00D7PIMP + 25.0\u00D7SOIL + 0.078\u00D7UCWI - 20.7", default: "0.75", range: "0.60-0.90", winter: "0.84", cv_times_cr: "0.975 \u2248 1.0" },
    runoff_methods: 16,
    swc_innovation: "In-network placement with full hydraulic routing (beyond standard SWMM5 on-catchment LIDs)",
    licensing_tiers: ["Standard (no C3D, no 1D-2D)", "InfoDrainage (full features)"],
    file_format: "IDDX",
    c3d_min_version: "2022 (catchment runoff: 2026.2)",
    conductivity: [
      { material: "Clay", porosity: "40-55%", k: "< 0.1 m/hr" },
      { material: "Sand", porosity: "35-50%", k: "5-50 m/hr" },
      { material: "Gravel", porosity: "10-30%", k: "50-500 m/hr" },
      { material: "Porous Concrete", porosity: "10-50%", k: "50-500 m/hr" },
      { material: "Crates/Tank", porosity: "90-100%", k: "> 500 m/hr" }
    ]
  }
};
