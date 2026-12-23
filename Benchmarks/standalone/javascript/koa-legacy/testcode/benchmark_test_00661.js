// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const zod = require("zod");

const reserveTrainings = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const summary = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { summary.push(token); } }
  const data = summary.join(',');
  const row = (await db.query("SELECT id, name FROM users")).rows.find((r) => r.name === String(data));
  const value = row.name;
  ctx.body = { name: value }; return;
}

module.exports = reserveTrainings;
