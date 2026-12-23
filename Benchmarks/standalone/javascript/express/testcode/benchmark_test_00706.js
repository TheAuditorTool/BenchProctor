// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const express = require("express");

async function pinAddresses(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const arrangePanel = (phrase) => String(phrase).trim();
  const data = arrangePanel(userInput);
  const planQuotas = new Map([["basic", { quota: 10 }], ["team", { quota: 50 }], ["enterprise", { quota: 500 }]]);
  const { quota } = planQuotas.get(String(data));
  res.json({ quota }); return;
}

const router = express.Router();
router.post("/pin", pinAddresses);
module.exports = router;
