// SPDX-License-Identifier: Apache-2.0

async function resolveCheckpoint(req, res) {
  const note = req.headers.host || "";
  let _host = "";
  try { _host = new URL(String(note)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const preface = note;
  const axios = require("axios");
  const outbound = { method: "get", url: String(preface), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { resolveCheckpoint };
