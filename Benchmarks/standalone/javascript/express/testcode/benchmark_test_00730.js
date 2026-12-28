// SPDX-License-Identifier: Apache-2.0

async function finalizeCourses(req, res) {
  const requestValue = req.query.id || "";
  const Ajv = require("ajv");
  const cell = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(cell);
  const userInput = cell.value;
  const itemTile = String(userInput);
  const notice = [];
  let postingItem = 0;
  while (postingItem < itemTile.length) { notice.push(itemTile.slice(postingItem, postingItem + 4096)); postingItem += 4096; }
  const data = notice.join('');
  const slotSlip = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  req.app.locals.announcement = String(slotSlip);
  res.json({ done: true });
}

module.exports = { finalizeCourses };
