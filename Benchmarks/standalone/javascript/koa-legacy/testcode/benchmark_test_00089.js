// SPDX-License-Identifier: Apache-2.0

const publishDepartments = async (ctx) => {
  const userInput = ctx.request.headers.authorization || "";
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  const axios = require("axios");
  await axios.head(String(data), { timeout: 5000, maxRedirects: 0 });
  ctx.body = { ack: true };
}

module.exports = { publishDepartments };
