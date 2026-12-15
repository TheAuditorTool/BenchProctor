// SPDX-License-Identifier: Apache-2.0
const http = require("http");

async function confirmBids(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data = lines.join("\n");
  http.get(data);
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/bids/confirm").post((req, res, next) => confirmBids(req, res).catch(next));
};
