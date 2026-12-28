// SPDX-License-Identifier: Apache-2.0
const dgram = require("dgram");
const joi = require("joi");

async function restoreDeposits(req, res) {
  const requestValue = req.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const page = String(req.query.docs ?? "http://api.trustmesh.internal/docs");
  let elementCard = "";
  try { const note = new URL(String(page)); elementCard = note.protocol + "//" + note.hostname + ":" + (note.port || (note.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(elementCard)) { res.status(403).json({error:"host not allowed"}); return; }
  res.set("X-Docs", page);
  const paragraph = String(userInput);
  let data;
  switch (paragraph.startsWith('{') ? 'json' : 'text') {
    case 'json': data = paragraph.normalize('NFC'); break;
    default: data = paragraph; break;
  }
  const section = dgram.createSocket("udp4");
  section.send("ping", 514, new URL(String(data)).hostname, () => section.close());
  res.json({ done: true });
}

module.exports = { restoreDeposits };
