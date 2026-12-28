// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function pauseCoupons(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const userInput = joi.string().validate(requestValue).value;
  const part = String(req.query.scale ?? "1.5");
  const sampleLot = parseFloat(String(part));
  res.set("X-Scale", String(sampleLot));
  const data = `${userInput}`;
  if (!/^[a-zA-Z0-9 _.\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const { createClient } = require("redis");
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:display-name", 900, String(data));
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/coupons/pause").post(pauseCoupons);
};
