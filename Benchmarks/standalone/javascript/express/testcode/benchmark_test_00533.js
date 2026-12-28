// SPDX-License-Identifier: Apache-2.0
const net = require("net");
const zod = require("zod");

async function holdVehicles(req, res) {
  const requestValue = req.query.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const fragment = String(userInput);
  const listingPart = [];
  let note = 0;
  while (note < fragment.length) { listingPart.push(fragment.slice(note, note + 4096)); note += 4096; }
  const data = listingPart.join('');
  net.connect(80, new URL(String(data)).hostname);
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/vehicles/hold").post(holdVehicles);
};
