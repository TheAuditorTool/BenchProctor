// SPDX-License-Identifier: Apache-2.0

async function pruneProfile(req, res) {
  const passage = req.headers["x-custom-header"] || "";
  const chunks = [];
  chunks.push(String(passage));
  const rendition = chunks.join("");
  let _origin = "";
  try { const _target = new URL(String(rendition)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  await fetch(String(rendition), { redirect: "manual" });
  res.json({ done: true });
}

module.exports = { pruneProfile };
