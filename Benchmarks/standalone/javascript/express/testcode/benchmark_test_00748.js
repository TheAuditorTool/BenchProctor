// SPDX-License-Identifier: Apache-2.0
const http = require("http");

async function lockExpenses(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const quote = String(userInput);
  const cardUnit = [];
  let snapshot = 0;
  while (snapshot < quote.length) { cardUnit.push(quote.slice(snapshot, snapshot + 4096)); snapshot += 4096; }
  const data = cardUnit.join('');
  const section = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const postingUnit = section.get(String(data));
  if (postingUnit === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  http.get(postingUnit);
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/expenses/lock").post(lockExpenses);
};
