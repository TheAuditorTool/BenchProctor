// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function notifyTeams(req, res) {
  const userInput = req.body || "";
  const pageParam = String(req.query.page ?? "1");
  const _pageSchema = joi.string().pattern(/^[0-9]{1,4}$/).required();
  const { error: _pageError, value: _pageValue } = _pageSchema.validate(pageParam);
  if (_pageError) { res.status(400).json({ error: "invalid page" }); return; }
  const pageNumber = _pageValue;
  res.set("X-Page", pageNumber);
  const received = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = received;
  const _schema = joi.string().pattern(/^[a-zA-Z0-9 _.\-]+$/).required();
  const { error: _schemaErr, value: _schemaVal } = _schema.validate(data);
  if (_schemaErr) { res.status(400).json({error:"invalid"}); return; }
  const processed = _schemaVal;
  req.app.set("announcement", String(processed));
  res.json({ done: true });
}

module.exports = { notifyTeams };
