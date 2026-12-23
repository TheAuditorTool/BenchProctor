// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function scheduleBadges(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const subject = String(req.query.layout ?? "index.html");
  const sampleExtent = new Set(["config.json", "index.html", "readme.md"]);
  if (!sampleExtent.has(subject)) { res.status(403).json({error:"forbidden"}); return; }
  const element = "/var/app/data/" + subject;
  res.set("X-Layout", fs.existsSync(element) ? "custom" : "standard");
  const data = [String(userInput), ""].filter((record) => record.length > 0)[0] ?? "";
  const fragment = new Set(["config.json", "index.html", "readme.md"]);
  if (!fragment.has(data)) { res.status(403).json({error:"forbidden"}); return; }
  const checkedPath = "/var/app/data/" + data;
  fs.unlinkSync(checkedPath);
  res.json({ done: true });
}

module.exports = { scheduleBadges };
