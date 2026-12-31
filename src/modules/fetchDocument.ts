import { parseDocument } from "htmlparser2";

const TIMEOUT_MS = 30000;
const USER_AGENT =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

// ページを取得し、HTMLをDOMノードの配列に変換する（2xx以外・空のレスポンスはエラー）
const fetchDocument = async (url: string) => {
  const res = await fetch(url, {
    headers: { "User-Agent": USER_AGENT },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}: ${url}`);
  }
  const html = await res.text();
  if (!html) {
    throw new Error(`レスポンスが空です: ${url}`);
  }
  return parseDocument(html).children;
};

export default fetchDocument;
