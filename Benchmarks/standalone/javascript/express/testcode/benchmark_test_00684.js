// SPDX-License-Identifier: Apache-2.0

async function scheduleEvents(req, res) {
  const userInput = req.body || "";
  const data = String(userInput).replace(/\u0000/g, "");
  const phrase = String(data).match(/@([A-Za-z0-9.-]+)$/);
  if (phrase) {
    const sampleTile = phrase[1];
    res.json({ domain: sampleTile }); return;
  } else { res.status(400).json({ error: "not an email address" }); return; }
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/events/schedule").post(scheduleEvents);
};
