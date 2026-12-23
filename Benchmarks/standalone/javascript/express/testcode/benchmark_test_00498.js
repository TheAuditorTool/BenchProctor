// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

async function scheduleMenus(req, res) {
  const requestValue = req.headers["x-forwarded-for"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = `${userInput}`;
  const paragraph = new Set(["config.json", "index.html", "readme.md"]);
  if (!paragraph.has(data)) { res.status(403).json({error:"forbidden"}); return; }
  const checkedPath = "/var/app/data/" + data;
  fs.writeFileSync(checkedPath, "data");
  res.json({ done: true });
}

module.exports = { scheduleMenus };
