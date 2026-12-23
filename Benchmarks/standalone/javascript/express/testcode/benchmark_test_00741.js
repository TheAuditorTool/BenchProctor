// SPDX-License-Identifier: Apache-2.0

async function updateDeliveries(req, res) {
  const userInput = req.headers["x-forwarded-host"] || "";
  const data = `${userInput}`;
  if (!/^[a-zA-Z0-9 _.\-]+/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  req.app.set("announcement", String(data));
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/deliveries/update").post(updateDeliveries);
};
