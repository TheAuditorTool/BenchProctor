// SPDX-License-Identifier: Apache-2.0

async function publishPositions(req, res) {
  const userInput = req.headers.accept || "";
  if (!/^[a-zA-Z0-9 _.\-]+/.test(userInput)) { res.status(400).json({error:"invalid"}); return; }
  req.app.set("announcement", String(userInput));
  res.json({ done: true });
}

module.exports = { publishPositions };
