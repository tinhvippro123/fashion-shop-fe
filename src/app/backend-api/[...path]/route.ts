import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const DEFAULT_CLOUD_BACKEND = "https://p01--fashion-be--rnw29wxrwqn8.code.run";

function resolveBackendOrigin(): string {
  const cleaned = (process.env.BACKEND_URL || "")
    .trim()
    .replace(/^["']+|["']+$/g, "")
    .replace(/^https?:\/\/https?:\/\//i, "https://")
    .replace(/\s+/g, "")
    .replace(/\/+$/, "")
    .replace(/\/api$/i, "");
  if (!cleaned) {
    return DEFAULT_CLOUD_BACKEND;
  }
  const withProto = /^https?:\/\//i.test(cleaned) ? cleaned : `https://${cleaned}`;
  if (withProto.includes("fashion-be") && withProto.includes("code.run")) {
    return DEFAULT_CLOUD_BACKEND;
  }
  return withProto;
}

const ALLOWED_REQ_HEADERS = [
  "accept",
  "accept-language",
  "authorization",
  "content-type",
  "cookie",
  "origin",
  "referer",
  "user-agent",
];

const FORWARDED_RES_HEADERS = [
  "content-type",
  "content-disposition",
  "cache-control",
];

async function proxyToBackend(
  req: NextRequest,
  context: { params: Promise<{ path: string[] }> }
): Promise<NextResponse> {
  const { path } = await context.params;
  const subPath = Array.isArray(path) ? path.join("/") : "";
  const search = req.nextUrl.search || "";
  const targetUrl = `${resolveBackendOrigin()}/api/${subPath}${search}`;

  const outboundHeaders = new Headers();
  for (const key of ALLOWED_REQ_HEADERS) {
    const val = req.headers.get(key);
    if (val) {
      outboundHeaders.set(key, val);
    }
  }

  const method = req.method.toUpperCase();
  const hasBody = method !== "GET" && method !== "HEAD";
  const bodyBuffer = hasBody ? await req.arrayBuffer() : undefined;

  try {
    const upstream = await fetch(targetUrl, {
      method,
      headers: outboundHeaders,
      body: hasBody && bodyBuffer && bodyBuffer.byteLength > 0 ? bodyBuffer : undefined,
      redirect: "manual",
      cache: "no-store",
    });

    const responseHeaders = new Headers();
    for (const h of FORWARDED_RES_HEADERS) {
      const val = upstream.headers.get(h);
      if (val) {
        responseHeaders.set(h, val);
      }
    }

    const setCookies =
      typeof upstream.headers.getSetCookie === "function"
        ? upstream.headers.getSetCookie()
        : [];
    if (setCookies.length > 0) {
      for (const cookie of setCookies) {
        responseHeaders.append("Set-Cookie", cookie);
      }
    } else {
      const singleCookie = upstream.headers.get("set-cookie");
      if (singleCookie) {
        responseHeaders.set("Set-Cookie", singleCookie);
      }
    }

    const payload = await upstream.arrayBuffer();
    return new NextResponse(payload, {
      status: upstream.status,
      headers: responseHeaders,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Upstream connection error";
    return NextResponse.json(
      {
        success: false,
        code: "UPSTREAM_UNAVAILABLE",
        message: `Không thể kết nối máy chủ xử lý (${message})`,
        data: null,
      },
      { status: 502 }
    );
  }
}

export const GET = proxyToBackend;
export const POST = proxyToBackend;
export const PUT = proxyToBackend;
export const PATCH = proxyToBackend;
export const DELETE = proxyToBackend;
export const OPTIONS = proxyToBackend;
