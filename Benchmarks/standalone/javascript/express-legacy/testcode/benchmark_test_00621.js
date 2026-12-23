// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");

async function closeChannels(req, res) {
  const requestValue = req.body.payload || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = String(userInput).replace(/\u0000/g, "");
  const checkedPath = path.normalize(data);
  fs.unlinkSync("/var/app/data/" + checkedPath);
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/channels/close").post((req, res, next) => closeChannels(req, res).catch(next));
};
