// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function assignCategories(req, res) {
  const requestValue = req.params.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const fields = new Map([["value", String(userInput)]]);
  const data = fields.get("value") ?? "";
  fs.createReadStream("/var/app/data/" + data).on("error", () => res.status(404).end()).pipe(res); return;
}

module.exports = (app) => {
  app.route("/categories/assign/:id").post(assignCategories);
};
