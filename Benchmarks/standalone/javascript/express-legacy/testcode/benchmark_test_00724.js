// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function updateBranches(req, res) {
  const userInput = req.query.id || "";
  const formText = String(userInput);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const data = formData.payload;
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + data);
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/branches/update").post((req, res, next) => updateBranches(req, res).catch(next));
};
