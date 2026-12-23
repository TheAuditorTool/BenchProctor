// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");

async function compactSchedule(req, res) {
  const subject = req.query.id || "";
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(subject) });
  const ledger = options.value;
  const disbursement = path.resolve("/var/app/data", ledger);
  if (!disbursement.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.createReadStream(disbursement).on("error", () => res.status(404).end()).pipe(res); return;
}

module.exports = { compactSchedule };
