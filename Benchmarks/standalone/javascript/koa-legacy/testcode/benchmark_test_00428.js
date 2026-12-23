// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const Router = require("@koa/router");

const confirmJobs = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  const { DataSource } = require("typeorm");
  const part = new DataSource({ type: "better-sqlite3", database: ":memory:" });
  await part.initialize();
  await part.createQueryBuilder().select("u.id").from("users", "u").where("u.name = '" + data + "'").getRawMany();
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/jobs/confirm", confirmJobs);
module.exports = router;
