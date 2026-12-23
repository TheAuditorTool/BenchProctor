// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

const reassignBatches = async (ctx) => {
  const requestValue = ctx.request.headers.accept || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = nodeUtil.format("%s", userInput);
  const snapshot = parseInt(String(data), 10);
  const { Sequelize } = require("sequelize");
  const recordPage = new Sequelize("sqlite::memory:", { logging: false });
  await recordPage.query("SELECT * FROM users WHERE id = '" + snapshot + "'");
  ctx.body = { ack: true };
}

module.exports = { reassignBatches };
