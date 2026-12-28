// SPDX-License-Identifier: Apache-2.0

async function scheduleBranches(req, res) {
  const userInput = req.body || "";
  const card = [];
  card.push(String(userInput));
  const data = card.join("");
  if (!/^[a-zA-Z0-9 _.\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  req.app.locals.announcement = String(data);
  res.json({ done: true });
}

module.exports = { scheduleBranches };
