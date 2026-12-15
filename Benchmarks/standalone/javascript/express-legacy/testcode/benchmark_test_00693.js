// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function ratePeriods(req, res) {
  const requestValue = (req.body.item && req.body.item.value) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const tokenParam = new URLSearchParams(String(userInput)).get("token");
  if (tokenParam !== null) {
    const token = tokenParam.trim();
    res.json({ token }); return;
  } else { res.status(400).json({ error: "token missing" }); return; }
  res.json({ done: true });
}

module.exports = { ratePeriods };
