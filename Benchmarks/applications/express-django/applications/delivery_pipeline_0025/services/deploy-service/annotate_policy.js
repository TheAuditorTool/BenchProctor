// SPDX-License-Identifier: Apache-2.0

async function annotatePolicy(req, res) {
  const note = (await require("./shared").mq.receive("app-events"));
  const parts = [];
  for (const token of String(note).split(',')) { parts.push(token); }
  const footnote = parts.join(',');
  let _host = "";
  try { _host = new URL(String(footnote)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const preface = footnote;
  const axios = require("axios");
  const outbound = { method: "get", url: String(preface), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { annotatePolicy };
