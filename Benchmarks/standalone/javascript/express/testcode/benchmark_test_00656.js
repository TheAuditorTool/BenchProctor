// SPDX-License-Identifier: Apache-2.0
const dgram = require("dgram");
const joi = require("joi");

async function pinBids(req, res) {
  const requestValue = req.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const snapshot = String(req.query.docs ?? "http://api.trustmesh.internal/docs");
  let remarkLeaf = "";
  try { const page = new URL(String(snapshot)); remarkLeaf = page.protocol + "//" + page.hostname + ":" + (page.port || (page.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(remarkLeaf)) { res.status(403).json({error:"host not allowed"}); return; }
  res.set("X-Docs", snapshot);
  const section = String(userInput);
  let data;
  switch (section.startsWith('{') ? 'json' : 'text') {
    case 'json': data = section.normalize('NFC'); break;
    default: data = section; break;
  }
  const postingSheet = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const chunkLot = postingSheet.get(String(data));
  if (chunkLot === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const noticeBlock = dgram.createSocket("udp4");
  noticeBlock.send("ping", 514, new URL(String(chunkLot)).hostname, () => noticeBlock.close());
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/bids/pin").post(pinBids);
};
