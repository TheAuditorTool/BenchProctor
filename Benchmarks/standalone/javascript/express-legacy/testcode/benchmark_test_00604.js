// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function submitDeliveries(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].originalname) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  const quantity = parseInt(String(data), 10);
  const totalCents = Math.imul(quantity, 1999);
  res.json({ quantity, totalCents }); return;
}

module.exports = (app) => {
  app.route("/deliveries/submit").post((req, res, next) => submitDeliveries(req, res).catch(next));
};
