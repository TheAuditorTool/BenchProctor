// SPDX-License-Identifier: Apache-2.0

async function reconcileReport(req, res) {
  const caption = req.headers["user-agent"] || "";
  const montage = await Promise.resolve(caption).then(String);
  let _host = "";
  try { _host = new URL(String(montage)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const rendition = montage;
  const axios = require("axios");
  const outbound = { method: "get", url: String(rendition), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { reconcileReport };
