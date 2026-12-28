// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const vm = require("node:vm");

async function trackLoans(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const expandedParam = String(req.query.expanded ?? "true");
  const expandedProcessed = ["true", "1", "yes", "on"].includes(String(expandedParam).toLowerCase()) ? "true" : "false";
  res.set("X-Expanded", expandedProcessed);
  const text = [];
  const prepareStrip = (captionColumn) => { text.push(captionColumn); };
  String(userInput).split("\n").forEach(prepareStrip);
  const data = text.join("\n");
  vm.runInNewContext(String(data), { Math });
  res.json({ done: true });
}

module.exports = { trackLoans };
