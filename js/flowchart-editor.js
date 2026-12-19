/* ==========================================================================
   Live Flow Chart Editor (Pure SVG + Export PDF via jsPDF)
   ========================================================================== */

const SVG_NS = "http://www.w3.org/2000/svg";
const CANVAS_W = 1400;
const CANVAS_H = 1000;
const GRID_SIZE = 10;
const STORAGE_KEY_DRAFT = "apg_edu_flowchart_draft_v1";
const STORAGE_KEY_STUDENT = "apg_edu_flowchart_student_v1";

const SHAPE_DEFAULTS = {
  terminator: { w: 160, h: 58, text: "Mulai", fill: "#ccfbf1", stroke: "#0d9488" },
  process:    { w: 180, h: 64, text: "Proses", fill: "#dbeafe", stroke: "#2563eb" },
  io:         { w: 190, h: 64, text: "Input / Output", fill: "#fef3c7", stroke: "#d97706" },
  decision:   { w: 180, h: 100, text: "Kondisi?", fill: "#fce7f3", stroke: "#db2777" },
  subroutine: { w: 180, h: 64, text: "Subproses", fill: "#e0e7ff", stroke: "#4f46e5" },
  connector:  { w: 56, h: 56, text: "A", fill: "#f1f5f9", stroke: "#475569" }
};

const COLOR_PRESETS = [
  { name: "Tosca",  fill: "#ccfbf1", stroke: "#0d9488" },
  { name: "Biru",   fill: "#dbeafe", stroke: "#2563eb" },
  { name: "Kuning", fill: "#fef3c7", stroke: "#d97706" },
  { name: "Merah Muda", fill: "#fce7f3", stroke: "#db2777" },
  { name: "Ungu",   fill: "#e0e7ff", stroke: "#4f46e5" },
  { name: "Hijau",  fill: "#dcfce7", stroke: "#16a34a" },
  { name: "Abu",    fill: "#f1f5f9", stroke: "#475569" },
  { name: "Putih",  fill: "#ffffff", stroke: "#334155" }
];

const TEMPLATES = {
  tukar_gelas: {
    nodes: [
      { id: "n1", type: "terminator", x: 520, y: 50,  w: 160, h: 56, text: "Mulai", fill: "#ccfbf1", stroke: "#0d9488" },
      { id: "n2", type: "io",         x: 500, y: 150, w: 200, h: 64, text: "Input A, B", fill: "#fef3c7", stroke: "#d97706" },
      { id: "n3", type: "process",    x: 500, y: 260, w: 200, h: 64, text: "C = A\n(A ke penampung)", fill: "#dbeafe", stroke: "#2563eb" },
      { id: "n4", type: "process",    x: 500, y: 370, w: 200, h: 64, text: "A = B\n(B ke A)", fill: "#dbeafe", stroke: "#2563eb" },
      { id: "n5", type: "process",    x: 500, y: 480, w: 200, h: 64, text: "B = C\n(C ke B)", fill: "#dbeafe", stroke: "#2563eb" },
      { id: "n6", type: "io",         x: 500, y: 590, w: 200, h: 64, text: "Tampilkan A, B", fill: "#fef3c7", stroke: "#d97706" },
      { id: "n7", type: "terminator", x: 520, y: 700, w: 160, h: 56, text: "Selesai", fill: "#ccfbf1", stroke: "#0d9488" }
    ],
    edges: [
      { id: "e1", from: "n1", fromPort: "bottom", to: "n2", toPort: "top", label: "", style: "elbow" },
      { id: "e2", from: "n2", fromPort: "bottom", to: "n3", toPort: "top", label: "", style: "elbow" },
      { id: "e3", from: "n3", fromPort: "bottom", to: "n4", toPort: "top", label: "", style: "elbow" },
      { id: "e4", from: "n4", fromPort: "bottom", to: "n5", toPort: "top", label: "", style: "elbow" },
      { id: "e5", from: "n5", fromPort: "bottom", to: "n6", toPort: "top", label: "", style: "elbow" },
      { id: "e6", from: "n6", fromPort: "bottom", to: "n7", toPort: "top", label: "", style: "elbow" }
    ]
  },
  ganjil_genap: {
    nodes: [
      { id: "n1", type: "terminator", x: 520, y: 50,  w: 160, h: 56, text: "Mulai", fill: "#ccfbf1", stroke: "#0d9488" },
      { id: "n2", type: "io",         x: 500, y: 150, w: 200, h: 64, text: "Input bilangan n", fill: "#fef3c7", stroke: "#d97706" },
      { id: "n3", type: "decision",   x: 500, y: 260, w: 200, h: 110, text: "n % 2 == 0 ?", fill: "#fce7f3", stroke: "#db2777" },
      { id: "n4", type: "io",         x: 260, y: 420, w: 190, h: 64, text: "Tampilkan \"Genap\"", fill: "#dcfce7", stroke: "#16a34a" },
      { id: "n5", type: "io",         x: 750, y: 420, w: 190, h: 64, text: "Tampilkan \"Ganjil\"", fill: "#fef3c7", stroke: "#d97706" },
      { id: "n6", type: "terminator", x: 520, y: 560, w: 160, h: 56, text: "Selesai", fill: "#ccfbf1", stroke: "#0d9488" }
    ],
    edges: [
      { id: "e1", from: "n1", fromPort: "bottom", to: "n2", toPort: "top", label: "", style: "elbow" },
      { id: "e2", from: "n2", fromPort: "bottom", to: "n3", toPort: "top", label: "", style: "elbow" },
      { id: "e3", from: "n3", fromPort: "left",   to: "n4", toPort: "top", label: "Ya", style: "elbow" },
      { id: "e4", from: "n3", fromPort: "right",  to: "n5", toPort: "top", label: "Tidak", style: "elbow" },
      { id: "e5", from: "n4", fromPort: "bottom", to: "n6", toPort: "left", label: "", style: "elbow" },
      { id: "e6", from: "n5", fromPort: "bottom", to: "n6", toPort: "right", label: "", style: "elbow" }
    ]
  },
  perulangan: {
    nodes: [
      { id: "n1", type: "terminator", x: 520, y: 50,  w: 160, h: 56, text: "Mulai", fill: "#ccfbf1", stroke: "#0d9488" },
      { id: "n2", type: "process",    x: 510, y: 150, w: 180, h: 60, text: "i = 1", fill: "#dbeafe", stroke: "#2563eb" },
      { id: "n3", type: "decision",   x: 510, y: 260, w: 180, h: 100, text: "i <= 5 ?", fill: "#fce7f3", stroke: "#db2777" },
      { id: "n4", type: "io",         x: 510, y: 420, w: 180, h: 60, text: "Cetak i", fill: "#fef3c7", stroke: "#d97706" },
      { id: "n5", type: "process",    x: 510, y: 530, w: 180, h: 60, text: "i = i + 1", fill: "#dbeafe", stroke: "#2563eb" },
      { id: "n6", type: "terminator", x: 800, y: 282, w: 160, h: 56, text: "Selesai", fill: "#ccfbf1", stroke: "#0d9488" }
    ],
    edges: [
      { id: "e1", from: "n1", fromPort: "bottom", to: "n2", toPort: "top", label: "", style: "elbow" },
      { id: "e2", from: "n2", fromPort: "bottom", to: "n3", toPort: "top", label: "", style: "elbow" },
      { id: "e3", from: "n3", fromPort: "bottom", to: "n4", toPort: "top", label: "Ya", style: "elbow" },
      { id: "e4", from: "n4", fromPort: "bottom", to: "n5", toPort: "top", label: "", style: "elbow" },
      { id: "e5", from: "n5", fromPort: "left",   to: "n3", toPort: "left", label: "", style: "elbow" },
      { id: "e6", from: "n3", fromPort: "right",  to: "n6", toPort: "left", label: "Tidak", style: "elbow" }
    ]
  }
};

