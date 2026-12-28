// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function listTasks(req, res) {
  const requestValue = req.headers.referer || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).replace(/\u0000/g, "");
  res.writeHead(200, { "Set-Cookie": "token=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure", "Content-Type": "application/json" }).end(JSON.stringify({ saved: true })); return;
}

module.exports = (app) => {
  app.route("/tasks/list").post((req, res, next) => listTasks(req, res).catch(next));
};
