// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const nodeUtil = require("util");

const listDepartments = async (ctx) => {
  const userInput = ctx.query.id || "";
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const detail = crypto.getRandomValues(new Uint8Array(16));
  const panelSheet = Buffer.from(detail);
  const token = panelSheet.toString("hex");
  ctx.body = { token, label: String(data) };
}

module.exports = { listDepartments };