let state = {
  nodes: [],
  edges: [],
  selected: null, // { type: "node" | "edge", id: string }
  zoom: 1,
  showGrid: true,
  connectMode: false,
  connectSource: null // { nodeId, port }
};

let historyPast = [];
let historyFuture = [];
let idCounter = 100;
let interaction = null; // dragging node / resizing / dragging new edge
let pdfModalInstance = null;

function uid(prefix) {
  idCounter += 1;
  return `${prefix}_${Date.now().toString(36)}_${idCounter}`;
}

function snap(val) {
  return state.showGrid ? Math.round(val / GRID_SIZE) * GRID_SIZE : Math.round(val);
}

function cloneData() {
  return {
    nodes: JSON.parse(JSON.stringify(state.nodes)),
    edges: JSON.parse(JSON.stringify(state.edges))
  };
}

function pushHistory() {
  historyPast.push(cloneData());
  if (historyPast.length > 40) historyPast.shift();
  historyFuture = [];
  updateUndoRedoButtons();
}

function saveDraftLocal() {
  try {
    localStorage.setItem(STORAGE_KEY_DRAFT, JSON.stringify(cloneData()));
    updateStatusBar();
  } catch (_) {}
}

function loadDraftLocal() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_DRAFT);
    if (!raw) return false;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed.nodes) && Array.isArray(parsed.edges)) {
      state.nodes = parsed.nodes;
      state.edges = parsed.edges;
      return true;
    }
  } catch (_) {}
  return false;
}

function updateUndoRedoButtons() {
  const btnUndo = document.getElementById("btnUndo");
  const btnRedo = document.getElementById("btnRedo");
  if (btnUndo) btnUndo.disabled = historyPast.length === 0;
  if (btnRedo) btnRedo.disabled = historyFuture.length === 0;
}

function updateStatusBar() {
  const el = document.getElementById("fcStatusBar");
  if (!el) return;
  el.innerHTML = `<i class="bi bi-check2-circle text-success me-1"></i>${state.nodes.length} simbol • ${state.edges.length} panah`;
}

function createSvgEl(tag, attrs = {}) {
  const el = document.createElementNS(SVG_NS, tag);
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
  return el;
}

function getNodeById(id) {
  return state.nodes.find(n => n.id === id) || null;
}

function getEdgeById(id) {
  return state.edges.find(e => e.id === id) || null;
}

function getPortPosition(node, port) {
  const cx = node.x + node.w / 2;
  const cy = node.y + node.h / 2;
  if (port === "top") return { x: cx, y: node.y };
  if (port === "right") return { x: node.x + node.w, y: cy };
  if (port === "bottom") return { x: cx, y: node.y + node.h };
  if (port === "left") return { x: node.x, y: cy };
  return { x: cx, y: cy };
}

function chooseBestPorts(src, dst) {
  const scx = src.x + src.w / 2;
  const scy = src.y + src.h / 2;
  const dcx = dst.x + dst.w / 2;
  const dcy = dst.y + dst.h / 2;
  const dx = dcx - scx;
  const dy = dcy - scy;

  if (Math.abs(dy) >= Math.abs(dx)) {
    return dy >= 0
      ? { fromPort: "bottom", toPort: "top" }
      : { fromPort: "top", toPort: "bottom" };
  }
  return dx >= 0
    ? { fromPort: "right", toPort: "left" }
    : { fromPort: "left", toPort: "right" };
}

function buildEdgeGeometry(edge) {
  const src = getNodeById(edge.from);
  const dst = getNodeById(edge.to);
  if (!src || !dst) return null;

  const p1 = getPortPosition(src, edge.fromPort || "bottom");
  const p2 = getPortPosition(dst, edge.toPort || "top");

  if (edge.style === "straight") {
    return {
      d: `M ${p1.x} ${p1.y} L ${p2.x} ${p2.y}`,
      labelX: (p1.x + p2.x) / 2,
      labelY: (p1.y + p2.y) / 2,
      points: [p1, p2]
    };
  }

  // Jalur siku (orthogonal) yang rapi
  const fp = edge.fromPort || "bottom";
  const tp = edge.toPort || "top";
  let pts = [p1];

  if (fp === "left" && tp === "left") {
    const outX = Math.min(p1.x, p2.x) - 55;
    pts.push({ x: outX, y: p1.y }, { x: outX, y: p2.y }, p2);
  } else if (fp === "right" && tp === "right") {
    const outX = Math.max(p1.x, p2.x) + 55;
    pts.push({ x: outX, y: p1.y }, { x: outX, y: p2.y }, p2);
  } else if ((fp === "bottom" || fp === "top") && (tp === "bottom" || tp === "top")) {
    const midY = (p1.y + p2.y) / 2;
    pts.push({ x: p1.x, y: midY }, { x: p2.x, y: midY }, p2);
  } else if ((fp === "left" || fp === "right") && (tp === "left" || tp === "right")) {
    const midX = (p1.x + p2.x) / 2;
    pts.push({ x: midX, y: p1.y }, { x: midX, y: p2.y }, p2);
  } else if (fp === "left" || fp === "right") {
    pts.push({ x: p2.x, y: p1.y }, p2);
  } else {
    pts.push({ x: p1.x, y: p2.y }, p2);
  }

  const d = pts.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");

  // Posisi label di tengah segmen terpanjang (atau dekat sudut awal)
  let bestSeg = [pts[0], pts[1]];
  let maxLen = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const len = Math.hypot(pts[i + 1].x - pts[i].x, pts[i + 1].y - pts[i].y);
    if (len > maxLen) {
      maxLen = len;
      bestSeg = [pts[i], pts[i + 1]];
    }
  }

  return {
    d,
    labelX: (bestSeg[0].x + bestSeg[1].x) / 2,
    labelY: (bestSeg[0].y + bestSeg[1].y) / 2,
    points: pts
  };
}

