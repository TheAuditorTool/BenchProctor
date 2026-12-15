// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function finalizeTickets(req, res) {
  const requestValue = req.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const planQuotas = new Map([["basic", { quota: 10 }], ["team", { quota: 50 }], ["enterprise", { quota: 500 }]]);
  const { quota } = planQuotas.get(String(userInput));
  res.json({ quota }); return;
}

const router = express.Router();
router.post("/finalize", (req, res, next) => finalizeTickets(req, res).catch(next));
module.exports = router;
