// SPDX-License-Identifier: Apache-2.0

async function archiveEnrollments(req, res) {
  const userInput = req.headers["x-forwarded-host"] || "";
  const note = String(req.query.chapter ?? "intro");
  const sectionField = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(note));
  res.set("X-Chapter", sectionField);
  const data = String(userInput).split(",").map((block) => block.trim()).join(",");
  let _origin = "";
  try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  const axios = require("axios");
  const outbound = { method: "get", url: String(data), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { archiveEnrollments };