function wrapTextLines(text, maxWidth, fontSize) {
  const avgCharW = fontSize * 0.56;
  const maxChars = Math.max(4, Math.floor((maxWidth - 20) / avgCharW));
  const paragraphs = String(text || "").split("\n");
  const lines = [];

  paragraphs.forEach(para => {
    const words = para.split(/\s+/).filter(Boolean);
    if (words.length === 0) {
      lines.push("");
      return;
    }
    let current = words[0];
    for (let i = 1; i < words.length; i++) {
      if ((current + " " + words[i]).length <= maxChars) {
        current += " " + words[i];
      } else {
        lines.push(current);
        current = words[i];
      }
    }
    lines.push(current);
  });

  return lines;
}

function createShapeSvgElement(node, isExport = false) {
  const group = createSvgEl("g");
  const fill = node.fill || "#ffffff";
  const stroke = node.stroke || "#0f172a";
  const strokeWidth = 2;
  const cls = isExport ? "" : "fc-shape-outline";

  if (node.type === "terminator") {
    group.appendChild(createSvgEl("rect", {
      x: node.x, y: node.y, width: node.w, height: node.h,
      rx: Math.min(node.h / 2, 32), ry: Math.min(node.h / 2, 32),
      fill, stroke, "stroke-width": strokeWidth, class: cls
    }));
  } else if (node.type === "process") {
    group.appendChild(createSvgEl("rect", {
      x: node.x, y: node.y, width: node.w, height: node.h,
      rx: 6, ry: 6,
      fill, stroke, "stroke-width": strokeWidth, class: cls
    }));
  } else if (node.type === "io") {
    const skew = Math.min(24, node.w * 0.14);
    const pts = `${node.x + skew},${node.y} ${node.x + node.w},${node.y} ${node.x + node.w - skew},${node.y + node.h} ${node.x},${node.y + node.h}`;
    group.appendChild(createSvgEl("polygon", {
      points: pts, fill, stroke, "stroke-width": strokeWidth, class: cls
    }));
  } else if (node.type === "decision") {
    const cx = node.x + node.w / 2;
    const cy = node.y + node.h / 2;
    const pts = `${cx},${node.y} ${node.x + node.w},${cy} ${cx},${node.y + node.h} ${node.x},${cy}`;
    group.appendChild(createSvgEl("polygon", {
      points: pts, fill, stroke, "stroke-width": strokeWidth, class: cls
    }));
  } else if (node.type === "subroutine") {
    const inset = 12;
    group.appendChild(createSvgEl("rect", {
      x: node.x, y: node.y, width: node.w, height: node.h,
      rx: 4, ry: 4,
      fill, stroke, "stroke-width": strokeWidth, class: cls
    }));
    group.appendChild(createSvgEl("line", {
      x1: node.x + inset, y1: node.y, x2: node.x + inset, y2: node.y + node.h,
      stroke, "stroke-width": 1.8
    }));
    group.appendChild(createSvgEl("line", {
      x1: node.x + node.w - inset, y1: node.y, x2: node.x + node.w - inset, y2: node.y + node.h,
      stroke, "stroke-width": 1.8
    }));
  } else if (node.type === "connector") {
    const r = Math.min(node.w, node.h) / 2;
    group.appendChild(createSvgEl("circle", {
      cx: node.x + node.w / 2, cy: node.y + node.h / 2, r,
      fill, stroke, "stroke-width": strokeWidth, class: cls
    }));
  }

  // Teks SVG murni (tanpa foreignObject supaya export PDF selalu tajam & bebas CORS)
  const fontSize = node.type === "connector" ? 15 : 13;
  const maxTextW = node.type === "decision" ? node.w * 0.66
    : (node.type === "io" ? node.w * 0.78 : node.w);
  const lines = wrapTextLines(node.text, maxTextW, fontSize);
  const lineH = fontSize * 1.3;
  const startY = node.y + node.h / 2 - ((lines.length - 1) * lineH) / 2;

  const textEl = createSvgEl("text", {
    x: node.x + node.w / 2,
    y: startY,
    "text-anchor": "middle",
    "dominant-baseline": "central",
    "font-family": "Segoe UI, Arial, sans-serif",
    "font-size": fontSize,
    "font-weight": "600",
    fill: "#0f172a",
    "pointer-events": "none"
  });

  lines.forEach((line, idx) => {
    const tspan = createSvgEl("tspan", {
      x: node.x + node.w / 2,
      dy: idx === 0 ? 0 : lineH
    });
    tspan.textContent = line;
    textEl.appendChild(tspan);
  });

  group.appendChild(textEl);
  return group;
}

function render() {
  const edgesLayer = document.getElementById("fcEdgesLayer");
  const nodesLayer = document.getElementById("fcNodesLayer");
  const svg = document.getElementById("fcSvg");
  if (!edgesLayer || !nodesLayer || !svg) return;

  svg.classList.toggle("fc-no-grid", !state.showGrid);
  svg.classList.toggle("fc-connect-mode", state.connectMode);

  // Render Panah
  edgesLayer.innerHTML = "";
  state.edges.forEach(edge => {
    const geom = buildEdgeGeometry(edge);
    if (!geom) return;

    const isSel = state.selected?.type === "edge" && state.selected.id === edge.id;
    const g = createSvgEl("g", {
      class: `fc-edge-group ${isSel ? "fc-selected" : ""}`,
      "data-edge-id": edge.id
    });

    const hit = createSvgEl("path", { d: geom.d, class: "fc-edge-hit" });
    hit.addEventListener("pointerdown", e => {
      e.stopPropagation();
      pilihElemen("edge", edge.id);
    });
    hit.addEventListener("dblclick", e => {
      e.stopPropagation();
      pilihElemen("edge", edge.id);
      const baru = prompt("Label panah (contoh: Ya / Tidak):", edge.label || "");
      if (baru !== null) {
        pushHistory();
        edge.label = baru.trim();
        render();
        saveDraftLocal();
      }
    });

    const line = createSvgEl("path", {
      d: geom.d,
      class: "fc-edge-line",
      "marker-end": isSel ? "url(#fcArrowSelected)" : "url(#fcArrow)"
    });

    g.appendChild(hit);
    g.appendChild(line);

    if (edge.label) {
      const labelW = Math.max(30, edge.label.length * 7.5 + 14);
      const labelH = 22;
      const bg = createSvgEl("rect", {
        x: geom.labelX - labelW / 2,
        y: geom.labelY - labelH / 2,
        width: labelW,
        height: labelH,
        rx: 6,
        class: "fc-edge-label-bg"
      });
      bg.addEventListener("pointerdown", e => {
        e.stopPropagation();
        pilihElemen("edge", edge.id);
      });
      const txt = createSvgEl("text", {
        x: geom.labelX,
        y: geom.labelY,
        "text-anchor": "middle",
        "dominant-baseline": "central",
        "font-family": "Segoe UI, Arial, sans-serif",
        "font-size": 12,
        "font-weight": "700",
        fill: "#0f172a",
        "pointer-events": "none"
      });
      txt.textContent = edge.label;
      g.appendChild(bg);
      g.appendChild(txt);
    }

    edgesLayer.appendChild(g);
  });

  // Render Simbol / Node
  nodesLayer.innerHTML = "";
  state.nodes.forEach(node => {
    const isSel = state.selected?.type === "node" && state.selected.id === node.id;
    const g = createSvgEl("g", {
      class: `fc-node-group ${isSel ? "fc-selected" : ""}`,
      "data-node-id": node.id
    });

    const shapeEl = createShapeSvgElement(node, false);
    g.appendChild(shapeEl);

    g.addEventListener("pointerdown", e => onNodePointerDown(e, node));
    g.addEventListener("dblclick", e => {
      e.stopPropagation();
      bukaInlineEditor(node);
    });

    // 4 Titik Port Koneksi
    ["top", "right", "bottom", "left"].forEach(port => {
      const p = getPortPosition(node, port);
      const dot = createSvgEl("circle", {
        cx: p.x, cy: p.y, r: 5.5,
        class: "fc-port",
        "data-node-id": node.id,
        "data-port": port
      });
      dot.addEventListener("pointerdown", e => onPortPointerDown(e, node, port));
      g.appendChild(dot);
    });

    // Handle Resize (pojok kanan bawah saat terpilih)
    if (isSel) {
      const rh = createSvgEl("rect", {
        x: node.x + node.w - 6,
        y: node.y + node.h - 6,
        width: 12,
        height: 12,
        rx: 2,
        class: "fc-resize-handle"
      });
      rh.addEventListener("pointerdown", e => onResizePointerDown(e, node));
      g.appendChild(rh);
    }

    nodesLayer.appendChild(g);
  });

  syncPropertiesPanel();
  updateStatusBar();
}

