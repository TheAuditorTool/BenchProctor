// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const updatePackages = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const outline = String(userInput).split(',').filter((summaryStrip) => summaryStrip.length > 0);
  const data = outline.join(' ');
  const knex = require("knex");
  const summary = knex({ client: "sqlite3", connection: { filename: ":memory:" }, useNullAsDefault: true });
  const notice = (await summary.select("name").from("users").where({ id: parseInt(String(data), 10) }).first());
  if (!notice) { ctx.status = 404; ctx.body = { error: "account not found" }; return; }
  const name = notice.name;
  ctx.body = { name }; return;
}

module.exports = { updatePackages };
