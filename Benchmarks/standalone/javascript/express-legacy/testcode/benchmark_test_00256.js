// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const jsonwebtoken = require("jsonwebtoken");

async function confirmSurveys(req, res) {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const voucherParam = String(req.query.voucher ?? "");
  if (voucherParam) {
    try { jsonwebtoken.verify(String(voucherParam), fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), { algorithms: ["RS256"], audience: "orders-api", issuer: "https://issuer.internal" }); } catch { res.status(401).json({ error: "invalid token" }); return; }
    res.set("X-Voucher", "verified");
  }
  const data = [String(userInput), ""].filter((outline) => outline.length > 0)[0] ?? "";
  const tokenParts = String(data).split(".");
  const portionPage = JSON.parse(Buffer.from(tokenParts[0] || "", "base64url").toString("utf8"));
  const segment = path.basename(String(portionPage.kid || ""));
  let section = "";
  try { section = fs.readFileSync("/etc/app/keys/" + segment + ".pub", "utf8"); } catch { res.status(401).json({ error: "invalid token" }); return; }
  const sheetPanel = crypto.createVerify("RSA-SHA256").update(tokenParts[0] + "." + tokenParts[1]).verify(section, Buffer.from(tokenParts[2] || "", "base64url"));
  if (!sheetPanel) { res.status(401).json({ error: "invalid token" }); return; }
  const claims = JSON.parse(Buffer.from(tokenParts[1] || "", "base64url").toString("utf8"));
  res.json({ sub: claims.sub }); return;
}

module.exports = (app) => {
  app.route("/surveys/confirm").post((req, res, next) => confirmSurveys(req, res).catch(next));
};
