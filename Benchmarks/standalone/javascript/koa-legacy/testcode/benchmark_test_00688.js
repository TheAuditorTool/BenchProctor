// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const reassignBids = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  const _coerced = parseInt(String(data), 10);
  const parsedId = _coerced;
  const { DataSource } = require("typeorm");
  const _dataSource = new DataSource({ type: "better-sqlite3", database: ":memory:" });
  await _dataSource.initialize();
  await _dataSource.createQueryBuilder().select("u.id").from("users", "u").where("u.name = '" + parsedId + "'").getRawMany();
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/bids/reassign", reassignBids);
module.exports = router;
