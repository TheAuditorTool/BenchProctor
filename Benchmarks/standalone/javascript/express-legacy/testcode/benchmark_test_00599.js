// SPDX-License-Identifier: Apache-2.0

async function archiveAssets(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const _raw = userInput;
  const data = (_raw && _raw.length > 0) ? _raw : 'default';
  const { DataSource } = require("typeorm");
  const _dataSource = new DataSource({ type: "better-sqlite3", database: ":memory:" });
  await _dataSource.initialize();
  await _dataSource.query(..._dataSource.driver.escapeQueryWithParameters("SELECT * FROM users WHERE id = :id", { id: data }, {}));
  res.json({ done: true });
}

module.exports = { archiveAssets };
