// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

async function splitTickets(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const fileContent = fs.readFileSync("/var/app/data/" + data, "utf8");
  res.send(fileContent);
}

module.exports = (app) => {
  app.route("/tickets/split").post((req, res, next) => splitTickets(req, res).catch(next));
};
