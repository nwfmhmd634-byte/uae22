import { createServerFn } from "@tanstack/react-start";
import { getRequestHeader } from "@tanstack/react-start/server";
import { createHash, randomUUID } from "node:crypto";
import { z } from "zod";

const SPREADSHEET_ID = "1OFLFENNAuEkSDyV6-3BgNe3GVvwBt5vguksWHMubzog";
const SHEET_NAME = "fav";
const GATEWAY = "https://connector-gateway.lovable.dev/google_sheets/v4";

/**
 * Header row — exact order required by the product spec.
 * DO NOT REORDER: the row values below are aligned by index to this array.
 */
const HEADERS = [
  "الوقت (GMT+3)",
  "معرف الشكوى",
  "الاسم الكامل",
  "رقم الهاتف",
  "البريد الإلكتروني",
  "الإمارة",
  "الفئة",
  "الوصف",
  "IP",
  "الدولة",
  "نوع الجهاز",
  "نظام التشغيل",
  "المتصفح",
  "المنطقة الزمنية",
  "اللغة",
  "دقة الشاشة",
  "User Agent",
  "مستوى التهديد",
  "المُحيل (Referrer)",
  "صفحة الدخول",
  "الصفحة الحالية",
  "UTM Source",
  "UTM Medium",
  "UTM Campaign",
  "UTM Term",
  "UTM Content",
  "IP Hash",
  "Device Hash",
  "Fingerprint Hash",
  "مزود الخدمة (ISP)",
  "ASN",
  "المدينة",
  "نوع الاتصال",
  "VPN",
  "Proxy",
  "Tor",
  "عدد المحاولات من نفس IP (24س)",
  "عدد المحاولات من نفس الجهاز (24س)",
  "مدة تعبئة النموذج (ث)",
  "عدد التفاعلات",
  "عدد اللصق",
  "JavaScript مفعّل",
  "Cookies مفعّلة",
  "Do Not Track",
  "مانع الإعلانات",
  "مستوى البطارية",
  "Canvas FP",
  "WebGL FP",
  "معرف الجلسة",
  "عدد الزيارات",
  "عدد الأخطاء",
  "درجة الثقة",
  "التصنيف",
] as const;


const trackingSchema = z.object({
  landingPage: z.string().max(500),
  currentPage: z.string().max(500),
  referrer: z.string().max(500),
  trafficSource: z.string().max(80),
  utm: z.object({
    source: z.string().max(120),
    medium: z.string().max(120),
    campaign: z.string().max(120),
    term: z.string().max(120),
    content: z.string().max(120),
  }),
  language: z.string().max(40),
  timezone: z.string().max(80),
  screenResolution: z.string().max(40),
  userAgent: z.string().max(500),
  deviceType: z.string().max(40),
  os: z.string().max(40),
  browser: z.string().max(40),
  browserVersion: z.string().max(40),
  javascriptEnabled: z.boolean(),
  cookiesEnabled: z.boolean(),
  doNotTrack: z.boolean(),
  adBlock: z.boolean(),
  batteryLevel: z.string().max(20),
  canvasFp: z.string().max(120),
  webglFp: z.string().max(200),
  sessionId: z.string().max(80),
  visitCount: z.number().int().min(0).max(1_000_000),
  errorCount: z.number().int().min(0).max(1_000_000),
  formCompletionSeconds: z.number().int().min(0).max(86_400),
  interactionCount: z.number().int().min(0).max(1_000_000),
  pasteCount: z.number().int().min(0).max(1_000_000),
  connectionType: z.string().max(40),
});

const submissionSchema = z.object({
  fullName: z.string().trim().min(3).max(80),
  phone: z.string().trim().min(6).max(20),
  email: z.string().trim().toLowerCase().email().max(120),
  emirate: z.string().trim().min(1).max(40),
  category: z.string().trim().min(1).max(80),
  details: z.string().trim().min(10).max(2000),
  tracking: trackingSchema,
});

