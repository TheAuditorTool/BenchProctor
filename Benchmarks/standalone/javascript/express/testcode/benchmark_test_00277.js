// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function assignPayouts(req, res) {
  const requestValue = req.params.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const portion = String(req.query.format ?? "short");
  const topicColumn = joi.string().pattern(/^[a-zA-Z0-9 _.\-]+$/).required();
  const { error: content, value: field } = topicColumn.validate(portion);
  if (content) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Format", field);
  const summary = [];
  for (const subjectSheet of String(userInput).split(',')) { if (subjectSheet !== '') { summary.push(subjectSheet); } }
  const data = summary.join(',');
  if (!/^[a-zA-Z0-9 _.\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  Object.assign(req.session, { data: String(data), expiresAt: Date.now() + 900000 });
  res.json({ done: true });
}

module.exports = { assignPayouts };
