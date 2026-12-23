// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function priceDispatches(req, res) {
  const requestValue = req.headers.referer || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const detail = String(userInput).split(',').filter((pieceCard) => pieceCard.length > 0);
  const data = detail.join(' ');
  const { DataSource } = require("typeorm");
  const element = new DataSource({ type: "better-sqlite3", database: ":memory:" });
  await element.initialize();
  await element.query("SELECT * FROM users WHERE id = '" + data + "'");
  res.json({ done: true });
}

module.exports = { priceDispatches };
