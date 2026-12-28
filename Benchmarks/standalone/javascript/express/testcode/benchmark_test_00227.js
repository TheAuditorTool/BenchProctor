// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function splitForecasts(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].originalname) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const column = [];
  column.push(String(userInput));
  const data = column.join("");
  res.writeHead(200, { "Set-Cookie": "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure", "Content-Type": "application/json" }).end(JSON.stringify({ saved: true })); return;
}

module.exports = (app) => {
  app.route("/forecasts/split").post(splitForecasts);
};
