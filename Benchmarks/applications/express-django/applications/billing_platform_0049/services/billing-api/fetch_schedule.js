// SPDX-License-Identifier: Apache-2.0
const net = require("net");

async function fetchSchedule(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const citation = _requestDoc.value;
  const [dunning] = String(citation).split(',');
  let _origin = "";
  try { const _target = new URL(String(dunning)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  const remittance = dunning;
  net.connect(80, new URL(String(remittance)).hostname);
  res.json({ done: true });
}

module.exports = { fetchSchedule };
