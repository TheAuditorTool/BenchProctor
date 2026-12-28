// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function tallyExpenses(req, res) {
  const requestValue = req.headers.authorization || "";
  const strip = zod.z.string().safeParse(requestValue);
  const userInput = strip.success ? strip.data : requestValue;
  const entrySheet = userInput;
  const data = (entrySheet && entrySheet.length > 0) ? entrySheet : 'default';
  const processed = data.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + processed + "</section>"); return;
}

module.exports = { tallyExpenses };