function getSvgPoint(clientX, clientY) {
  const svg = document.getElementById("fcSvg");
  const rect = svg.getBoundingClientRect();
  return {
    x: (clientX - rect.left) / state.zoom,
    y: (clientY - rect.top) / state.zoom
  };
}

function onNodePointerDown(e, node) {
  if (e.target.classList.contains("fc-port") || e.target.classList.contains("fc-resize-handle")) return;
  e.stopPropagation();

  if (state.connectMode) {
    handleConnectClick(node, null);
    return;
  }

  pilihElemen("node", node.id);
  const pt = getSvgPoint(e.clientX, e.clientY);
  interaction = {
    mode: "drag-node",
    nodeId: node.id,
    offsetX: pt.x - node.x,
    offsetY: pt.y - node.y,
    startSnapshot: cloneData(),
    moved: false
  };
}

function onPortPointerDown(e, node, port) {
  e.stopPropagation();
  if (state.connectMode) {
    handleConnectClick(node, port);
    return;
  }
  const p = getPortPosition(node, port);
  interaction = {
    mode: "drag-edge",
    fromNodeId: node.id,
    fromPort: port,
    startX: p.x,
    startY: p.y
  };
  drawTempEdge(p.x, p.y, p.x, p.y);
}

function onResizePointerDown(e, node) {
  e.stopPropagation();
  const pt = getSvgPoint(e.clientX, e.clientY);
  interaction = {
    mode: "resize-node",
    nodeId: node.id,
    startX: pt.x,
    startY: pt.y,
    origW: node.w,
    origH: node.h,
    startSnapshot: cloneData(),
    moved: false
  };
}

function drawTempEdge(x1, y1, x2, y2) {
  const layer = document.getElementById("fcTempEdgeLayer");
  if (!layer) return;
  layer.innerHTML = "";
  layer.appendChild(createSvgEl("line", {
    x1, y1, x2, y2,
    stroke: "#0d9488",
    "stroke-width": 2.5,
    "stroke-dasharray": "6,4",
    "marker-end": "url(#fcArrowSelected)",
    "pointer-events": "none"
  }));
}

function clearTempEdge() {
  const layer = document.getElementById("fcTempEdgeLayer");
  if (layer) layer.innerHTML = "";
}

function handleCanvasPointerMove(e) {
  if (!interaction) return;
  const pt = getSvgPoint(e.clientX, e.clientY);

  if (interaction.mode === "drag-node") {
    const node = getNodeById(interaction.nodeId);
    if (!node) return;
    const nx = snap(Math.max(10, Math.min(CANVAS_W - node.w - 10, pt.x - interaction.offsetX)));
    const ny = snap(Math.max(10, Math.min(CANVAS_H - node.h - 10, pt.y - interaction.offsetY)));
    if (nx !== node.x || ny !== node.y) {
      node.x = nx;
      node.y = ny;
      interaction.moved = true;
      render();
    }
  } else if (interaction.mode === "resize-node") {
    const node = getNodeById(interaction.nodeId);
    if (!node) return;
    const nw = snap(Math.max(48, Math.min(420, interaction.origW + (pt.x - interaction.startX))));
    const nh = snap(Math.max(40, Math.min(260, interaction.origH + (pt.y - interaction.startY))));
    if (nw !== node.w || nh !== node.h) {
      node.w = nw;
      node.h = nh;
      interaction.moved = true;
      render();
    }
  } else if (interaction.mode === "drag-edge") {
    drawTempEdge(interaction.startX, interaction.startY, pt.x, pt.y);
  }
}

function handleCanvasPointerUp(e) {
  if (!interaction) return;

  if (interaction.mode === "drag-node" || interaction.mode === "resize-node") {
    if (interaction.moved) {
      historyPast.push(interaction.startSnapshot);
      if (historyPast.length > 40) historyPast.shift();
      historyFuture = [];
      updateUndoRedoButtons();
      saveDraftLocal();
    }
  } else if (interaction.mode === "drag-edge") {
    clearTempEdge();
    const targetEl = document.elementFromPoint(e.clientX, e.clientY);
    const portEl = targetEl?.closest?.(".fc-port");
    const nodeEl = targetEl?.closest?.(".fc-node-group");

    if (portEl) {
      const toNodeId = portEl.getAttribute("data-node-id");
      const toPort = portEl.getAttribute("data-port");
      tambahEdge(interaction.fromNodeId, interaction.fromPort, toNodeId, toPort);
    } else if (nodeEl) {
      const toNodeId = nodeEl.getAttribute("data-node-id");
      const src = getNodeById(interaction.fromNodeId);
      const dst = getNodeById(toNodeId);
      if (src && dst) {
        const auto = chooseBestPorts(src, dst);
        tambahEdge(interaction.fromNodeId, interaction.fromPort, toNodeId, auto.toPort);
      }
    }
  }

  interaction = null;
}

