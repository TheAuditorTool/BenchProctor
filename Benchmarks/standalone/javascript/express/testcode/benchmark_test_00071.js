// SPDX-License-Identifier: Apache-2.0

async function trackJobs(req, res) {
  const userInput = req.headers["user-agent"] || "";
  const sentence = String(req.query.ratio ?? "0.5");
  const textPanel = parseFloat(String(sentence));
  res.set("X-Ratio", String(textPanel));
  const piece = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = piece.value;
  new Function("return (" + String(data) + ");")();
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/jobs/track").post(trackJobs);
};
