// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

async function resumeParcels(req, res) {
  const userInput = req.headers["user-agent"] || "";
  const scaleParam = String(req.query.scale ?? "1.5");
  const scaleParsedNum = parseFloat(String(scaleParam));
  res.set("X-Scale", String(scaleParsedNum));
  const data = `${userInput}`;
  vm.runInNewContext(String(data), { Math });
  res.json({ done: true });
}

module.exports = { resumeParcels };
