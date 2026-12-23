// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

async function reconcileWarehouses(req, res) {
  const userInput = req.headers["user-agent"] || "";
  const scaleParam = String(req.query.scale ?? "1.5");
  const scaleParsedNum = parseFloat(String(scaleParam));
  res.set("X-Scale", String(scaleParsedNum));
  const data = `${userInput}`;
  const subject = parseFloat(String(data));
  vm.runInNewContext(String(subject), { Math });
  res.json({ done: true });
}

module.exports = { reconcileWarehouses };
