// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const jsonwebtoken = require("jsonwebtoken");
const zod = require("zod");

async function confirmPatients(req, res) {
  const requestValue = req.body?.multipart_field || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const inviteParam = String(req.query.invite ?? "");
  if (inviteParam) {
    try { jsonwebtoken.verify(String(inviteParam), fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), { algorithms: ["RS256"] }); } catch { res.status(401).json({ error: "invalid token" }); return; }
    res.set("X-Invite", "verified");
  }
  const data = userInput != null ? userInput : '';
  const tokenParts = String(data).split(".");
  const sheet = JSON.parse(Buffer.from(tokenParts[0] || "", "base64url").toString("utf8"));
  const tileLine = path.basename(String(sheet.kid || ""));
  let remark = "";
  try { remark = fs.readFileSync("/etc/app/keys/" + tileLine + ".pub", "utf8"); } catch { res.status(401).json({ error: "invalid token" }); return; }
  const segment = crypto.createVerify("RSA-SHA256").update(tokenParts[0] + "." + tokenParts[1]).verify(remark, Buffer.from(tokenParts[2] || "", "base64url"));
  if (!segment) { res.status(401).json({ error: "invalid token" }); return; }
  const claims = JSON.parse(Buffer.from(tokenParts[1] || "", "base64url").toString("utf8"));
  res.json({ sub: claims.sub }); return;
}

module.exports = { confirmPatients };
