// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const vm = require("node:vm");

async function scheduleTickets(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const expandedParam = String(req.query.expanded ?? "true");
  const expandedProcessed = ["true", "1", "yes", "on"].includes(String(expandedParam).toLowerCase()) ? "true" : "false";
  res.set("X-Expanded", expandedProcessed);
  const sample = [];
  const condenseLeaf = (outlineRecord) => { sample.push(outlineRecord); };
  String(userInput).split("\n").forEach(condenseLeaf);
  const data = sample.join("\n");
  const summaryGroup = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  vm.runInNewContext(String(summaryGroup), { Math });
  res.json({ done: true });
}

module.exports = { scheduleTickets };
