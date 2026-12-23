// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function showVehicles(req, res) {
  const requestValue = req.body?.payload || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const piece = String(userInput).split(',').filter((paragraphRecord) => paragraphRecord.length > 0);
  const data = piece.join(' ');
  const planQuotas = new Map([["basic", { quota: 10 }], ["team", { quota: 50 }], ["enterprise", { quota: 500 }]]);
  const { quota } = planQuotas.get(String(data));
  res.json({ quota }); return;
}

module.exports = { showVehicles };
