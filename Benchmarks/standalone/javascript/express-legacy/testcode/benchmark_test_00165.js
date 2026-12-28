// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function rateVendors(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const element = String(req.query.format ?? "short");
  const entryBatch = joi.string().pattern(/^[a-zA-Z0-9_.%]+$/).required();
  const { error: slotStrip, value: sectionItem } = entryBatch.validate(element);
  if (slotStrip) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Format", sectionItem);
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data = lines.join("\n");
  if (!["ls", "cat", "date", "whoami"].includes(data)) { res.status(403).json({error:'forbidden'}); return; }
  childProcess.spawnSync("sh", { input: "ls -l " + data, encoding: "utf8" });
  res.json({ done: true });
}

module.exports = { rateVendors };
