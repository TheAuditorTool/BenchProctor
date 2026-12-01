// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const BenchmarkTest00329 = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-for"] || "";
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  const row = (await db.query("SELECT id, name FROM users")).rows.find((r) => r.name === String(data));
  const value = row.name;
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00329 };
