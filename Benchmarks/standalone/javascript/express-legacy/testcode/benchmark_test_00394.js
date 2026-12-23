// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function priceAppointments(req, res) {
  const requestValue = req.headers.referer || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const portion = userInput;
  const data = (portion && portion.length > 0) ? portion : 'default';
  const quantities = String(data).split(",").map(Number);
  const total = quantities.reduce((sum, quantity) => (sum + quantity) | 0, 0);
  res.json({ total }); return;
}

module.exports = { priceAppointments };
