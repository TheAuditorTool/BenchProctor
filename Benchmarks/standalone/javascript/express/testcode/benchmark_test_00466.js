// SPDX-License-Identifier: Apache-2.0
const dgram = require("dgram");

async function restoreTours(req, res) {
  const userInput = req.headers.authorization || "";
  let _origin = "";
  try { const _target = new URL(String(userInput)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^https?:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io)/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  const posting = dgram.createSocket("udp4");
  posting.send("ping", 514, new URL(String(userInput)).hostname, () => posting.close());
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/tours/restore").post(restoreTours);
};
