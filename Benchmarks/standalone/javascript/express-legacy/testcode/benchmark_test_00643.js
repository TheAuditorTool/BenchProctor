// SPDX-License-Identifier: Apache-2.0
const dgram = require("dgram");

async function pinLeads(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const tile = String(req.query.docs ?? "http://api.trustmesh.internal/docs");
  let titleColumn = "";
  try { const sentence = new URL(String(tile)); titleColumn = sentence.protocol + "//" + sentence.hostname + ":" + (sentence.port || (sentence.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(titleColumn)) { res.status(403).json({error:"host not allowed"}); return; }
  res.set("X-Docs", tile);
  let _origin = "";
  try { const _target = new URL(String(userInput)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  const draftLot = dgram.createSocket("udp4");
  draftLot.send("ping", 514, new URL(String(userInput)).hostname, () => draftLot.close());
  res.json({ done: true });
}

module.exports = pinLeads;