function handleConnectClick(node, explicitPort) {
  if (!state.connectSource) {
    state.connectSource = { nodeId: node.id, port: explicitPort };
    state.selected = { type: "node", id: node.id };
    render();
    return;
  }

  if (state.connectSource.nodeId === node.id) {
    state.connectSource = null;
    return;
  }

  const src = getNodeById(state.connectSource.nodeId);
  if (src) {
    const auto = chooseBestPorts(src, node);
    tambahEdge(
      src.id,
      state.connectSource.port || auto.fromPort,
      node.id,
      explicitPort || auto.toPort
    );
  }
  state.connectSource = null;
  toggleConnectMode(false);
}

function toggleConnectMode(forceState) {
  state.connectMode = typeof forceState === "boolean" ? forceState : !state.connectMode;
  state.connectSource = null;
  const btn = document.getElementById("btnConnectMode");
  if (btn) {
    btn.className = state.connectMode ? "btn btn-primary btn-sm" : "btn btn-outline-primary btn-sm";
    btn.innerHTML = state.connectMode
      ? `<i class="bi bi-x-circle me-1"></i>Batal Hubungkan`
      : `<i class="bi bi-arrow-right-circle me-1"></i>Hubungkan Panah`;
  }
  render();
}

function mulaiSambungDariTerpilih() {
  if (state.selected?.type !== "node") return;
  const node = getNodeById(state.selected.id);
  if (!node) return;
  toggleConnectMode(true);
  state.connectSource = { nodeId: node.id, port: null };
}

function tambahNode(type, customX, customY) {
  const tpl = SHAPE_DEFAULTS[type] || SHAPE_DEFAULTS.process;
  const wrap = document.getElementById("fcCanvasWrap");

  let x = customX;
  let y = customY;
  if (typeof x !== "number" || typeof y !== "number") {
    const viewCenterX = wrap ? (wrap.scrollLeft + wrap.clientWidth / 2) / state.zoom : 400;
    const viewCenterY = wrap ? (wrap.scrollTop + wrap.clientHeight / 2) / state.zoom : 250;
    const offset = (state.nodes.length % 6) * 20;
    x = snap(Math.max(20, Math.min(CANVAS_W - tpl.w - 20, viewCenterX - tpl.w / 2 + offset)));
    y = snap(Math.max(20, Math.min(CANVAS_H - tpl.h - 20, viewCenterY - tpl.h / 2 + offset)));
  } else {
    x = snap(Math.max(10, Math.min(CANVAS_W - tpl.w - 10, x - tpl.w / 2)));
    y = snap(Math.max(10, Math.min(CANVAS_H - tpl.h - 10, y - tpl.h / 2)));
  }

  pushHistory();
  const node = {
    id: uid("n"),
    type,
    x, y,
    w: tpl.w,
    h: tpl.h,
    text: tpl.text,
    fill: tpl.fill,
    stroke: tpl.stroke
  };
  state.nodes.push(node);
  state.selected = { type: "node", id: node.id };
  render();
  saveDraftLocal();
}

function tambahEdge(fromId, fromPort, toId, toPort) {
  if (!fromId || !toId || fromId === toId) return;
  const duplikat = state.edges.some(e => e.from === fromId && e.to === toId && e.fromPort === fromPort && e.toPort === toPort);
  if (duplikat) return;

  pushHistory();
  const edge = {
    id: uid("e"),
    from: fromId,
    fromPort: fromPort || "bottom",
    to: toId,
    toPort: toPort || "top",
    label: "",
    style: "elbow"
  };
  state.edges.push(edge);
  state.selected = { type: "edge", id: edge.id };
  render();
  saveDraftLocal();
}

function pilihElemen(type, id) {
  const sama = state.selected && state.selected.type === type && state.selected.id === id;
  if (!type && !id && !state.selected) return;
  if (sama) return;
  state.selected = type && id ? { type, id } : null;
  render();
}

function deleteSelected() {
  if (!state.selected) return;
  pushHistory();

  if (state.selected.type === "node") {
    const id = state.selected.id;
    state.nodes = state.nodes.filter(n => n.id !== id);
    state.edges = state.edges.filter(e => e.from !== id && e.to !== id);
  } else if (state.selected.type === "edge") {
    const id = state.selected.id;
    state.edges = state.edges.filter(e => e.id !== id);
  }
  state.selected = null;
  render();
  saveDraftLocal();
}

function duplicateSelected() {
  if (state.selected?.type !== "node") return;
  const src = getNodeById(state.selected.id);
  if (!src) return;

  pushHistory();
  const copy = {
    ...src,
    id: uid("n"),
    x: snap(Math.min(CANVAS_W - src.w - 10, src.x + 30)),
    y: snap(Math.min(CANVAS_H - src.h - 10, src.y + 30))
  };
  state.nodes.push(copy);
  state.selected = { type: "node", id: copy.id };
  render();
  saveDraftLocal();
}

function undoFlowchart() {
  if (!historyPast.length) return;
  historyFuture.push(cloneData());
  const prev = historyPast.pop();
  state.nodes = prev.nodes;
  state.edges = prev.edges;
  state.selected = null;
  updateUndoRedoButtons();
  render();
  saveDraftLocal();
}

function redoFlowchart() {
  if (!historyFuture.length) return;
  historyPast.push(cloneData());
  const next = historyFuture.pop();
  state.nodes = next.nodes;
  state.edges = next.edges;
  state.selected = null;
  updateUndoRedoButtons();
  render();
  saveDraftLocal();
}

function bukaInlineEditor(node) {
  const editor = document.getElementById("fcInlineEditor");
  if (!editor) return;

  editor.value = node.text || "";
  editor.style.left = `${node.x + 6}px`;
  editor.style.top = `${node.y + node.h / 2 - 22}px`;
  editor.style.width = `${Math.max(100, node.w - 12)}px`;
  editor.style.height = `${Math.max(44, Math.min(90, node.h - 8))}px`;
  editor.classList.remove("d-none");
  editor.focus();
  editor.select();

  const finish = (save) => {
    editor.classList.add("d-none");
    editor.onblur = null;
    editor.onkeydown = null;
    if (save && editor.value !== node.text) {
      pushHistory();
      node.text = editor.value;
      render();
      saveDraftLocal();
    }
  };

  editor.onblur = () => finish(true);
  editor.onkeydown = (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      finish(false);
    } else if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      finish(true);
    }
  };
}

function renderColorPalette() {
  const paletteEl = document.getElementById("propColorPalette");
  if (!paletteEl) return;
  paletteEl.innerHTML = COLOR_PRESETS.map((c, idx) => `
    <button type="button" class="fc-color-swatch" data-color-idx="${idx}" title="${c.name}"
      style="background-color: ${c.fill}; border-color: ${c.stroke};"
      onclick="pilihWarnaNode(${idx})"></button>
  `).join("");
}

