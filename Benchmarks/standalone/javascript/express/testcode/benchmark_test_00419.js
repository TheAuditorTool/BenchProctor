// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function reconcileRentals(req, res) {
  const requestValue = req.cookies.session_token || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const [data] = String(userInput).split(',');
  const quantity = parseInt(String(data), 10);
  const totalCents = quantity * 1999;
  if (!(totalCents >= -2147483648 && totalCents <= 2147483647)) { res.status(400).json({ error: "result out of range" }); return; }
  res.json({ quantity, totalCents }); return;
}

module.exports = { reconcileRentals };
