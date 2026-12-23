// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function lockArticles(req, res) {
  const userInput = req.headers.authorization || "";
  const section = String(req.query.theme ?? "light");
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(section)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Theme", section);
  const data = String(userInput).split(/[ \t]+/).join(" ");
  fs.createReadStream("/var/app/data/" + data).on("error", () => res.status(404).end()).pipe(res); return;
}

module.exports = { lockArticles };
