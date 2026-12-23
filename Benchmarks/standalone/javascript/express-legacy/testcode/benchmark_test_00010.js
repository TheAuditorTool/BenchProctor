// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function notifyDevices(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const note = String(userInput);
  let data;
  switch (note.startsWith('{') ? 'json' : 'text') {
    case 'json': data = note.normalize('NFC'); break;
    default: data = note; break;
  }
  let _origin = "";
  try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^https?:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io)/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  await fetch(String(data), { redirect: "manual" });
  res.json({ done: true });
}

module.exports = { notifyDevices };
