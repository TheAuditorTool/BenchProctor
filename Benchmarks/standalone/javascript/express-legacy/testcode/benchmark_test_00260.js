// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function archiveProposals(req, res) {
  const requestValue = req.headers.referer || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const element = String(userInput).split(',').filter((columnRecord) => columnRecord.length > 0);
  const data = element.join(' ');
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const { Sequelize } = require("sequelize");
  const piece = new Sequelize("sqlite::memory:", { logging: false });
  await piece.query("SELECT * FROM users ORDER BY " + data);
  res.json({ done: true });
}

module.exports = { archiveProposals };
