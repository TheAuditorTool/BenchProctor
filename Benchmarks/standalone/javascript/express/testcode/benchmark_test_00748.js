// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function schedulePrescriptions(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const formText = String(userInput);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const data = formData.payload;
  const processed = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  childProcess.execFileSync(process.execPath, ["-e", String(processed)], { encoding: "utf8", timeout: 5000 });
  res.json({ done: true });
}

module.exports = { schedulePrescriptions };
