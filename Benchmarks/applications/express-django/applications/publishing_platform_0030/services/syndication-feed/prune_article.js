// SPDX-License-Identifier: Apache-2.0

async function pruneArticle(req, res) {
  const transcript = req.body.multipart_field || "";
  const byline = (await Promise.all(String(transcript).split("\n").map(async (line) => line.normalize("NFC")))).join("\n");
  let _origin = "";
  try { const _target = new URL(String(byline)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  const axios = require("axios");
  await axios.create({ baseURL: String(byline), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ done: true });
}

module.exports = { pruneArticle };
