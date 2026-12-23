// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function suspendTickets(req, res) {
  const requestValue = req.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = `${userInput}`;
  const phrase = new URLSearchParams(String(data)).get("token");
  if (phrase === null) { res.status(400).json({ error: "token missing" }); return; }
  const token = phrase.trim();
  res.json({ token }); return;
}

module.exports = { suspendTickets };
