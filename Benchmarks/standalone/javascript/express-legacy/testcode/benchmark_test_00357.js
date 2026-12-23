// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function holdBranches(req, res) {
  const requestValue = req.headers.referer || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const summary = [];
  const condensePage = (pageLine) => { summary.push(pageLine); };
  String(userInput).split("\n").forEach(condensePage);
  const data = summary.join("\n");
  const quantity = parseInt(String(data), 10);
  const totalCents = Math.imul(quantity, 1999);
  res.json({ quantity, totalCents }); return;
}

module.exports = { holdBranches };
