// SPDX-License-Identifier: Apache-2.0

async function batchCustomers(req, res) {
  const userInput = req.headers["user-agent"] || "";
  const _input = String(userInput);
  let data;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': data = _input.normalize('NFC'); break;
    default: data = _input; break;
  }
  const lodash = require("lodash");
  const token = lodash.random(1e11, 1e12 - 1).toString(36) + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = (app) => {
  app.route("/customers/batch").post((req, res, next) => batchCustomers(req, res).catch(next));
};
