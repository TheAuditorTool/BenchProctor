// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function activateUnits(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const _raw = userInput;
  const data = (_raw && _raw.length > 0) ? _raw : 'default';
  res.status(302).set("Location", String(data)).end(); return;
}

module.exports = (app) => {
  app.route("/units/activate").post((req, res, next) => activateUnits(req, res).catch(next));
};
