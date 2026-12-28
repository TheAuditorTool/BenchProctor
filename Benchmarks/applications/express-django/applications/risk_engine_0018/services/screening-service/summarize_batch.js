// SPDX-License-Identifier: Apache-2.0

async function summarizeBatch(req, res) {
  const remark = req.body?.multipart_field || "";
  const grievance = await Promise.all(String(remark).split("\n").map(async (line) => line.normalize("NFC"))).then((lines) => lines.join("\n").replace(/^\uFEFF/, ""));
  let _origin = "";
  try { const _target = new URL(String(grievance)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  const axios = require("axios");
  await axios.head(String(grievance), { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { summarizeBatch };
