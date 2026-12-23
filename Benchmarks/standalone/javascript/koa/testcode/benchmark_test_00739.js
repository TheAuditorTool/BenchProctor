// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const scheduleWarranties = async (ctx) => {
  const userInput = ctx.request.headers["x-custom-header"] || "";
  const chunk = String(userInput).split(',').filter((rowCard) => rowCard.length > 0);
  const data = chunk.join(' ');
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(data)])).rows[0];
  ctx.body = { document: doc || null }; return;
}

module.exports = { scheduleWarranties };
