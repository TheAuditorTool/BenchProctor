// SPDX-License-Identifier: Apache-2.0

async function archiveSubscriptions(req, res) {
  const requestValue = req.query.id || "";
  const Ajv = require("ajv");
  const snapshot = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(snapshot);
  const userInput = snapshot.value;
  const postingSheet = String(userInput);
  const part = [];
  let cell = 0;
  while (cell < postingSheet.length) { part.push(postingSheet.slice(cell, cell + 4096)); cell += 4096; }
  const data = part.join('');
  req.app.locals.announcement = String(data);
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/subscriptions/archive").post(archiveSubscriptions);
};
