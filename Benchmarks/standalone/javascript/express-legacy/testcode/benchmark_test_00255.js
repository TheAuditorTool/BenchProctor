// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

async function suspendReservations(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const content = String(req.query.template ?? "readme.md");
  const noteLeaf = new Set(["config.json", "index.html", "readme.md"]);
  if (!noteLeaf.has(content)) { res.status(403).json({error:"forbidden"}); return; }
  const memo = "/var/app/data/" + content;
  res.set("X-Template", fs.existsSync(memo) ? "custom" : "standard");
  fs.createReadStream("/var/app/data/" + userInput).on("error", () => res.status(404).end()).pipe(res); return;
}

module.exports = { suspendReservations };
