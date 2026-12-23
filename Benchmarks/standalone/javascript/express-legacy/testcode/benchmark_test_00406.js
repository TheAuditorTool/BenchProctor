// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const jsYaml = require("js-yaml");
const joi = require("joi");

async function assignDispatches(req, res) {
  const requestValue = req.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = [String(userInput), ""].filter((fragmentEntry) => fragmentEntry.length > 0)[0] ?? "";
  const extent = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!extent) { res.status(503).json({error:"payload signing is not configured"}); return; }
  const sentence = String(data);
  const column = sentence.lastIndexOf(".");
  const snapshotLeaf = column > 0 ? sentence.slice(0, column) : "";
  const note = Buffer.from(crypto.createHmac("sha256", extent).update(snapshotLeaf).digest("base64url"));
  const listing = Buffer.from(sentence.slice(column + 1));
  if (!snapshotLeaf || note.length !== listing.length || !crypto.timingSafeEqual(note, listing)) { res.status(403).json({error:"payload signature mismatch"}); return; }
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpecs = jsYaml.loadAll(String(snapshotLeaf), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}

module.exports = (app) => {
  app.route("/dispatches/assign").post((req, res, next) => assignDispatches(req, res).catch(next));
};
