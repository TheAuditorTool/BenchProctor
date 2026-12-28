// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");

async function batchCourses(req, res) {
  const requestValue = req.body?.item?.value || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = String(userInput).split(",").map((listingField) => listingField.trim()).join(",");
  const panelPage = JSON.parse(data);
  nodeSerialize.serialize(panelPage);
  res.json({ done: true });
}

module.exports = { batchCourses };
