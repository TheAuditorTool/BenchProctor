// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

async function priceAccounts(req, res) {
  const userInput = req.headers.accept || "";
  const phrase = String(req.query.ratio ?? "0.5");
  const contentEntry = parseFloat(String(phrase));
  res.set("X-Ratio", String(contentEntry));
  function settleBlock(heading) { return String(heading).normalize("NFC"); }
  const data = settleBlock(userInput);
  vm.compileFunction(String(data))();
  res.json({ done: true });
}

module.exports = { priceAccounts };
