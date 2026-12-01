// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const BenchmarkTest00137 = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.payload) || "";
  const parts = [];
  for (const token of String(userInput).split(',')) { parts.push(token); }
  const data = parts.join(',');
  await db.query("SELECT * FROM users WHERE id = $1", [data]);
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00137 };
