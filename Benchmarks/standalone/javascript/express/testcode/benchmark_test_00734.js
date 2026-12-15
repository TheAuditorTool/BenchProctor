// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function unlockListings(req, res) {
  const requestValue = req.body?.multipart_field || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  fs.unlinkSync("/var/app/data/" + data);
  res.json({ done: true });
}

module.exports = { unlockListings };
