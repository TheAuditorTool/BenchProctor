// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const jsYaml = require("js-yaml");

async function closeBalances(req, res) {
  const userInput = req.body || "";
  const data = userInput != null ? userInput : '';
  const titleTile = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!titleTile) { res.status(503).json({error:"payload signing is not configured"}); return; }
  const captionSlip = String(data);
  const quoteTile = captionSlip.lastIndexOf(".");
  const partLeaf = quoteTile > 0 ? captionSlip.slice(0, quoteTile) : "";
  const columnRecord = Buffer.from(crypto.createHmac("sha256", titleTile).update(partLeaf).digest("base64url"));
  const captionTile = Buffer.from(captionSlip.slice(quoteTile + 1));
  if (!partLeaf || columnRecord.length !== captionTile.length || !crypto.timingSafeEqual(columnRecord, captionTile)) { res.status(403).json({error:"payload signature mismatch"}); return; }
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpec = jsYaml.load(String(partLeaf), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = { closeBalances };
