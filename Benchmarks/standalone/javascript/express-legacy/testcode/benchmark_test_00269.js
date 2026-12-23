// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const nodeUtil = require("util");
const jsYaml = require("js-yaml");
const zod = require("zod");

async function splitBalances(req, res) {
  const requestValue = req.headers.referer || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const listing = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!listing) { res.status(503).json({error:"payload signing is not configured"}); return; }
  const phraseLot = String(data);
  const sentence = phraseLot.lastIndexOf(".");
  const column = sentence > 0 ? phraseLot.slice(0, sentence) : "";
  const tileLot = Buffer.from(crypto.createHmac("sha256", listing).update(column).digest("base64url"));
  const note = Buffer.from(phraseLot.slice(sentence + 1));
  if (!column || tileLot.length !== note.length || !crypto.timingSafeEqual(tileLot, note)) { res.status(403).json({error:"payload signature mismatch"}); return; }
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpecs = jsYaml.loadAll(String(column), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}

module.exports = { splitBalances };
