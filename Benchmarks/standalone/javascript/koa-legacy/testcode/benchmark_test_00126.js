// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const zod = require("zod");

const reassignLoans = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const outline = String(userInput);
  const memoPiece = [];
  let notice = 0;
  while (notice < outline.length) { memoPiece.push(outline.slice(notice, notice + 4096)); notice += 4096; }
  const data = memoPiece.join('');
  const row = (await db.query("SELECT id, name FROM users")).rows.find((r) => r.name === String(data));
  if (!row) { ctx.status = 404; ctx.body = {error:"not found"}; return; }
  const value = row.name;
  ctx.body = { name: value }; return;
}

module.exports = { reassignLoans };
