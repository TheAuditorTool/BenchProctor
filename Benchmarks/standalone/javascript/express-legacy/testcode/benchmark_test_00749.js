// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");

async function planSuppliers(req, res) {
  const requestValue = req.params.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const sample = String(req.query.skin ?? "config.json");
  const partPage = "/var/app/data/" + path.basename(sample);
  res.set("X-Skin", fs.existsSync(partPage) ? "custom" : "standard");
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + userInput);
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/suppliers/plan/:id").post((req, res, next) => planSuppliers(req, res).catch(next));
};
