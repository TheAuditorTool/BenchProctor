// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

async function summarizeAgreements(req, res) {
  const requestValue = req.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).replace(/\u0000/g, "");
  fs.appendFileSync("report.csv", data + ",ok\n");
  res.json({ status: "ok" });
}

module.exports = { summarizeAgreements };