function syncPropertiesPanel() {
  const emptyEl = document.getElementById("fcPropEmpty");
  const nodeEl = document.getElementById("fcPropNode");
  const edgeEl = document.getElementById("fcPropEdge");
  if (!emptyEl || !nodeEl || !edgeEl) return;

  if (!state.selected) {
    emptyEl.classList.remove("d-none");
    nodeEl.classList.add("d-none");
    edgeEl.classList.add("d-none");
    return;
  }

  if (state.selected.type === "node") {
    const node = getNodeById(state.selected.id);
    if (!node) return;
    emptyEl.classList.add("d-none");
    edgeEl.classList.add("d-none");
    nodeEl.classList.remove("d-none");

    const textInput = document.getElementById("propNodeText");
    const wInput = document.getElementById("propNodeW");
    const hInput = document.getElementById("propNodeH");
    if (textInput && document.activeElement !== textInput) textInput.value = node.text || "";
    if (wInput && document.activeElement !== wInput) wInput.value = node.w;
    if (hInput && document.activeElement !== hInput) hInput.value = node.h;

    document.querySelectorAll(".fc-color-swatch").forEach(btn => {
      const idx = Number(btn.getAttribute("data-color-idx"));
      const preset = COLOR_PRESETS[idx];
      btn.classList.toggle("active", preset && preset.fill === node.fill);
    });
  } else if (state.selected.type === "edge") {
    const edge = getEdgeById(state.selected.id);
    if (!edge) return;
    emptyEl.classList.add("d-none");
    nodeEl.classList.add("d-none");
    edgeEl.classList.remove("d-none");

    const labelInput = document.getElementById("propEdgeLabel");
    const styleSelect = document.getElementById("propEdgeStyle");
    if (labelInput && document.activeElement !== labelInput) labelInput.value = edge.label || "";
    if (styleSelect) styleSelect.value = edge.style || "elbow";
  }
}

function updateSelectedNodeText(val) {
  if (state.selected?.type !== "node") return;
  const node = getNodeById(state.selected.id);
  if (!node) return;
  node.text = val;
  render();
  saveDraftLocal();
}

function pilihWarnaNode(idx) {
  if (state.selected?.type !== "node") return;
  const node = getNodeById(state.selected.id);
  const preset = COLOR_PRESETS[idx];
  if (!node || !preset) return;
  pushHistory();
  node.fill = preset.fill;
  node.stroke = preset.stroke;
  render();
  saveDraftLocal();
}

function updateSelectedNodeSize() {
  if (state.selected?.type !== "node") return;
  const node = getNodeById(state.selected.id);
  if (!node) return;
  const w = Math.max(48, Math.min(420, Number(document.getElementById("propNodeW")?.value) || node.w));
  const h = Math.max(40, Math.min(260, Number(document.getElementById("propNodeH")?.value) || node.h));
  pushHistory();
  node.w = w;
  node.h = h;
  render();
  saveDraftLocal();
}

function updateSelectedEdgeLabel(val) {
  if (state.selected?.type !== "edge") return;
  const edge = getEdgeById(state.selected.id);
  if (!edge) return;
  edge.label = val;
  render();
  saveDraftLocal();
}

function setEdgeQuickLabel(val) {
  if (state.selected?.type !== "edge") return;
  const edge = getEdgeById(state.selected.id);
  if (!edge) return;
  pushHistory();
  edge.label = val;
  const labelInput = document.getElementById("propEdgeLabel");
  if (labelInput) labelInput.value = val;
  render();
  saveDraftLocal();
}

function updateSelectedEdgeStyle(val) {
  if (state.selected?.type !== "edge") return;
  const edge = getEdgeById(state.selected.id);
  if (!edge) return;
  pushHistory();
  edge.style = val;
  render();
  saveDraftLocal();
}

function ubahZoom(delta) {
  state.zoom = Math.max(0.5, Math.min(1.5, Math.round((state.zoom + delta) * 10) / 10));
  terapkanZoom();
}

function resetZoom() {
  state.zoom = 1;
  terapkanZoom();
}

function terapkanZoom() {
  const stage = document.getElementById("fcStage");
  const label = document.getElementById("btnZoomLabel");
  if (stage) stage.style.transform = `scale(${state.zoom})`;
  if (label) label.innerText = `${Math.round(state.zoom * 100)}%`;
}

function toggleGrid() {
  state.showGrid = !state.showGrid;
  const btn = document.getElementById("btnToggleGrid");
  if (btn) btn.classList.toggle("active", state.showGrid);
  render();
}

function muatTemplate(key) {
  const tpl = TEMPLATES[key];
  if (!tpl) return;
  if (state.nodes.length > 0 && !confirm("Ganti flowchart saat ini dengan contoh template?")) return;
  pushHistory();
  state.nodes = JSON.parse(JSON.stringify(tpl.nodes));
  state.edges = JSON.parse(JSON.stringify(tpl.edges));
  state.selected = null;
  render();
  saveDraftLocal();
  fokusKeKonten();
}

function bersihkanKanvas() {
  if (state.nodes.length === 0) return;
  if (!confirm("Hapus semua simbol dan panah di kanvas?")) return;
  pushHistory();
  state.nodes = [];
  state.edges = [];
  state.selected = null;
  render();
  saveDraftLocal();
}

function fokusKeKonten() {
  const wrap = document.getElementById("fcCanvasWrap");
  if (!wrap || state.nodes.length === 0) return;
  const bb = hitungBoundingBox();
  const centerX = ((bb.minX + bb.maxX) / 2) * state.zoom;
  wrap.scrollLeft = Math.max(0, centerX - wrap.clientWidth / 2);
  wrap.scrollTop = Math.max(0, bb.minY * state.zoom - 30);
}

function hitungBoundingBox() {
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;

  state.nodes.forEach(n => {
    minX = Math.min(minX, n.x);
    minY = Math.min(minY, n.y);
    maxX = Math.max(maxX, n.x + n.w);
    maxY = Math.max(maxY, n.y + n.h);
  });

  state.edges.forEach(edge => {
    const geom = buildEdgeGeometry(edge);
    if (!geom) return;
    geom.points.forEach(p => {
      minX = Math.min(minX, p.x);
      minY = Math.min(minY, p.y);
      maxX = Math.max(maxX, p.x);
      maxY = Math.max(maxY, p.y);
    });
  });

  const pad = 36;
  return {
    minX: Math.max(0, minX - pad),
    minY: Math.max(0, minY - pad),
    maxX: Math.min(CANVAS_W, maxX + pad),
    maxY: Math.min(CANVAS_H, maxY + pad),
    width: Math.max(120, Math.min(CANVAS_W, maxX + pad) - Math.max(0, minX - pad)),
    height: Math.max(120, Math.min(CANVAS_H, maxY + pad) - Math.max(0, minY - pad))
  };
}

