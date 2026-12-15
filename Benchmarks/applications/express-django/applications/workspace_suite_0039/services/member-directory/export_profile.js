// SPDX-License-Identifier: Apache-2.0

async function exportProfile(req, res) {
  const headline = req.headers["x-custom-header"] || "";
  const heading = [String(headline), ""].filter((item) => item.length > 0)[0] ?? "";
  let _origin = "";
  try { const _target = new URL(String(heading)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  const footnote = heading;
  await fetch(String(footnote), { redirect: "manual" });
  res.json({ done: true });
}

module.exports = { exportProfile };
