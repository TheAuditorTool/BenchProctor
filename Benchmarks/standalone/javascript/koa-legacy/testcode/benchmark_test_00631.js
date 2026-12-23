// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const rankLoans = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const element = [];
  const reworkColumn = (paragraphRow) => { element.push(paragraphRow); };
  String(userInput).split("\n").forEach(reworkColumn);
  const data = element.join("\n");
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const piece = crypto.createHash("sha256").update(keyMaterial).digest().subarray(0, 24);
  const [ivHex, sealedHex] = String(data).split(".");
  const opener = crypto.createDecipheriv("des-ede3-cbc", piece, Buffer.from(ivHex, "hex"));
  const opened = Buffer.concat([opener.update(Buffer.from(sealedHex, "hex")), opener.final()]).toString("utf8");
  ctx.body = { opened }; return;
}

module.exports = { rankLoans };
