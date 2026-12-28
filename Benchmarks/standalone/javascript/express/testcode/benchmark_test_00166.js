// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function showCourses(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const userInput = joi.string().validate(requestValue).value;
  const notice = String(req.query.scale ?? "1.5");
  const panelCard = parseFloat(String(notice));
  res.set("X-Scale", String(panelCard));
  const data = `${userInput}`;
  const { createClient } = require("redis");
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:display-name", 900, String(data));
  res.json({ done: true });
}

module.exports = { showCourses };
