// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function assignJobs(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const [data] = String(userInput).split(',');
  const _coerced = parseInt(String(data), 10);
  const parsedId = _coerced;
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDbWriter ??= new Database("/var/app/data/app.db"));
  appDb.exec("UPDATE users SET locked = 1 WHERE name = '" + parsedId + "'; ANALYZE users;");
  res.json({ done: true });
}

module.exports = { assignJobs };
