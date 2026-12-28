// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function notifyMemberships(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const panel = String(req.query.direction ?? "desc");
  if (!/^(asc|desc|name|created)$/.test(String(panel))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Direction", panel);
  const recordTile = [];
  recordTile.push(String(userInput));
  const data = recordTile.join("");
  eval(data);
  res.json({ done: true });
}

module.exports = { notifyMemberships };
