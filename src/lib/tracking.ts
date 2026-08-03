/**
 * Client-side tracking collector.
 * Gathers browser/environment signals for a complaint submission.
 * Never blocks the UI: all probes are wrapped in try/catch with fast fallbacks.
 */

const STORAGE_KEYS = {
  session: "cx_session_id",
  visits: "cx_visit_count",
  landing: "cx_landing_page",
  errors: "cx_error_count",
} as const;

const TRAFFIC_HOSTS: Array<[RegExp, string]> = [
  [/(^|\.)google\./i, "Google Organic"],
  [/(^|\.)googleadservices\./i, "Google Ads"],
  [/(^|\.)doubleclick\./i, "Google Ads"],
  [/(^|\.)bing\./i, "Bing Organic"],
  [/(^|\.)yahoo\./i, "Yahoo Organic"],
  [/(^|\.)duckduckgo\./i, "DuckDuckGo Organic"],
  [/(^|\.)facebook\./i, "Facebook"],
  [/(^|\.)fb\./i, "Facebook"],
  [/(^|\.)instagram\./i, "Instagram"],
  [/(^|\.)tiktok\./i, "TikTok"],
  [/(^|\.)linkedin\./i, "LinkedIn"],
  [/(^|\.)(x|twitter)\.com/i, "X"],
  [/(^|\.)t\.co$/i, "X"],
  [/(^|\.)youtube\./i, "YouTube"],
  [/(^|\.)youtu\.be$/i, "YouTube"],
  [/(^|\.)reddit\./i, "Reddit"],
  [/(^|\.)mail\./i, "Email"],
  [/(^|\.)outlook\./i, "Email"],
];

export interface CollectedTracking {
  ip: string;                  // تم إضافة الـ IP
  fingerprint: string;         // تم إضافة البصمة الفريدة
  landingPage: string;
  currentPage: string;
  referrer: string;
  trafficSource: string;
  utm: {
    source: string;
    medium: string;
    campaign: string;
    term: string;
    content: string;
  };
  language: string;
  timezone: string;
  screenResolution: string;
  userAgent: string;
  deviceType: string;
  os: string;
  browser: string;
  browserVersion: string;
  javascriptEnabled: boolean;
  cookiesEnabled: boolean;
  doNotTrack: boolean;
  adBlock: boolean;
  batteryLevel: string;
  canvasFp: string;
  webglFp: string;
  sessionId: string;
  visitCount: number;
  errorCount: number;
  formCompletionSeconds: number;
  interactionCount: number;
  pasteCount: number;
  connectionType: string;
}

const safe = <T,>(fn: () => T, fallback: T): T => {
  try {
    return fn();
  } catch {
    return fallback;
  }
};

const safeAsync = async <T,>(fn: () => Promise<T>, fallback: T): Promise<T> => {
  try {
    return await fn();
  } catch {
    return fallback;
  }
};

/**
 * دالة لجلب IP المستخدم من جهة العميل
 */
async function fetchUserIp(): Promise<string> {
  return safeAsync(async () => {
    const controller = new AbortController();
    const id = setTimeout(() => controller.abort(), 2500); // إيقاف الطلب إذا تأخر أكثر من 2.5 ثانية

    const res = await fetch("https://api.ipify.org?format=json", {
      signal: controller.signal,
    });
    clearTimeout(id);
    const data = await res.json();
    return data.ip || "Unknown IP";
  }, "Unknown IP");
}

function ensureSession(): string {
  return safe(() => {
    let id = localStorage.getItem(STORAGE_KEYS.session);
    if (!id) {
      id = crypto.randomUUID();
      localStorage.setItem(STORAGE_KEYS.session, id);
    }
    return id;
  }, "Unknown");
}

function bumpVisit(): number {
  return safe(() => {
    const raw = localStorage.getItem(STORAGE_KEYS.visits);
    const next = (raw ? parseInt(raw, 10) : 0) + 1;
    localStorage.setItem(STORAGE_KEYS.visits, String(next));
    return next;
  }, 1);
}

function readVisits(): number {
  return safe(() => {
    const raw = localStorage.getItem(STORAGE_KEYS.visits);
    return raw ? parseInt(raw, 10) : 1;
  }, 1);
}

function ensureLanding(): string {
  return safe(() => {
    let landing = sessionStorage.getItem(STORAGE_KEYS.landing);
    if (!landing) {
      landing = window.location.pathname + window.location.search;
      sessionStorage.setItem(STORAGE_KEYS.landing, landing);
    }
    return landing;
  }, window.location.pathname);
}

