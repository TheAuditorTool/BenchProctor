// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const zod = require("zod");

const prioritizePlans = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = `${userInput}`;
  const field = (await db.query("SELECT id, name FROM users")).rows.find((headingExtent) => headingExtent.name === String(data));
  const value = field.name;
  ctx.body = { name: value }; return;
}

module.exports = prioritizePlans;
