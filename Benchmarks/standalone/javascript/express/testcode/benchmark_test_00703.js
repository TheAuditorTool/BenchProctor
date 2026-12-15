// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function splitLoans(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = options.value;
  res.status(302).set("Location", String(data)).end(); return;
}

module.exports = (app) => {
  app.route("/loans/split").post(splitLoans);
};
