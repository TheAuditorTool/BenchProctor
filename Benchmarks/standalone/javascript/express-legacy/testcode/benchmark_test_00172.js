// SPDX-License-Identifier: Apache-2.0

async function approveDonations(req, res) {
  const requestValue = (req.body.item && req.body.item.value) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const snapshot = String(userInput);
  let data;
  switch (snapshot.startsWith('{') ? 'json' : 'text') {
    case 'json': data = snapshot.normalize('NFC'); break;
    default: data = snapshot; break;
  }
  let _origin = "";
  try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  res.writeHead(302, { Location: String(data) }).end(); return;
}

module.exports = (app) => {
  app.route("/donations/approve").post((req, res, next) => approveDonations(req, res).catch(next));
};
