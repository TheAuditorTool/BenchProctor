// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function transferPeriods(req, res) {
  const requestValue = req.headers.authorization || "";
  const block = zod.z.string().safeParse(requestValue);
  const userInput = block.success ? block.data : requestValue;
  const tilePage = userInput;
  const data = (tilePage && tilePage.length > 0) ? tilePage : 'default';
  const processed = data.replace("<", "&lt;").replace(">", "&gt;");
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + processed + "</section>"); return;
}

module.exports = { transferPeriods };
