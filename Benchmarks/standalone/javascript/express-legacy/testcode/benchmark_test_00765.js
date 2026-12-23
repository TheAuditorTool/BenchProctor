// SPDX-License-Identifier: Apache-2.0

async function prioritizeMemberships(req, res) {
  const userInput = req.body || "";
  const text = userInput;
  const data = (text && text.length > 0) ? text : 'default';
  if (!/^[a-zA-Z0-9 _.\-]+/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  req.app.locals.announcement = String(data);
  res.json({ done: true });
}

module.exports = { prioritizeMemberships };
