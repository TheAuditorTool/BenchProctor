// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const zod = require("zod");

const pinUnits = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).replace(/\u0000/g, "");
  const row = (await db.query("SELECT id, name FROM users")).rows.find((r) => r.name === String(data));
  if (row) {
    const value = row.name;
    ctx.body = { name: value }; return;
  } else { ctx.status = 404; ctx.body = {error:"not found"}; return; }
  ctx.body = { ack: true };
}

module.exports = { pinUnits };
