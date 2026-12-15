// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const express = require("express");

async function updateClinics(req, res) {
  const requestValue = req.body.payload || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const planQuotas = new Map([["basic", { quota: 10 }], ["team", { quota: 50 }], ["enterprise", { quota: 500 }]]);
  const plan = planQuotas.get(String(userInput));
  if (plan) {
    const { quota } = plan;
    res.json({ quota }); return;
  } else { res.status(404).json({ error: "unknown plan" }); return; }
  res.json({ done: true });
}

const router = express.Router();
router.post("/update", (req, res, next) => updateClinics(req, res).catch(next));
module.exports = router;
