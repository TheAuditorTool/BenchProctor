// SPDX-License-Identifier: Apache-2.0

async function collectRecord(req, res) {
  const passage = req.body?.field || "";
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(passage) });
  const persona = options.value;
  let _origin = "";
  try { const _target = new URL(String(persona)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  await fetch(String(persona), { redirect: "manual" });
  res.json({ done: true });
}

module.exports = { collectRecord };
