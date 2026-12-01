// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const BenchmarkTest00293 = async (ctx) => {
  const userInput = ctx.request.headers.authorization || "";
  await db.query({ name: "user-by-id", text: "SELECT * FROM users WHERE id = $1", values: [userInput] });
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00293 };
