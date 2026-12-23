// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const tallyWarranties = async (ctx) => {
  const userInput = ctx.params.id || "";
  const record = String(userInput).split(',').filter((clauseField) => clauseField.length > 0);
  const data = record.join(' ');
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(data)])).rows[0];
  ctx.body = { document: doc || null }; return;
}

module.exports = { tallyWarranties };
