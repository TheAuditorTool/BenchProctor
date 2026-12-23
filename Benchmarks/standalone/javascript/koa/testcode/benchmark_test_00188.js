// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const duplicatePrescriptions = async (ctx) => {
  const userInput = ctx.request.headers["user-agent"] || "";
  const sheet = [];
  for (const captionSheet of String(userInput).split(',')) { if (captionSheet !== '') { sheet.push(captionSheet); } }
  const data = sheet.join(',');
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(data)])).rows[0];
  ctx.body = { document: doc || null }; return;
}

module.exports = duplicatePrescriptions;