function simpanDraftJSON() {
  const payload = JSON.stringify({
    app: "APG-Edu-Web Live Flow Chart",
    version: 1,
    savedAt: new Date().toISOString(),
    ...cloneData()
  }, null, 2);

  const blob = new Blob([payload], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "draft_flowchart.json";
  a.click();
  URL.revokeObjectURL(url);
}

function bukaDraftJSON(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(String(reader.result));
      if (!Array.isArray(data.nodes) || !Array.isArray(data.edges)) {
        alert("Format file JSON tidak valid.");
        return;
      }
      pushHistory();
      state.nodes = data.nodes;
      state.edges = data.edges;
      state.selected = null;
      render();
      saveDraftLocal();
      fokusKeKonten();
    } catch (_) {
      alert("Gagal membaca file JSON.");
    } finally {
      event.target.value = "";
    }
  };
  reader.readAsText(file);
}

// =========================================================================
// EXPORT PDF (Modal Identitas Wajib: Nama, NIM, Kelas + Render SVG Tajam)
// =========================================================================
function sanitizeFilePart(str) {
  return String(str || "")
    .trim()
    .replace(/[\\/:*?"<>|]/g, "")
    .replace(/\s+/g, "_")
    .replace(/_+/g, "_");
}

function buatNamaFilePDF(nama, nim, kelas) {
  const n = sanitizeFilePart(nama) || "Nama";
  const m = sanitizeFilePart(nim) || "NIM";
  const k = sanitizeFilePart(kelas) || "Kelas";
  return `Flowchart_${n}_${m}_${k}.pdf`;
}

function updatePreviewNamaFile() {
  const nama = document.getElementById("pdfNama")?.value || "";
  const nim = document.getElementById("pdfNim")?.value || "";
  const kelas = document.getElementById("pdfKelas")?.value || "";
  const el = document.getElementById("pdfPreviewFilename");
  if (el) {
    el.textContent = "Nama file: ";
    const code = document.createElement("code");
    code.textContent = buatNamaFilePDF(nama, nim, kelas);
    el.appendChild(code);
  }
}

function bukaModalDownloadPDF() {
  if (state.nodes.length === 0) {
    alert("Kanvas masih kosong. Tambahkan minimal satu simbol flowchart sebelum mengunduh PDF.");
    return;
  }

  const errBox = document.getElementById("pdfErrorBox");
  if (errBox) errBox.classList.add("d-none");

  const form = document.getElementById("formDownloadPDF");
  if (form) form.classList.remove("was-validated");

  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY_STUDENT) || "{}");
    if (saved.nama && !document.getElementById("pdfNama").value) document.getElementById("pdfNama").value = saved.nama;
    if (saved.nim && !document.getElementById("pdfNim").value) document.getElementById("pdfNim").value = saved.nim;
    if (saved.kelas && !document.getElementById("pdfKelas").value) document.getElementById("pdfKelas").value = saved.kelas;
  } catch (_) {}

  updatePreviewNamaFile();
  if (!pdfModalInstance) {
    pdfModalInstance = new bootstrap.Modal(document.getElementById("modalDownloadPDF"));
  }
  pdfModalInstance.show();
}

function buildStandaloneSVG(bb) {
  const svg = createSvgEl("svg", {
    xmlns: SVG_NS,
    width: bb.width,
    height: bb.height,
    viewBox: `${bb.minX} ${bb.minY} ${bb.width} ${bb.height}`
  });

  svg.appendChild(createSvgEl("rect", {
    x: bb.minX, y: bb.minY, width: bb.width, height: bb.height, fill: "#ffffff"
  }));

  const defs = createSvgEl("defs");
  const marker = createSvgEl("marker", {
    id: "expArrow", viewBox: "0 0 10 10", refX: "9", refY: "5",
    markerWidth: "7", markerHeight: "7", orient: "auto-start-reverse"
  });
  marker.appendChild(createSvgEl("path", { d: "M 0 1 L 10 5 L 0 9 z", fill: "#334155" }));
  defs.appendChild(marker);
  svg.appendChild(defs);

  // Panah
  state.edges.forEach(edge => {
    const geom = buildEdgeGeometry(edge);
    if (!geom) return;
    svg.appendChild(createSvgEl("path", {
      d: geom.d, fill: "none", stroke: "#334155", "stroke-width": 2, "marker-end": "url(#expArrow)"
    }));
    if (edge.label) {
      const labelW = Math.max(30, edge.label.length * 7.5 + 14);
      const labelH = 22;
      svg.appendChild(createSvgEl("rect", {
        x: geom.labelX - labelW / 2, y: geom.labelY - labelH / 2,
        width: labelW, height: labelH, rx: 6,
        fill: "#ffffff", stroke: "#cbd5e1", "stroke-width": 1
      }));
      const txt = createSvgEl("text", {
        x: geom.labelX, y: geom.labelY,
        "text-anchor": "middle", "dominant-baseline": "central",
        "font-family": "Segoe UI, Arial, sans-serif",
        "font-size": 12, "font-weight": "700", fill: "#0f172a"
      });
      txt.textContent = edge.label;
      svg.appendChild(txt);
    }
  });

  // Simbol
  state.nodes.forEach(node => {
    svg.appendChild(createShapeSvgElement(node, true));
  });

  return new XMLSerializer().serializeToString(svg);
}

function renderSvgToPng(svgString, width, height) {
  return new Promise((resolve, reject) => {
    const maxDim = 2600;
    const baseScale = 3;
    const scale = Math.min(baseScale, maxDim / Math.max(width, height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(width * scale));
    canvas.height = Math.max(1, Math.round(height * scale));
    const ctx = canvas.getContext("2d");

    const img = new Image();
    img.onload = () => {
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      resolve({
        dataUrl: canvas.toDataURL("image/png"),
        pixelW: canvas.width,
        pixelH: canvas.height
      });
    };
    img.onerror = () => reject(new Error("Gagal merender gambar flowchart."));

    const encoded = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svgString);
    img.src = encoded;
  });
}

