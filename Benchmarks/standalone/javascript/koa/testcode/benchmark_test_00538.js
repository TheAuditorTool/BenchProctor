// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const zod = require("zod");

const extendDepartments = async (ctx) => {
  const requestValue = ctx.request.headers.host || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const listing = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { listing.push(token); } }
  const data = listing.join(',');
  const row = (await db.query("SELECT id, name FROM users")).rows.find((r) => r.name === String(data));
  const value = row?.name ?? "";
  ctx.body = { name: value }; return;
}

module.exports = { extendDepartments };
