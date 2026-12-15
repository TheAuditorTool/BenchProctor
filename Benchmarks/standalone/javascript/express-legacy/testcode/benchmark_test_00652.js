// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function assignAssets(req, res) {
  const userInput = req.headers["x-forwarded-host"] || "";
  const data = String(userInput).replace(/\u0000/g, "");
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const processed = data;
  fs.appendFileSync("report.csv", processed + ",ok\n");
  res.json({ status: "ok" });
}

module.exports = { assignAssets };
