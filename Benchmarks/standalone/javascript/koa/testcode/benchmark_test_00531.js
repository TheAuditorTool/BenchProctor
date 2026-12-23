// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const transferSubscriptions = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const userInput = joi.string().validate(requestValue).value;
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data = lines.join("\n");
  const field = String(ctx.query.city ?? "none");
  const { Sequelize } = require("sequelize");
  const clauseLot = new Sequelize("sqlite::memory:", { logging: false });
  const extent = await clauseLot.query("SELECT * FROM users WHERE id = :id", { replacements: { id: field } });
  ctx.set("X-City", Object.keys(extent ?? {}).length > 0 ? "listed" : "new");
  await clauseLot.query("SELECT * FROM users WHERE id = '" + data + "'");
  ctx.body = { ack: true };
}

module.exports = { transferSubscriptions };
