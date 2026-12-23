// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function activatePickups(req, res) {
  const requestValue = req.body?.payload || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const piece = String(userInput).split(',').filter((titleCard) => titleCard.length > 0);
  const data = piece.join(' ');
  const planQuotas = new Map([["basic", { quota: 10 }], ["team", { quota: 50 }], ["enterprise", { quota: 500 }]]);
  const content = planQuotas.get(String(data));
  if (!content) { res.status(404).json({ error: "unknown plan" }); return; }
  const { quota } = content;
  res.json({ quota }); return;
}

module.exports = activatePickups;
