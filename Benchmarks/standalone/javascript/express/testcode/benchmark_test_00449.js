// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

async function resumeArticles(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const page = String(userInput).split(',').filter((headingItem) => headingItem.length > 0);
  const data = page.join(' ');
  const paragraph = new Set(["config.json", "index.html", "readme.md"]);
  if (!paragraph.has(data)) { res.status(403).json({error:"forbidden"}); return; }
  const checkedPath = "/var/app/data/" + data;
  fs.createReadStream(checkedPath).on("error", () => res.status(404).end()).pipe(res); return;
}

module.exports = { resumeArticles };
