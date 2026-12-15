// SPDX-License-Identifier: Apache-2.0
const dgram = require("dgram");

async function pinDeliveries(req, res) {
  const userInput = req.headers["x-forwarded-host"] || "";
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const processed = destinations.get(String(userInput));
  if (processed === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const probe = dgram.createSocket("udp4");
  probe.send("ping", 514, new URL(String(processed)).hostname, () => probe.close());
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/deliveries/pin").post(pinDeliveries);
};
