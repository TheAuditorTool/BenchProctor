// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const jsYaml = require("js-yaml");
const joi = require("joi");

async function fetchPolicy(req, res) {
  const requestValue = req.headers.origin || "";
  const subject = joi.string().validate(requestValue).value;
  function normalize(value) { return String(value).normalize("NFC"); }
  const persona = normalize(subject);
  const payloadKey = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!payloadKey) { res.status(503).json({error:"payload signing is not configured"}); return; }
  const signedPayload = String(persona);
  const payloadDot = signedPayload.lastIndexOf(".");
  const handshake = payloadDot > 0 ? signedPayload.slice(0, payloadDot) : "";
  const expectedTag = Buffer.from(crypto.createHmac("sha256", payloadKey).update(handshake).digest("base64url"));
  const presentedTag = Buffer.from(signedPayload.slice(payloadDot + 1));
  if (!handshake || expectedTag.length !== presentedTag.length || !crypto.timingSafeEqual(expectedTag, presentedTag)) { res.status(403).json({error:"payload signature mismatch"}); return; }
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpec = jsYaml.load(String(handshake), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = { fetchPolicy };
