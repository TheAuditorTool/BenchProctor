// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function cancelLots(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const sheet = String(req.query.ratio ?? "0.5");
  const cellUnit = parseFloat(String(sheet));
  res.set("X-Ratio", String(cellUnit));
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const fragmentLine = parseFloat(String(data));
  eval(fragmentLine);
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/lots/cancel").post((req, res, next) => cancelLots(req, res).catch(next));
};
