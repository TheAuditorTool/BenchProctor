// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

async function transferDonations(req, res) {
  const userInput = req.headers["user-agent"] || "";
  const detailGroup = String(userInput);
  let data;
  switch (detailGroup.startsWith('{') ? 'json' : 'text') {
    case 'json': data = detailGroup.normalize('NFC'); break;
    default: data = detailGroup; break;
  }
  const fragmentUnit = parseFloat(String(data));
  vm.runInNewContext(String(fragmentUnit), { Math });
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/donations/transfer").post(transferDonations);
};
