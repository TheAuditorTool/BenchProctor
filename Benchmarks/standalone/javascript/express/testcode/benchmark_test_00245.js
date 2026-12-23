// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const jsYaml = require("js-yaml");
const joi = require("joi");

async function createFleets(req, res) {
  const requestValue = req.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const slot = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = slot;
  const outlineLot = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!outlineLot) { res.status(503).json({error:"payload signing is not configured"}); return; }
  const heading = String(data);
  const outline = heading.lastIndexOf(".");
  const snapshot = outline > 0 ? heading.slice(0, outline) : "";
  const sectionStack = Buffer.from(crypto.createHmac("sha256", outlineLot).update(snapshot).digest("base64url"));
  const quote = Buffer.from(heading.slice(outline + 1));
  if (!snapshot || sectionStack.length !== quote.length || !crypto.timingSafeEqual(sectionStack, quote)) { res.status(403).json({error:"payload signature mismatch"}); return; }
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpec = jsYaml.load(String(snapshot), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = { createFleets };
