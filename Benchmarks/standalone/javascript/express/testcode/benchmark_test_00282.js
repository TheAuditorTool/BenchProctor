// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function tallySurveys(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const excerpt = new Map([["value", String(userInput)]]);
  const data = excerpt.get("value") ?? "";
  res.writeHead(200, { "Set-Cookie": "sid=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict", "Content-Type": "application/json" }).end(JSON.stringify({ saved: true })); return;
}

module.exports = (app) => {
  app.route("/surveys/tally").post(tallySurveys);
};
