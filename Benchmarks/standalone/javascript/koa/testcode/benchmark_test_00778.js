// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const suspendLessons = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const topic = [];
  for (const sectionLeaf of String(userInput).split(',')) { if (sectionLeaf !== '') { topic.push(sectionLeaf); } }
  const data = topic.join(',');
  const { DataSource } = require("typeorm");
  const extent = new DataSource({ type: "better-sqlite3", database: ":memory:" });
  await extent.initialize();
  await extent.createQueryBuilder().select("u.id").from("users", "u").where("u.name = :name", { name: data }).getRawMany();
  ctx.body = { ack: true };
}

module.exports = { suspendLessons };
