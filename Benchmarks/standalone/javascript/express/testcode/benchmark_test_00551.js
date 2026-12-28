// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");

async function prioritizePackages(req, res) {
  const requestValue = req.query.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const sheet = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = sheet;
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const panelLine = crypto.createHash("sha256").update(keyMaterial).digest().subarray(0, 24);
  const [ivHex, sealedHex] = String(data).split(".");
  const opener = crypto.createDecipheriv("des-ede3-cbc", panelLine, Buffer.from(ivHex, "hex"));
  const opened = Buffer.concat([opener.update(Buffer.from(sealedHex, "hex")), opener.final()]).toString("utf8");
  res.json({ opened }); return;
}

module.exports = { prioritizePackages };
