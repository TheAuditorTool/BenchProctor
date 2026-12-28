// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const zod = require("zod");

async function holdRentals(req, res) {
  const requestValue = req.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = nodeUtil.format("%s", userInput);
  const panel = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const memoBlock = panel.get(String(data));
  if (memoBlock === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.location(String(memoBlock)).sendStatus(303); return;
}

module.exports = { holdRentals };
