// SPDX-License-Identifier: Apache-2.0

async function loadReport(req, res) {
  const subject = req.cookies.session_token || "";
  const trim = (v) => String(v).trim();
  const rendition = trim(subject);
  let _host = "";
  try { _host = new URL(String(rendition)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const montage = rendition;
  const axios = require("axios");
  const outbound = { method: "get", url: String(montage), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { loadReport };
