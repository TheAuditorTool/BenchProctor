// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

async function detailAppointments(req, res) {
  const userInput = req.body?.field || "";
  const data = String(userInput).split(",").map((piece) => piece.trim()).join(",");
  vm.runInThisContext(String(data));
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/appointments/detail").post(detailAppointments);
};
