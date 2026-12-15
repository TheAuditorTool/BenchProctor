// SPDX-License-Identifier: Apache-2.0

async function collectThreshold(req, res) {
  const requestValue = req.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const remark = _requestDoc.value;
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(remark).split("\n").forEach(collect);
  const headline = lines.join("\n");
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: headline });
  res.send(page);
}

module.exports = { collectThreshold };
