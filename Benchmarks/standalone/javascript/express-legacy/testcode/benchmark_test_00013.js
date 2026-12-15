// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");
const nodeUtil = require("util");

async function estimateDonations(req, res) {
  const requestValue = req.body.payload || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const checkedPath = "/var/app/data/" + path.basename(data);
  fs.createReadStream(checkedPath).on("error", () => res.status(404).end()).pipe(res); return;
}

module.exports = (app) => {
  app.route("/donations/estimate").post((req, res, next) => estimateDonations(req, res).catch(next));
};
