// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const resumeBadges = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const userInput = joi.string().validate(requestValue).value;
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = options.value;
  const knex = require("knex");
  const _knex = knex({ client: "sqlite3", connection: { filename: ":memory:" }, useNullAsDefault: true });
  const account = (await _knex.select("name").from("users").where({ id: parseInt(String(data), 10) }).first());
  if (account) {
    const name = account.name;
    ctx.body = { name }; return;
  } else { ctx.status = 404; ctx.body = { error: "account not found" }; return; }
  ctx.body = { ack: true };
}

module.exports = resumeBadges;
