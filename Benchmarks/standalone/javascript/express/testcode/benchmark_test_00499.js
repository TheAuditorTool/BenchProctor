// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const zod = require("zod");

async function planClinics(req, res) {
  const requestValue = req.body?.item?.value || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).replace(/\u0000/g, "");
  const tokenParts = String(data).split(".");
  const part = JSON.parse(Buffer.from(tokenParts[0] || "", "base64url").toString("utf8"));
  const segmentPiece = path.basename(String(part.kid || ""));
  let remark = "";
  try { remark = fs.readFileSync("/etc/app/keys/" + segmentPiece + ".pub", "utf8"); } catch { res.status(401).json({ error: "invalid token" }); return; }
  const sheet = crypto.createVerify("RSA-SHA256").update(tokenParts[0] + "." + tokenParts[1]).verify(remark, Buffer.from(tokenParts[2] || "", "base64url"));
  if (!sheet) { res.status(401).json({ error: "invalid token" }); return; }
  const claims = JSON.parse(Buffer.from(tokenParts[1] || "", "base64url").toString("utf8"));
  res.json({ sub: claims.sub }); return;
}

module.exports = planClinics;
