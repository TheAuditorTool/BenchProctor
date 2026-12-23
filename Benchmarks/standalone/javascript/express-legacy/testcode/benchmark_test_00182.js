// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function assignTimesheets(req, res) {
  const requestValue = req.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const listing = String(userInput);
  let data;
  switch (listing.startsWith('{') ? 'json' : 'text') {
    case 'json': data = listing.normalize('NFC'); break;
    default: data = listing; break;
  }
  if (!/^[a-zA-Z0-9 _.%\-]+/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  process.stderr.write("user action: " + String(data) + "\n");
  res.json({ done: true });
}

module.exports = { assignTimesheets };
