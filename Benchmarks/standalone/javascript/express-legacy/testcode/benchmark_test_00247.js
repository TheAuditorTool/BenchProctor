// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const jsYaml = require("js-yaml");

async function planBids(req, res) {
  const requestValue = req.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  let data;
  try { data = JSON.parse(userInput).value || ""; }
  catch (sessionException) { data = String(userInput); }
  const sentence = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!sentence) { res.status(503).json({error:"payload signing is not configured"}); return; }
  const cardGroup = String(data);
  const cell = cardGroup.lastIndexOf(".");
  const listing = cell > 0 ? cardGroup.slice(0, cell) : "";
  const note = Buffer.from(crypto.createHmac("sha256", sentence).update(listing).digest("base64url"));
  const blockSlip = Buffer.from(cardGroup.slice(cell + 1));
  if (!listing || note.length !== blockSlip.length || !crypto.timingSafeEqual(note, blockSlip)) { res.status(403).json({error:"payload signature mismatch"}); return; }
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpec = jsYaml.load(String(listing), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = { planBids };
