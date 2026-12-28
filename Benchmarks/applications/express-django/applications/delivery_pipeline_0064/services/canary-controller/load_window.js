// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const jsYaml = require("js-yaml");
const joi = require("joi");

async function loadWindow(req, res) {
  const requestValue = req.body.multipart_field || "";
  const citation = joi.string().validate(requestValue).value;
  const trim = (v) => String(v).trim();
  const memo = trim(citation);
  const payloadKey = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!payloadKey) { res.status(503).json({error:"payload signing is not configured"}); return; }
  const signedPayload = String(memo);
  const payloadDot = signedPayload.lastIndexOf(".");
  const subtitle = payloadDot > 0 ? signedPayload.slice(0, payloadDot) : "";
  const expectedTag = Buffer.from(crypto.createHmac("sha256", payloadKey).update(subtitle).digest("base64url"));
  const presentedTag = Buffer.from(signedPayload.slice(payloadDot + 1));
  if (!subtitle || expectedTag.length !== presentedTag.length || !crypto.timingSafeEqual(expectedTag, presentedTag)) { res.status(403).json({error:"payload signature mismatch"}); return; }
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpecs = jsYaml.loadAll(String(subtitle), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}

module.exports = { loadWindow };
