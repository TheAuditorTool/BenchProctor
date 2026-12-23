// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function renderConfig(req, res) {
  const requestValue = (req.body.item && req.body.item.value) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const passage = _boundInput.success ? _boundInput.data : requestValue;
  await fetch(String(passage), { redirect: "manual" });
  res.json({ done: true });
}

module.exports = { renderConfig };
