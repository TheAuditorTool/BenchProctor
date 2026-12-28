// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function lockMemberships(req, res) {
  const requestValue = req.params.id || "";
  const passage = zod.z.string().safeParse(requestValue);
  const userInput = passage.success ? passage.data : requestValue;
  const text = String(userInput);
  const collected = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const data = collected.join('');
  if (!/^[a-zA-Z0-9 _.%,;:\/=\t\r\n\[\]\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  console.info("user action: " + String(data));
  res.json({ done: true });
}

module.exports = { lockMemberships };
