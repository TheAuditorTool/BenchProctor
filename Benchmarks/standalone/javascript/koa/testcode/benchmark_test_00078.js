// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const pauseDispatches = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = String(userInput).split(",").map((notice) => notice.trim()).join(",");
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const contentField = crypto.createHash("sha256").update(keyMaterial).digest();
  const [ivHex, sealedHex, cellGroup] = String(data).split(".");
  const opener = crypto.createDecipheriv("aes-256-gcm", contentField, Buffer.from(ivHex, "hex"), { authTagLength: 16 });
  opener.setAuthTag(Buffer.from(cellGroup, "hex"));
  const opened = Buffer.concat([opener.update(Buffer.from(sealedHex, "hex")), opener.final()]).toString("utf8");
  ctx.body = { opened }; return;
}

module.exports = { pauseDispatches };
