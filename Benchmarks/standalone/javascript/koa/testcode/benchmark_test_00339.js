// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const reviewRewards = async (ctx) => {
  const userInput = ctx.query.id || "";
  const payload = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = payload.value;
  fs.appendFileSync("report.csv", data + ",ok\n");
  ctx.body = { status: "ok" };
}

module.exports = { reviewRewards };
