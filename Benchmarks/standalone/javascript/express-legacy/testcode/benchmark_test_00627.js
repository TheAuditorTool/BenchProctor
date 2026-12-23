// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");

async function archiveTickets(req, res) {
  const requestValue = req.body.multipart_field || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const templateParam = String(req.query.template ?? "readme.md");
  const element = path.resolve("/var/app/data", templateParam);
  if (!element.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  res.set("X-Template", fs.existsSync(element) ? "custom" : "standard");
  const topicField = [];
  topicField.push(String(userInput));
  const data = topicField.join("");
  const subject = path.resolve("/var/app/data", data);
  if (!subject.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const fileContent = fs.readFileSync(subject, "utf8");
  res.send(fileContent);
}

module.exports = { archiveTickets };
