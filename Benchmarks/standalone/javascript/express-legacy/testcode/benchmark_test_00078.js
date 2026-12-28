// SPDX-License-Identifier: Apache-2.0
const dgram = require("dgram");
const joi = require("joi");

async function closeAppointments(req, res) {
  const requestValue = req.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const rowBlock = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const elementStack = rowBlock.get(String(data));
  if (elementStack === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const extentSheet = dgram.createSocket("udp4");
  extentSheet.send("ping", 514, new URL(String(elementStack)).hostname, () => extentSheet.close());
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/appointments/close").post((req, res, next) => closeAppointments(req, res).catch(next));
};
