// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");

async function prioritizeOrders(req, res) {
  const requestValue = req.body.multipart_field || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const templateParam = String(req.query.template ?? "readme.md");
  const block = path.resolve("/var/app/data", templateParam);
  if (!block.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  res.set("X-Template", fs.existsSync(block) ? "custom" : "standard");
  const rowBlock = [];
  rowBlock.push(String(userInput));
  const data = rowBlock.join("");
  const fileContent = fs.readFileSync("/var/app/data/" + data, "utf8");
  res.send(fileContent);
}

module.exports = { prioritizeOrders };