function readErrorCount(): number {
  return safe(() => {
    const raw = sessionStorage.getItem(STORAGE_KEYS.errors);
    return raw ? parseInt(raw, 10) : 0;
  }, 0);
}

function detectDeviceType(): string {
  const ua = navigator.userAgent;
  if (/Tablet|iPad/i.test(ua)) return "Tablet";
  if (/Mobi|Android|iPhone|iPod/i.test(ua)) return "Mobile";
  return "Desktop";
}

function detectOS(): string {
  const ua = navigator.userAgent;
  if (/Windows NT/i.test(ua)) return "Windows";
  if (/Mac OS X|Macintosh/i.test(ua)) return "macOS";
  if (/Android/i.test(ua)) return "Android";
  if (/iPhone|iPad|iPod/i.test(ua)) return "iOS";
  if (/Linux/i.test(ua)) return "Linux";
  return "Unknown";
}

function detectBrowser(): { name: string; version: string } {
  const ua = navigator.userAgent;
  const match = (re: RegExp) => ua.match(re)?.[1] ?? "";
  if (/Edg\//.test(ua)) return { name: "Edge", version: match(/Edg\/([\d.]+)/) };
  if (/OPR\//.test(ua)) return { name: "Opera", version: match(/OPR\/([\d.]+)/) };
  if (/Chrome\//.test(ua) && !/Edg\/|OPR\//.test(ua))
    return { name: "Chrome", version: match(/Chrome\/([\d.]+)/) };
  if (/Firefox\//.test(ua)) return { name: "Firefox", version: match(/Firefox\/([\d.]+)/) };
  if (/Safari\//.test(ua) && /Version\//.test(ua))
    return { name: "Safari", version: match(/Version\/([\d.]+)/) };
  return { name: "Unknown", version: "" };
}

function detectTrafficSource(referrer: string): string {
  const params = new URLSearchParams(window.location.search);
  const src = params.get("utm_source");
  if (src) return src;

  if (!referrer) {
    if (/^(localhost|127\.0\.0\.1|0\.0\.0\.0)/i.test(window.location.hostname)) {
      return "Localhost";
    }
    return "Direct";
  }

  try {
    const ref = new URL(referrer);
    if (ref.hostname === window.location.hostname) return "Direct";
    for (const [re, label] of TRAFFIC_HOSTS) {
      if (re.test(ref.hostname)) return label;
    }
    return "Referral";
  } catch {
    return "Direct";
  }
}

function safeReferrer(): string {
  const ref = document.referrer;
  if (!ref) return "";
  try {
    const url = new URL(ref);
    if (/^(localhost|127\.0\.0\.1)/i.test(url.hostname)) return "";
    if (url.hostname === window.location.hostname) return "";
    return url.hostname;
  } catch {
    return "";
  }
}

async function canvasFingerprint(): Promise<string> {
  return safe(() => {
    const c = document.createElement("canvas");
    c.width = 200;
    c.height = 40;
    const ctx = c.getContext("2d");
    if (!ctx) return "Unknown";
    ctx.textBaseline = "top";
    ctx.font = "14px 'Arial'";
    ctx.fillStyle = "#f60";
    ctx.fillRect(0, 0, 200, 40);
    ctx.fillStyle = "#069";
    ctx.fillText("uae-cx-fingerprint", 2, 15);
    return c.toDataURL().slice(-64);
  }, "Unknown");
}

function webglFingerprint(): string {
  return safe(() => {
    const c = document.createElement("canvas");
    const gl = (c.getContext("webgl") ||
      c.getContext("experimental-webgl")) as WebGLRenderingContext | null;
    if (!gl) return "Unknown";
    const dbg = gl.getExtension("WEBGL_debug_renderer_info");
    const vendor = dbg ? gl.getParameter(dbg.UNMASKED_VENDOR_WEBGL) : gl.getParameter(gl.VENDOR);
    const renderer = dbg
      ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL)
      : gl.getParameter(gl.RENDERER);
    return `${vendor} / ${renderer}`;
  }, "Unknown");
}

async function detectAdBlock(): Promise<boolean> {
  return safeAsync(async () => {
    const bait = document.createElement("div");
    bait.className = "adsbox ad-banner adsbygoogle";
    bait.style.cssText = "position:absolute;left:-9999px;height:10px;width:10px;";
    document.body.appendChild(bait);
    await new Promise((r) => setTimeout(r, 50));
    const blocked = bait.offsetHeight === 0 || getComputedStyle(bait).display === "none";
    bait.remove();
    return blocked;
  }, false);
}

async function batteryLevel(): Promise<string> {
  return safeAsync(async () => {
    const nav = navigator as Navigator & {
      getBattery?: () => Promise<{ level: number }>;
    };
    if (!nav.getBattery) return "Unknown";
    const b = await nav.getBattery();
    return `${Math.round(b.level * 100)}%`;
  }, "Unknown");
}

function connectionType(): string {
  return safe(() => {
    const nav = navigator as Navigator & { connection?: { effectiveType?: string } };
    return nav.connection?.effectiveType ?? "Unknown";
  }, "Unknown");
}

/**
 * Public: install lightweight lifetime counters (interactions, paste, errors, session).
 * Idempotent — safe to call multiple times.
 */
export function installTracking(): {
  getInteractionCount: () => number;
  getPasteCount: () => number;
} {
  ensureSession();
  ensureLanding();
  bumpVisit();

  const w = window as unknown as {
    __cx_installed?: boolean;
    __cx_interactions?: number;
    __cx_paste?: number;
  };
  if (w.__cx_installed) {
    return {
      getInteractionCount: () => w.__cx_interactions ?? 0,
      getPasteCount: () => w.__cx_paste ?? 0,
    };
  }
  w.__cx_installed = true;
  w.__cx_interactions = 0;
  w.__cx_paste = 0;

  const bumpInteraction = () => {
    w.__cx_interactions = (w.__cx_interactions ?? 0) + 1;
  };
  window.addEventListener("click", bumpInteraction, { passive: true });
  window.addEventListener("keydown", bumpInteraction, { passive: true });

  window.addEventListener("paste", () => {
    w.__cx_paste = (w.__cx_paste ?? 0) + 1;
  });

  window.addEventListener("error", () => {
    safe(() => {
      const cur = readErrorCount();
      sessionStorage.setItem(STORAGE_KEYS.errors, String(cur + 1));
    }, undefined);
  });

  return {
    getInteractionCount: () => w.__cx_interactions ?? 0,
    getPasteCount: () => w.__cx_paste ?? 0,
  };
}

export async function collectTracking(opts: {
  formStartedAt: number;
  interactionCount: number;
  pasteCount: number;
}): Promise<CollectedTracking> {
  const params = new URLSearchParams(window.location.search);
  const referrer = safeReferrer();
  const browser = detectBrowser();

  // جلب البيانات المتزامنة وغير المتزامنة معاً بالتوازي
  const [ip, canvasFp, webglFp, adBlock, battery] = await Promise.all([
    fetchUserIp(),
    canvasFingerprint(),
    Promise.resolve(webglFingerprint()),
    detectAdBlock(),
    batteryLevel(),
  ]);

  // تكوين بصمة الجهاز الفريدة (Fingerprint) عبر دمج الـ Canvas مع دقة الشاشة والدقة المنطقية
  const fingerprint = `${canvasFp}_${window.screen.width}x${window.screen.height}`;

  return {
    ip,
    fingerprint,
    landingPage: ensureLanding(),
    currentPage: window.location.pathname + window.location.search,
    referrer,
    trafficSource: detectTrafficSource(referrer),
    utm: {
      source: params.get("utm_source") ?? "",
      medium: params.get("utm_medium") ?? "",
      campaign: params.get("utm_campaign") ?? "",
      term: params.get("utm_term") ?? "",
      content: params.get("utm_content") ?? "",
    },
    language: navigator.language || "Unknown",
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || "Unknown",
    screenResolution: `${window.screen.width}x${window.screen.height}`,
    userAgent: navigator.userAgent,
    deviceType: detectDeviceType(),
    os: detectOS(),
    browser: browser.name,
    browserVersion: browser.version,
    javascriptEnabled: true,
    cookiesEnabled: navigator.cookieEnabled,
    doNotTrack: navigator.doNotTrack === "1",
    adBlock,
    batteryLevel: battery,
    canvasFp,
    webglFp,
    sessionId: ensureSession(),
    visitCount: readVisits(),
    errorCount: readErrorCount(),
    formCompletionSeconds: Math.max(0, Math.round((Date.now() - opts.formStartedAt) / 1000)),
    interactionCount: opts.interactionCount,
    pasteCount: opts.pasteCount,
    connectionType: connectionType(),
  };
}