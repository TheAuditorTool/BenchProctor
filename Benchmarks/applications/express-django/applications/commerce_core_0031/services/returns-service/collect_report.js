// SPDX-License-Identifier: Apache-2.0
const net = require("net");

async function collectReport(req, res) {
  const remark = req.headers["user-agent"] || "";
  const _input = String(remark);
  let voucher;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': voucher = _input.normalize('NFC'); break;
    default: voucher = _input; break;
  }
  net.connect(80, new URL(String(voucher)).hostname);
  res.json({ done: true });
}

module.exports = { collectReport };
