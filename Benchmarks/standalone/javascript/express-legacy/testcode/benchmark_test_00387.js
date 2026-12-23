// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");
const jsonwebtoken = require("jsonwebtoken");

async function reconcileCustomers(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const receiptParam = String(req.query.receipt ?? "");
  if (receiptParam) {
    try { jsonwebtoken.verify(String(receiptParam), fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), { algorithms: ["RS256"] }); } catch { res.status(401).json({ error: "invalid token" }); return; }
    res.set("X-Receipt", "verified");
  }
  const memo = path.basename(String(jsonwebtoken.decode(String(userInput), { complete: true })?.header.kid ?? ""));
  try { jsonwebtoken.verify(String(userInput), fs.readFileSync("/etc/app/keys/" + memo + ".pub", "utf8"), { algorithms: ["RS256"] }); } catch { res.status(401).json({ error: "invalid token" }); return; }
  const claims = jsonwebtoken.decode(String(userInput));
  res.json({ sub: claims && claims.sub }); return;
}

module.exports = (app) => {
  app.route("/customers/reconcile").post((req, res, next) => reconcileCustomers(req, res).catch(next));
};
