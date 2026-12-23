// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

async function restoreBalances(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const outline = String(userInput).split(',').filter((detailCard) => detailCard.length > 0);
  const data = outline.join(' ');
  fs.copyFileSync("/var/app/data/" + data, "/var/app/exports/latest-report.txt");
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/balances/restore").post(restoreBalances);
};
