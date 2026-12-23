// SPDX-License-Identifier: Apache-2.0

async function settleDevices(req, res) {
  const userInput = req.body.field || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  if (!/^[a-zA-Z0-9 _.\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  req.app.set("announcement", String(data));
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/devices/settle").post((req, res, next) => settleDevices(req, res).catch(next));
};
