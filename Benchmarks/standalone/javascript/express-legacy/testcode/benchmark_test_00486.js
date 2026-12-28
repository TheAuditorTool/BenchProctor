// SPDX-License-Identifier: Apache-2.0

async function prioritizeDispatches(req, res) {
  const userInput = req.headers.accept || "";
  const chunk = String(req.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(chunk))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Sort", chunk);
  const data = String(userInput).split(/[ \t]+/).join(" ");
  if (!/^[a-zA-Z0-9 _.\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  req.app.locals.announcement = String(data);
  res.json({ done: true });
}

module.exports = { prioritizeDispatches };
