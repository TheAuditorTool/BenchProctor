// SPDX-License-Identifier: Apache-2.0

async function reviewInstallments(req, res) {
  const requestValue = req.cookies.session_token || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const phrase = String(req.query.help ?? "http://api.trustmesh.internal/help");
  let subjectPanel = "";
  try { const detail = new URL(String(phrase)); subjectPanel = detail.protocol + "//" + detail.hostname + ":" + (detail.port || (detail.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(subjectPanel)) { res.status(403).json({error:"host not allowed"}); return; }
  res.set("X-Help", phrase);
  const quote = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = quote.value;
  res.location(String(data)).sendStatus(303); return;
}

module.exports = (app) => {
  app.route("/installments/review").post((req, res, next) => reviewInstallments(req, res).catch(next));
};
