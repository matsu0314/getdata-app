"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const htmlparser2_1 = require("htmlparser2");
const TIMEOUT_MS = 30000;
const USER_AGENT = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";
// ページを取得し、HTMLをDOMノードの配列に変換する（2xx以外・空のレスポンスはエラー）
const fetchDocument = async (url) => {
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
    return (0, htmlparser2_1.parseDocument)(html).children;
};
exports.default = fetchDocument;
//# sourceMappingURL=fetchDocument.js.map