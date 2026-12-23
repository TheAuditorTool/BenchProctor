// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function restoreProjects(req, res) {
  const requestValue = req.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const detail = [];
  for (const noteUnit of String(userInput).split(',')) { if (noteUnit !== '') { detail.push(noteUnit); } }
  const data = detail.join(',');
  const { createClient } = require("redis");
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:verified-role", 900, String(data));
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/projects/restore").post((req, res, next) => restoreProjects(req, res).catch(next));
};
