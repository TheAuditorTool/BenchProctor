// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

const reopenVendors = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-host"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const item = [];
  for (const columnRow of String(userInput).split(',')) { if (columnRow !== '') { item.push(columnRow); } }
  const data = item.join(',');
  fs.copyFileSync("/var/app/data/" + data, "/var/app/exports/latest-report.txt");
  ctx.body = { ack: true };
}

module.exports = reopenVendors;