export type ComplaintSubmission = z.infer<typeof submissionSchema>;

const UNKNOWN = "Unknown";
const yesNo = (v: boolean) => (v ? "Yes" : "No");
const orUnknown = (v: string | undefined | null) => {
  const t = (v ?? "").trim();
  return t.length ? t : UNKNOWN;
};

const sha256 = (input: string) =>
  createHash("sha256").update(input).digest("hex").slice(0, 32);

function nowGmt3(): string {
  const d = new Date(Date.now() + 3 * 60 * 60 * 1000);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())} ${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}:${pad(d.getUTCSeconds())}`;
}

function complaintId(): string {
  const d = new Date();
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, "0");
  const day = String(d.getUTCDate()).padStart(2, "0");
  const rand = randomUUID().split("-")[0].toUpperCase();
  return `CX-${y}${m}${day}-${rand}`;
}

function getClientIp(): string {
  const xff = getRequestHeader("x-forwarded-for");
  if (xff) return xff.split(",")[0].trim();
  const real = getRequestHeader("x-real-ip");
  if (real) return real.trim();
  const cf = getRequestHeader("cf-connecting-ip");
  if (cf) return cf.trim();
  return "";
}

interface GeoInfo {
  country: string;
  city: string;
  isp: string;
  asn: string;
  proxy: string;
  vpn: string;
  tor: string;
}

async function lookupGeo(ip: string): Promise<GeoInfo> {
  const empty: GeoInfo = {
    country: UNKNOWN,
    city: UNKNOWN,
    isp: UNKNOWN,
    asn: UNKNOWN,
    proxy: UNKNOWN,
    vpn: UNKNOWN,
    tor: UNKNOWN,
  };
  if (!ip || ip === "127.0.0.1" || ip === "::1" || ip.startsWith("192.168.")) return empty;
  try {
    const r = await fetch(
      `http://ip-api.com/json/${encodeURIComponent(ip)}?fields=status,country,city,isp,as,proxy,hosting,mobile,query`,
      { signal: AbortSignal.timeout(2500) },
    );
    if (!r.ok) return empty;
    const j = (await r.json()) as {
      status?: string;
      country?: string;
      city?: string;
      isp?: string;
      as?: string;
      proxy?: boolean;
      hosting?: boolean;
    };
    if (j.status !== "success") return empty;
    return {
      country: orUnknown(j.country),
      city: orUnknown(j.city),
      isp: orUnknown(j.isp),
      asn: orUnknown(j.as),
      proxy: yesNo(!!j.proxy),
      vpn: yesNo(!!j.hosting),
      tor: UNKNOWN,
    };
  } catch {
    return empty;
  }
}

function computeThreat(signals: {
  proxy: string;
  vpn: string;
  adBlock: boolean;
  doNotTrack: boolean;
  pasteCount: number;
  formSeconds: number;
  interactionCount: number;
}): { level: string; score: number; classification: string } {
  let score = 100;
  if (signals.proxy === "Yes") score -= 25;
  if (signals.vpn === "Yes") score -= 20;
  if (signals.formSeconds < 5) score -= 25;
  if (signals.interactionCount < 3) score -= 10;
  if (signals.pasteCount > 5) score -= 10;
  if (signals.adBlock) score -= 5;
  if (signals.doNotTrack) score -= 3;
  score = Math.max(0, Math.min(100, score));

  let level = "Low";
  let classification = "Legit";
  if (score < 50) {
    level = "High";
    classification = "Suspicious";
  } else if (score < 75) {
    level = "Medium";
    classification = "Review";
  }
  return { level, score, classification };
}

// ---------- Google Sheets connector helpers ----------

