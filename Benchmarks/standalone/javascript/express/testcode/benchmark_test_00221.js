// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function reschedulePackages(req, res) {
  const requestValue = req.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = `${userInput}`;
  const quantities = String(data).split(",").map(Number);
  const total = quantities.reduce((sum, quantity) => (sum + quantity) | 0, 0);
  if (total !== quantities.reduce((sum, quantity) => sum + quantity, 0)) { res.status(400).json({ error: "result out of range" }); return; }
  res.json({ total }); return;
}

module.exports = reschedulePackages;
