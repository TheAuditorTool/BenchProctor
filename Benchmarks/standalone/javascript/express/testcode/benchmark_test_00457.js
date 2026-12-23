// SPDX-License-Identifier: Apache-2.0

async function suspendWorkorders(req, res) {
  const userInput = req.body || "";
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  const quantity = parseInt(String(data), 10);
  const record = Buffer.alloc(8);
  record.writeInt32BE(Math.imul(quantity, 1999), 4);
  res.json({ record: record.toString("hex") }); return;
}

module.exports = (app) => {
  app.route("/workorders/suspend").post(suspendWorkorders);
};
