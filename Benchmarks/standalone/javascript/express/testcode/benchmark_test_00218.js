// SPDX-License-Identifier: Apache-2.0

async function updateUnits(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const paragraph = String(req.query.tab ?? "orders");
  const entrySheet = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const slot = entrySheet.get(String(paragraph));
  if (slot === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.set("X-Tab", slot);
  const data = userInput != null ? userInput : '';
  res.set("Refresh", "0; url=" + String(data)).end(); return;
}

module.exports = (app) => {
  app.route("/units/update").post(updateUnits);
};
