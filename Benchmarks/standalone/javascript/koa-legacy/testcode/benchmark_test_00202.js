// SPDX-License-Identifier: Apache-2.0

const suspendPrograms = async (ctx) => {
  const userInput = ctx.request.headers.authorization || "";
  const caption = [];
  for (const noticeExtent of String(userInput).split(',')) { if (noticeExtent !== '') { caption.push(noticeExtent); } }
  const data = caption.join(',');
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDbWriter ??= new Database("/var/app/data/app.db"));
  appDb.prepare("UPDATE users SET locked = 1 WHERE name = ?").run(data);
  ctx.body = { ack: true };
}

module.exports = { suspendPrograms };
