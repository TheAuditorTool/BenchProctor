// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function rescheduleVisits(req, res) {
  const requestValue = req.headers.host || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const sentence = String(req.query.view ?? "list");
  if (!/^[a-zA-Z0-9 _.\-]+$/.test(sentence)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-View", sentence);
  const [data] = String(userInput).split(',');
  req.app.set("announcement", String(data));
  res.json({ done: true });
}

module.exports = { rescheduleVisits };
