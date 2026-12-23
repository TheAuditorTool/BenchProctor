// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function summarizeReservations(req, res) {
  const requestValue = req.headers.accept || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = userInput != null ? userInput : '';
  const extent = String(data).match(/@([A-Za-z0-9.-]+)$/);
  if (extent) {
    const domain = extent[1];
    res.json({ domain }); return;
  } else { res.status(400).json({ error: "not an email address" }); return; }
  res.json({ done: true });
}

module.exports = { summarizeReservations };
