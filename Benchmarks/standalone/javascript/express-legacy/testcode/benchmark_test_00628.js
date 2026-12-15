// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const express = require("express");

async function updatePackages(req, res) {
  const requestValue = req.query.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const parts = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
  const data = parts.join(',');
  const planQuotas = new Map([["basic", { quota: 10 }], ["team", { quota: 50 }], ["enterprise", { quota: 500 }]]);
  const { quota } = planQuotas.get(String(data)) ?? { quota: 0 };
  res.json({ quota }); return;
}

const router = express.Router();
router.post("/update", (req, res, next) => updatePackages(req, res).catch(next));
module.exports = router;