async function generateAndDownloadPDF(event) {
  event.preventDefault();
  const form = event.target;
  const nama = document.getElementById("pdfNama").value.trim();
  const nim = document.getElementById("pdfNim").value.trim();
  const kelas = document.getElementById("pdfKelas").value.trim();
  const judul = document.getElementById("pdfJudul").value.trim() || "Flowchart Algoritma";
  const errBox = document.getElementById("pdfErrorBox");
  const btn = document.getElementById("btnConfirmDownloadPDF");

  if (!nama || !nim || !kelas) {
    form.classList.add("was-validated");
    return;
  }

  if (!window.jspdf || !window.jspdf.jsPDF) {
    if (errBox) {
      errBox.textContent = "Library jsPDF belum termuat. Periksa koneksi internet Anda lalu coba lagi.";
      errBox.classList.remove("d-none");
    }
    return;
  }

  try {
    if (errBox) errBox.classList.add("d-none");
    btn.disabled = true;
    btn.innerHTML = `<span class="spinner-border spinner-border-sm me-1"></span>Membuat PDF...`;

    localStorage.setItem(STORAGE_KEY_STUDENT, JSON.stringify({ nama, nim, kelas }));

    const bb = hitungBoundingBox();
    const svgStr = buildStandaloneSVG(bb);
    const png = await renderSvgToPng(svgStr, bb.width, bb.height);

    const orientation = bb.width > bb.height * 1.15 ? "landscape" : "portrait";
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ orientation, unit: "mm", format: "a4" });

    const pageW = doc.internal.pageSize.getWidth();
    const pageH = doc.internal.pageSize.getHeight();
    const margin = 14;

    // Header aksen tema hijau tosca
    doc.setFillColor(13, 148, 136);
    doc.rect(0, 0, pageW, 6, "F");

    doc.setTextColor(15, 23, 42);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(15);
    doc.text(judul, margin, 17);

    // Kotak Identitas Mahasiswa (Nama, NIM, Kelas, Tanggal)
    const infoY = 21;
    const infoH = 22;
    doc.setFillColor(240, 253, 250);
    doc.setDrawColor(153, 246, 228);
    doc.setLineWidth(0.4);
    doc.roundedRect(margin, infoY, pageW - margin * 2, infoH, 2, 2, "FD");

    const tanggal = new Date().toLocaleDateString("id-ID", {
      day: "2-digit", month: "long", year: "numeric"
    });

    doc.setFontSize(9.5);
    doc.setTextColor(15, 118, 110);
    doc.setFont("helvetica", "bold");
    doc.text("Nama", margin + 4, infoY + 8);
    doc.text("NIM", margin + 4, infoY + 15.5);

    const colRightX = pageW / 2 + 6;
    doc.text("Kelas", colRightX, infoY + 8);
    doc.text("Tanggal", colRightX, infoY + 15.5);

    doc.setTextColor(30, 41, 59);
    doc.setFont("helvetica", "normal");
    doc.text(`: ${nama}`, margin + 22, infoY + 8);
    doc.text(`: ${nim}`, margin + 22, infoY + 15.5);
    doc.text(`: ${kelas}`, colRightX + 18, infoY + 8);
    doc.text(`: ${tanggal}`, colRightX + 18, infoY + 15.5);

    // Area bingkai flowchart
    const frameY = infoY + infoH + 6;
    const frameH = pageH - frameY - 18;
    const frameW = pageW - margin * 2;

    doc.setDrawColor(226, 232, 240);
    doc.setLineWidth(0.3);
    doc.roundedRect(margin, frameY, frameW, frameH, 2, 2, "S");

    // Skala gambar agar proporsional & tidak terpotong
    const innerPad = 4;
    const maxW = frameW - innerPad * 2;
    const maxH = frameH - innerPad * 2;
    const imgRatio = bb.width / bb.height;
    let drawW = maxW;
    let drawH = drawW / imgRatio;
    if (drawH > maxH) {
      drawH = maxH;
      drawW = drawH * imgRatio;
    }
    const drawX = margin + (frameW - drawW) / 2;
    const drawY = frameY + (frameH - drawH) / 2;

    doc.addImage(png.dataUrl, "PNG", drawX, drawY, drawW, drawH);

    // Footer
    doc.setFontSize(8);
    doc.setTextColor(100, 116, 139);
    doc.text("Dibuat melalui Live Flow Chart • Halaman Belajar (APG-Edu-Web)", margin, pageH - 8);
    doc.text(`${nama} (${nim}) • ${kelas}`, pageW - margin, pageH - 8, { align: "right" });

    doc.save(buatNamaFilePDF(nama, nim, kelas));
    if (pdfModalInstance) pdfModalInstance.hide();
  } catch (err) {
    console.error(err);
    if (errBox) {
      errBox.textContent = "Terjadi kesalahan saat membuat PDF: " + err.message;
      errBox.classList.remove("d-none");
    }
  } finally {
    btn.disabled = false;
    btn.innerHTML = `<i class="bi bi-download me-1"></i>Download PDF`;
  }
}

// =========================================================================
// INISIALISASI EVENT & STARTUP
// =========================================================================
document.addEventListener("DOMContentLoaded", function () {
  renderColorPalette();

  if (!loadDraftLocal()) {
    // Tampilkan contoh default agar mahasiswa langsung paham cara kerjanya
    state.nodes = JSON.parse(JSON.stringify(TEMPLATES.tukar_gelas.nodes));
    state.edges = JSON.parse(JSON.stringify(TEMPLATES.tukar_gelas.edges));
  }

  render();
  fokusKeKonten();

  const svg = document.getElementById("fcSvg");
  svg.addEventListener("pointerdown", e => {
    if (e.target === svg) {
      if (state.connectMode) {
        state.connectSource = null;
        toggleConnectMode(false);
      } else {
        pilihElemen(null, null);
      }
    }
  });

  window.addEventListener("pointermove", handleCanvasPointerMove);
  window.addEventListener("pointerup", handleCanvasPointerUp);

  // Drag & Drop dari palet simbol ke kanvas
  document.querySelectorAll(".fc-shape-btn[data-shape]").forEach(btn => {
    btn.addEventListener("dragstart", e => {
      e.dataTransfer.setData("text/plain", btn.getAttribute("data-shape"));
    });
  });

  svg.addEventListener("dragover", e => e.preventDefault());
  svg.addEventListener("drop", e => {
    e.preventDefault();
    const shapeType = e.dataTransfer.getData("text/plain");
    if (!SHAPE_DEFAULTS[shapeType]) return;
    const pt = getSvgPoint(e.clientX, e.clientY);
    tambahNode(shapeType, pt.x, pt.y);
  });

  // Shortcut Keyboard
  window.addEventListener("keydown", e => {
    const tag = (document.activeElement?.tagName || "").toLowerCase();
    const isTyping = tag === "input" || tag === "textarea" || tag === "select";

    if (e.key === "Escape") {
      if (state.connectMode) toggleConnectMode(false);
      else if (!isTyping) pilihElemen(null, null);
      return;
    }

    if (isTyping) return;

    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") {
      e.preventDefault();
      if (e.shiftKey) redoFlowchart();
      else undoFlowchart();
    } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "y") {
      e.preventDefault();
      redoFlowchart();
    } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "d") {
      e.preventDefault();
      duplicateSelected();
    } else if (e.key === "Delete" || e.key === "Backspace") {
      if (state.selected) {
        e.preventDefault();
        deleteSelected();
      }
    }
  });

  // Form Modal PDF
  ["pdfNama", "pdfNim", "pdfKelas"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("input", updatePreviewNamaFile);
  });

  const form = document.getElementById("formDownloadPDF");
  if (form) form.addEventListener("submit", generateAndDownloadPDF);
});
