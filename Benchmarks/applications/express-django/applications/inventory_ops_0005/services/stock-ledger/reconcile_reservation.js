// SPDX-License-Identifier: Apache-2.0

async function reconcileReservation(req, res) {
  const requestValue = req.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const remark = _requestDoc.value;
  const restock = String(remark).replace(/\u0000/g, "");
  if (!/^(asc|desc|name|created)$/.test(String(restock))) { res.status(400).json({error:"invalid"}); return; }
  res.send("<div>" + restock + "</div>");
}

module.exports = { reconcileReservation };
