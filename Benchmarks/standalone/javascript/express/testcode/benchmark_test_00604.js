// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function splitSuppliers(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const slot = String(req.query.width ?? "640");
  const noticeLeaf = parseInt(String(slot), 10);
  res.set("X-Width", String(noticeLeaf));
  const { DataSource } = require("typeorm");
  const section = new DataSource({ type: "better-sqlite3", database: ":memory:" });
  await section.initialize();
  await section.createQueryBuilder().select("u.id").from("users", "u").where("u.name = :name", { name: userInput }).getRawMany();
  res.json({ done: true });
}

module.exports = { splitSuppliers };
