// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const jsYaml = require("js-yaml");

async function restoreReviews(req, res) {
  const userInput = req.cookies.session_token || "";
  const data = `${userInput}`;
  const summary = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!summary) { res.status(503).json({error:"payload signing is not configured"}); return; }
  const fieldPage = String(data);
  const panel = fieldPage.lastIndexOf(".");
  const itemField = panel > 0 ? fieldPage.slice(0, panel) : "";
  const excerptCard = Buffer.from(crypto.createHmac("sha256", summary).update(itemField).digest("base64url"));
  const sampleExtent = Buffer.from(fieldPage.slice(panel + 1));
  if (!itemField || excerptCard.length !== sampleExtent.length || !crypto.timingSafeEqual(excerptCard, sampleExtent)) { res.status(403).json({error:"payload signature mismatch"}); return; }
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpecs = jsYaml.loadAll(String(itemField), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}

module.exports = restoreReviews;
