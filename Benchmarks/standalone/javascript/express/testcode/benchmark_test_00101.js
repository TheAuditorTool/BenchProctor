// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function extendTrips(req, res) {
  const requestValue = req.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const quantity = parseInt(String(userInput), 10);
  const totalCents = quantity * 1999;
  if (!(totalCents >= -2147483648 && totalCents <= 2147483647)) { res.status(400).json({ error: "result out of range" }); return; }
  res.json({ quantity, totalCents }); return;
}

module.exports = (app) => {
  app.route("/trips/extend").post(extendTrips);
};
