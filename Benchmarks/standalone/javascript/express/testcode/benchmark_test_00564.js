// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function approveGuests(req, res) {
  const requestValue = req.headers.accept || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const note = new Map([["basic", { quota: 10 }], ["team", { quota: 50 }], ["enterprise", { quota: 500 }]]);
  const { quota: chunkSlip } = note.get(String(userInput)) ?? { quota: 0 };
  res.json({ quota: chunkSlip }); return;
}

module.exports = { approveGuests };
