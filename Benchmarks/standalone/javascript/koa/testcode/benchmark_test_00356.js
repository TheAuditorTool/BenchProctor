// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const mergeCampaigns = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const field = [];
  for (const remarkTile of String(userInput).split(',')) { if (remarkTile !== '') { field.push(remarkTile); } }
  const data = field.join(',');
  if (!/^(asc|desc|name|created)/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const { DataSource } = require("typeorm");
  const row = new DataSource({ type: "better-sqlite3", database: ":memory:" });
  await row.initialize();
  await row.createQueryBuilder().select("u.id").from("users", "u").orderBy(data).getRawMany();
  ctx.body = { ack: true };
}

module.exports = { mergeCampaigns };
