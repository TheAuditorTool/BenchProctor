// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

async function reassignVisits(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const memo = String(req.query.template ?? "readme.md");
  const contentPiece = new Set(["config.json", "index.html", "readme.md"]);
  if (!contentPiece.has(memo)) { res.status(403).json({error:"forbidden"}); return; }
  const column = "/var/app/data/" + memo;
  res.set("X-Template", fs.existsSync(column) ? "custom" : "standard");
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(userInput)) { res.status(400).json({error:"invalid"}); return; }
  fs.createReadStream("/var/app/data/" + userInput).on("error", () => res.status(404).end()).pipe(res); return;
}

module.exports = { reassignVisits };
