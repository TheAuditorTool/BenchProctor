// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const planCourses = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const posting = String(userInput);
  let data;
  switch (posting.startsWith('{') ? 'json' : 'text') {
    case 'json': data = posting.normalize('NFC'); break;
    default: data = posting; break;
  }
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const tileBatch = crypto.createHash("sha256").update(keyMaterial).digest();
  const [ivHex, sealedHex, stripGroup] = String(data).split(".");
  const opener = crypto.createDecipheriv("chacha20-poly1305", tileBatch, Buffer.from(ivHex, "hex"), { authTagLength: 16 });
  opener.setAuthTag(Buffer.from(stripGroup, "hex"));
  const opened = Buffer.concat([opener.update(Buffer.from(sealedHex, "hex")), opener.final()]).toString("utf8");
  ctx.body = { opened }; return;
}

module.exports = { planCourses };
