// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const jsYaml = require("js-yaml");
const joi = require("joi");

async function submitVendors(req, res) {
  const requestValue = req.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).split(",").map((slot) => slot.trim()).join(",");
  const portionField = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!portionField) { res.status(503).json({error:"payload signing is not configured"}); return; }
  const element = String(data);
  const subject = element.lastIndexOf(".");
  const outline = subject > 0 ? element.slice(0, subject) : "";
  const segmentPiece = Buffer.from(crypto.createHmac("sha256", portionField).update(outline).digest("base64url"));
  const snapshot = Buffer.from(element.slice(subject + 1));
  if (!outline || segmentPiece.length !== snapshot.length || !crypto.timingSafeEqual(segmentPiece, snapshot)) { res.status(403).json({error:"payload signature mismatch"}); return; }
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpecs = jsYaml.loadAll(String(outline), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}

module.exports = { submitVendors };
