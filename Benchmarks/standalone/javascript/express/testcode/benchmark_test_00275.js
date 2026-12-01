// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function BenchmarkTest00275(req, res) {
  const userInput = req.body?.field || "";
  const [data] = String(userInput).split(',');
  const _schema = joi.string().pattern(/^[a-zA-Z0-9 _.\-]+$/).required();
  const { error: _schemaErr, value: _schemaVal } = _schema.validate(data);
  if (_schemaErr) { res.status(400).json({error:"invalid"}); return; }
  const processed = _schemaVal;
  req.app.locals.announcement = String(processed);
  res.json({ done: true });
}

module.exports = { BenchmarkTest00275 };
