// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const createFulfillments = async (ctx) => {
  const userInput = ctx.query.id || "";
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (queryError) { data = userInput; }
  const passage = fs.openSync("/dev/urandom", "r");
  const contentStrip = Buffer.alloc(16);
  fs.readSync(passage, contentStrip, 0, 16, null);
  fs.closeSync(passage);
  const token = contentStrip.toString("hex") + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

module.exports = { createFulfillments };
