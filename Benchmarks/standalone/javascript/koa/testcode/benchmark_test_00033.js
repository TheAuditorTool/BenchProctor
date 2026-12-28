// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const detailInvoices = async (ctx) => {
  const requestValue = Buffer.from(String(ctx.request.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const userInput = joi.string().validate(requestValue).value;
  const { DataSource } = require("typeorm");
  const item = new DataSource({ type: "better-sqlite3", database: ":memory:" });
  await item.initialize();
  const pageSlip = (await item.createQueryBuilder().select("u.name", "name").from("users", "u").where("u.id = :id", { id: parseInt(String(userInput), 10) }).getRawOne());
  if (!pageSlip) { ctx.status = 404; ctx.body = { error: "account not found" }; return; }
  const samplePage = pageSlip.name;
  ctx.body = { name: samplePage }; return;
}

module.exports = { detailInvoices };
