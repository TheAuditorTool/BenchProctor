// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const jsYaml = require("js-yaml");
const joi = require("joi");

async function exportHeader(req, res) {
  const requestValue = req.headers.origin || "";
  const remark = joi.string().validate(requestValue).value;
  const parts = [];
  for (const token of String(remark).split(',')) { if (token !== '') { parts.push(token); } }
  const rendition = parts.join(',');
  const payloadKey = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!payloadKey) { res.status(503).json({error:"payload signing is not configured"}); return; }
  const signedPayload = String(rendition);
  const payloadDot = signedPayload.lastIndexOf(".");
  const montage = payloadDot > 0 ? signedPayload.slice(0, payloadDot) : "";
  const expectedTag = Buffer.from(crypto.createHmac("sha256", payloadKey).update(montage).digest("base64url"));
  const presentedTag = Buffer.from(signedPayload.slice(payloadDot + 1));
  if (!montage || expectedTag.length !== presentedTag.length || !crypto.timingSafeEqual(expectedTag, presentedTag)) { res.status(403).json({error:"payload signature mismatch"}); return; }
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpecs = jsYaml.loadAll(String(montage), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}

module.exports = { exportHeader };
