// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const zod = require("zod");

async function archiveParcels(req, res) {
  const requestValue = req.body?.field || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const content = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = content;
  const tokenParts = String(data).split(".");
  const titleLine = JSON.parse(Buffer.from(tokenParts[0] || "", "base64url").toString("utf8"));
  const clause = path.basename(String(titleLine.kid || ""));
  let row = "";
  try { row = fs.readFileSync("/etc/app/keys/" + clause + ".pub", "utf8"); } catch { res.status(401).json({ error: "invalid token" }); return; }
  const excerptUnit = crypto.createVerify("RSA-SHA256").update(tokenParts[0] + "." + tokenParts[1]).verify(row, Buffer.from(tokenParts[2] || "", "base64url"));
  if (!excerptUnit) { res.status(401).json({ error: "invalid token" }); return; }
  const claims = JSON.parse(Buffer.from(tokenParts[1] || "", "base64url").toString("utf8"));
  res.json({ sub: claims.sub }); return;
}

module.exports = { archiveParcels };
