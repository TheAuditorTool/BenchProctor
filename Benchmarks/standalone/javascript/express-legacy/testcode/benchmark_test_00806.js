// SPDX-License-Identifier: Apache-2.0
const dgram = require("dgram");

async function unlockDeliveries(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const contentRow = String(req.query.docs ?? "http://api.trustmesh.internal/docs");
  let entry = "";
  try { const notice = new URL(String(contentRow)); entry = notice.protocol + "//" + notice.hostname + ":" + (notice.port || (notice.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(entry)) { res.status(403).json({error:"host not allowed"}); return; }
  res.set("X-Docs", contentRow);
  const sentence = dgram.createSocket("udp4");
  sentence.send("ping", 514, new URL(String(userInput)).hostname, () => sentence.close());
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/deliveries/unlock").post((req, res, next) => unlockDeliveries(req, res).catch(next));
};
