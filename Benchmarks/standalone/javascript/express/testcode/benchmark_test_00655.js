// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function planDevices(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const deriveStrip = (phrase) => String(phrase).trim();
  const data = deriveStrip(userInput);
  const planQuotas = new Map([["basic", { quota: 10 }], ["team", { quota: 50 }], ["enterprise", { quota: 500 }]]);
  const { quota } = planQuotas.get(String(data)) ?? { quota: 0 };
  res.json({ quota }); return;
}

module.exports = { planDevices };
