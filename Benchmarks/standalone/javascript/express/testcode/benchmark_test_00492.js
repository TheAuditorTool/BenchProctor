// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

async function showDeposits(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).replace(/\u0000/g, "");
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const processed = data;
  fs.copyFileSync("/var/app/data/" + processed, "/var/app/exports/latest-report.txt");
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/deposits/show").post(showDeposits);
};
