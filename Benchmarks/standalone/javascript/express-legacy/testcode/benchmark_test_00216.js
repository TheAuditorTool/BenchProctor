// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function submitTimesheets(req, res) {
  const userInput = req.query.id || "";
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const processed = data;
  fs.createReadStream("/var/app/data/" + processed).on("error", () => res.status(404).end()).pipe(res); return;
}

module.exports = { submitTimesheets };
