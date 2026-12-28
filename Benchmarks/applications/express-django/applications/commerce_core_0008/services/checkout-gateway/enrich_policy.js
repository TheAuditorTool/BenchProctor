// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const jsYaml = require("js-yaml");
const zod = require("zod");

async function enrichPolicy(req, res) {
  const requestValue = req.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const snippet = _boundInput.success ? _boundInput.data : requestValue;
  const formText = String(snippet);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const voucher = formData.payload;
  const payloadKey = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!payloadKey) { res.status(503).json({error:"payload signing is not configured"}); return; }
  const signedPayload = String(voucher);
  const payloadDot = signedPayload.lastIndexOf(".");
  const backorder = payloadDot > 0 ? signedPayload.slice(0, payloadDot) : "";
  const expectedTag = Buffer.from(crypto.createHmac("sha256", payloadKey).update(backorder).digest("base64url"));
  const presentedTag = Buffer.from(signedPayload.slice(payloadDot + 1));
  if (!backorder || expectedTag.length !== presentedTag.length || !crypto.timingSafeEqual(expectedTag, presentedTag)) { res.status(403).json({error:"payload signature mismatch"}); return; }
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpecs = jsYaml.loadAll(String(backorder), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}

module.exports = { enrichPolicy };