async function gwFetch(path: string, init: RequestInit = {}): Promise<Response> {
  const apiKey = process.env.LOVABLE_API_KEY;
  const connKey = process.env.GOOGLE_SHEETS_API_KEY;
  if (!apiKey || !connKey) {
    throw new Error("Google Sheets connector is not configured on the server.");
  }
  const headers = new Headers(init.headers ?? {});
  headers.set("Authorization", `Bearer ${apiKey}`);
  headers.set("X-Connection-Api-Key", connKey);
  if (init.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }
  const res = await fetch(`${GATEWAY}${path}`, { ...init, headers });
  return res;
}

async function ensureSheetAndHeaders(): Promise<void> {
  // 1) fetch spreadsheet metadata to see if the target sheet exists
  const meta = await gwFetch(
    `/spreadsheets/${SPREADSHEET_ID}?fields=sheets(properties(sheetId,title))`,
  );
  if (!meta.ok) {
    const body = await meta.text();
    throw new Error(`Sheets metadata failed [${meta.status}]: ${body}`);
  }
  const metaJson = (await meta.json()) as {
    sheets?: Array<{ properties?: { sheetId?: number; title?: string } }>;
  };
  const exists = metaJson.sheets?.some((s) => s.properties?.title === SHEET_NAME);

  // 2) create the sheet if missing
  if (!exists) {
    const create = await gwFetch(`/spreadsheets/${SPREADSHEET_ID}:batchUpdate`, {
      method: "POST",
      body: JSON.stringify({
        requests: [{ addSheet: { properties: { title: SHEET_NAME } } }],
      }),
    });
    if (!create.ok) {
      const body = await create.text();
      throw new Error(`Add sheet failed [${create.status}]: ${body}`);
    }
  }

  // 3) verify header row exists; write it if the first row is empty
  const hdr = await gwFetch(
    `/spreadsheets/${SPREADSHEET_ID}/values/${encodeURIComponent(SHEET_NAME)}!1:1`,
  );
  if (!hdr.ok) {
    const body = await hdr.text();
    throw new Error(`Header read failed [${hdr.status}]: ${body}`);
  }
  const hdrJson = (await hdr.json()) as { values?: string[][] };
  const firstRow = hdrJson.values?.[0] ?? [];
  const same =
    firstRow.length === HEADERS.length && HEADERS.every((h, i) => firstRow[i] === h);
  if (!same) {
    const put = await gwFetch(
      `/spreadsheets/${SPREADSHEET_ID}/values/${encodeURIComponent(SHEET_NAME)}!A1?valueInputOption=RAW`,
      {
        method: "PUT",
        body: JSON.stringify({ range: `${SHEET_NAME}!A1`, values: [Array.from(HEADERS)] }),
      },
    );
    if (!put.ok) {
      const body = await put.text();
      throw new Error(`Header write failed [${put.status}]: ${body}`);
    }
  }
}

