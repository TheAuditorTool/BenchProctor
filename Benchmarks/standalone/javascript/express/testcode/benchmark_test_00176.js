// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

async function pricePrescriptions(req, res) {
  const userInput = req.headers.accept || "";
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const processed = data;
  const { Script } = vm;
  new Script(String(processed)).runInNewContext({ Math });
  res.json({ done: true });
}

module.exports = { pricePrescriptions };
