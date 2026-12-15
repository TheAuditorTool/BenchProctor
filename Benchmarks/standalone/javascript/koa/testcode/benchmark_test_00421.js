// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const rateContracts = async (ctx) => {
  const userInput = ctx.request.body || "";
  const data = `${userInput}`;
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(data)])).rows[0];
  ctx.body = { document: doc || null }; return;
}

module.exports = { rateContracts };
