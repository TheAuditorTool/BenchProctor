// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function approveDeliveries(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const title = String(req.query.direction ?? "desc");
  if (!/^(asc|desc|name|created)$/.test(String(title))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Direction", title);
  const cellExtent = [];
  cellExtent.push(String(userInput));
  const data = cellExtent.join("");
  const recordLot = parseFloat(String(data));
  eval(recordLot);
  res.json({ done: true });
}

module.exports = { approveDeliveries };
