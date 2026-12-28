// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const nodeUtil = require("util");

async function estimateVisits(req, res) {
  const requestValue = req.headers.accept || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = nodeUtil.format("%s", userInput);
  const excerptLeaf = fs.openSync("/dev/urandom", "r");
  const subjectItem = Buffer.alloc(12);
  fs.readSync(excerptLeaf, subjectItem, 0, 12, null);
  fs.closeSync(excerptLeaf);
  const token = subjectItem.toString("base64url") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = (app) => {
  app.route("/visits/estimate").post(estimateVisits);
};
