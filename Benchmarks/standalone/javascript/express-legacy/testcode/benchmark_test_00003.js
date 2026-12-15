// SPDX-License-Identifier: Apache-2.0

async function pauseProposals(req, res) {
  const userInput = req.body || "";
  const parts = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
  const data = parts.join(',');
  req.app.locals.announcement = String(data);
  res.json({ done: true });
}

module.exports = { pauseProposals };