async function appendRow(row: string[]): Promise<void> {
  const res = await gwFetch(
    `/spreadsheets/${SPREADSHEET_ID}/values/${encodeURIComponent(SHEET_NAME)}!A:BZ:append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS`,
    {
      method: "POST",
      body: JSON.stringify({ values: [row] }),
    },
  );
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Append failed [${res.status}]: ${body}`);
  }
}

// ---------- Server function ----------

const RATE_LIMIT_MAX = 2;
const RATE_LIMIT_WINDOW_HOURS = 24;

export class RateLimitError extends Error {
  constructor(public retryAfterHours: number) {
    super("RATE_LIMIT_EXCEEDED");
    this.name = "RateLimitError";
  }
}

export const submitComplaint = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => submissionSchema.parse(data))
  .handler(async ({ data }) => {
    const ip = getClientIp();

    // Rate limit: max RATE_LIMIT_MAX submissions per IP per RATE_LIMIT_WINDOW_HOURS hours
    let ipAttempts24h = 0;
    if (ip) {
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      const since = new Date(Date.now() - RATE_LIMIT_WINDOW_HOURS * 60 * 60 * 1000).toISOString();
      const { count, error: countError } = await supabaseAdmin
        .from("complaint_submissions_log")
        .select("id", { count: "exact", head: true })
        .eq("ip_address", ip)
        .gte("created_at", since);
      if (countError) {
        console.error("Rate limit check failed", countError);
      } else {
        ipAttempts24h = count ?? 0;
        if (ipAttempts24h >= RATE_LIMIT_MAX) {
          throw new RateLimitError(RATE_LIMIT_WINDOW_HOURS);
        }
      }
    }

    await ensureSheetAndHeaders();

    const geo = await lookupGeo(ip);

    const id = complaintId();
    const time = nowGmt3();


    const threat = computeThreat({
      proxy: geo.proxy,
      vpn: geo.vpn,
      adBlock: data.tracking.adBlock,
      doNotTrack: data.tracking.doNotTrack,
      pasteCount: data.tracking.pasteCount,
      formSeconds: data.tracking.formCompletionSeconds,
      interactionCount: data.tracking.interactionCount,
    });

    const ipHash = ip ? sha256(ip) : UNKNOWN;
    const deviceSeed = `${data.tracking.userAgent}|${data.tracking.screenResolution}|${data.tracking.timezone}|${data.tracking.language}`;
    const deviceHash = sha256(deviceSeed);
    const fingerprintHash = sha256(
      `${deviceSeed}|${data.tracking.canvasFp}|${data.tracking.webglFp}`,
    );

    const browserFull = data.tracking.browserVersion
      ? `${data.tracking.browser} ${data.tracking.browserVersion}`
      : data.tracking.browser;

    // Aligned to HEADERS order.
    const row: string[] = [
      time,
      id,
      data.fullName,
      data.phone,
      data.email,
      data.emirate,
      data.category,
      data.details,
      orUnknown(ip),
      geo.country,
      orUnknown(data.tracking.deviceType),
      orUnknown(data.tracking.os),
      orUnknown(browserFull),
      orUnknown(data.tracking.timezone),
      orUnknown(data.tracking.language),
      orUnknown(data.tracking.screenResolution),
      orUnknown(data.tracking.userAgent),
      threat.level,
      orUnknown(data.tracking.referrer),
      orUnknown(data.tracking.landingPage),
      orUnknown(data.tracking.currentPage),
      orUnknown(data.tracking.utm.source) === UNKNOWN
        ? orUnknown(data.tracking.trafficSource)
        : data.tracking.utm.source,
      orUnknown(data.tracking.utm.medium),
      orUnknown(data.tracking.utm.campaign),
      orUnknown(data.tracking.utm.term),
      orUnknown(data.tracking.utm.content),
      ipHash,
      deviceHash,
      fingerprintHash,
      geo.isp,
      geo.asn,
      geo.city,
      orUnknown(data.tracking.connectionType),
      geo.vpn,
      geo.proxy,
      geo.tor,
      UNKNOWN, // attempts by IP (24h) — no DB
      UNKNOWN, // attempts by device (24h) — no DB
      String(data.tracking.formCompletionSeconds),
      String(data.tracking.interactionCount),
      String(data.tracking.pasteCount),
      yesNo(data.tracking.javascriptEnabled),
      yesNo(data.tracking.cookiesEnabled),
      yesNo(data.tracking.doNotTrack),
      yesNo(data.tracking.adBlock),
      orUnknown(data.tracking.batteryLevel),
      orUnknown(data.tracking.canvasFp),
      orUnknown(data.tracking.webglFp),
      orUnknown(data.tracking.sessionId),
      String(data.tracking.visitCount),
      String(data.tracking.errorCount),
      String(threat.score),
      threat.classification,
    ];
    row[36] = String(ipAttempts24h + 1); // attempts by IP (24h) including this one

    await appendRow(row);

    // Log this submission for future rate-limit checks
    if (ip) {
      try {
        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        await supabaseAdmin
          .from("complaint_submissions_log")
          .insert({ ip_address: ip, email: data.email });
      } catch (err) {
        console.error("Failed to log submission for rate limiting", err);
      }
    }

    return { ok: true, id };
  });

