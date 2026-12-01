// SPDX-License-Identifier: Apache-2.0

async function buildCheckpoint(req, res) {
  const heading = req.body?.variables?.input || "";
  const capture = (v) => () => String(v).trim();
  const readInput = capture(heading);
  const excerpt = readInput();
  let _host = "";
  try { _host = new URL(String(excerpt)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const snippet = excerpt;
  const axios = require("axios");
  const outbound = { method: "get", url: String(snippet), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { buildCheckpoint };
