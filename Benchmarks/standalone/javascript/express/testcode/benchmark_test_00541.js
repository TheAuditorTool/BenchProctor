// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function suspendBids(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const userInput = joi.string().validate(requestValue).value;
  const summary = String(req.query.orderBy ?? "created");
  if (!/^(asc|desc|name|created)$/.test(String(summary))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order-By", summary);
  const clauseBatch = String(userInput);
  const outline = [];
  let column = 0;
  while (column < clauseBatch.length) { outline.push(clauseBatch.slice(column, column + 4096)); column += 4096; }
  const data = outline.join('');
  req.app.locals.announcement = String(data);
  res.json({ done: true });
}

module.exports = suspendBids;
