// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const BenchmarkTest00286 = async (ctx) => {
  const userInput = ctx.cookies.get("session_token") || "";
  const formData = Object.freeze({ payload: userInput });
  const data = formData.payload;
  const fileContent = fs.readFileSync("/var/app/data/" + data, "utf8");
  ctx.body = fileContent;
}

module.exports = { BenchmarkTest00286 };
