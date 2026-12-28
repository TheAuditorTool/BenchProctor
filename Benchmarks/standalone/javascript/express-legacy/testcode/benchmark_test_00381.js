// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function suspendMemberships(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const expandedParam = String(req.query.expanded ?? "true");
  const expandedProcessed = ["true", "1", "yes", "on"].includes(String(expandedParam).toLowerCase()) ? "true" : "false";
  res.set("X-Expanded", expandedProcessed);
  if (!/^(asc|desc|name|created)$/.test(String(userInput))) { res.status(400).json({error:"invalid"}); return; }
  const sheet = new Map([["asc", "[3, 1, 2].sort()"], ["desc", "[3, 1, 2].sort().reverse()"], ["name", "'name'.toUpperCase()"], ["created", "String(Date.now())"]]).get(String(userInput)) ?? "";
  new Function("return (" + String(sheet) + ");")();
  res.json({ done: true });
}

module.exports = { suspendMemberships };
