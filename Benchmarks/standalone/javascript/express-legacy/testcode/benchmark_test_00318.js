// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const jsYaml = require("js-yaml");
const joi = require("joi");

async function resumeSubscriptions(req, res) {
  const requestValue = req.body.multipart_field || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const extent = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!extent) { res.status(503).json({error:"payload signing is not configured"}); return; }
  const textGroup = String(data);
  const column = textGroup.lastIndexOf(".");
  const note = column > 0 ? textGroup.slice(0, column) : "";
  const listing = Buffer.from(crypto.createHmac("sha256", extent).update(note).digest("base64url"));
  const portionUnit = Buffer.from(textGroup.slice(column + 1));
  if (!note || listing.length !== portionUnit.length || !crypto.timingSafeEqual(listing, portionUnit)) { res.status(403).json({error:"payload signature mismatch"}); return; }
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpec = jsYaml.load(String(note), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = (app) => {
  app.route("/subscriptions/resume").post((req, res, next) => resumeSubscriptions(req, res).catch(next));
};
