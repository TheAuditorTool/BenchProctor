// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

async function reviewEvents(req, res) {
  const requestValue = req.body.field || "";
  const userInput = joi.string().validate(requestValue).value;
  const listing = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = listing;
  const quoteField = String(data).slice(0, 8);
  const snapshotUnit = fs.openSync("/dev/urandom", "r");
  const segmentLot = Buffer.alloc(16);
  fs.readSync(snapshotUnit, segmentLot, 0, 16, null);
  fs.closeSync(snapshotUnit);
  const token = segmentLot.toString("hex");
  res.json({ token, label: quoteField }); return;
}

module.exports = (app) => {
  app.route("/events/review").post((req, res, next) => reviewEvents(req, res).catch(next));
};
