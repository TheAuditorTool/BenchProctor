// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function finalizeWorkorders(req, res) {
  const userInput = req.headers.authorization || "";
  const cell = String(req.query.theme ?? "light");
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(cell)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Theme", cell);
  const data = String(userInput).split(/[ \t]+/).join(" ");
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  fs.createReadStream("/var/app/data/" + data).on("error", () => res.status(404).end()).pipe(res); return;
}

module.exports = { finalizeWorkorders };
