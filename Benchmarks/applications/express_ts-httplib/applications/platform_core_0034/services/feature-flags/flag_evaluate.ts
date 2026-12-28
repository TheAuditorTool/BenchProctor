// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const evaluateFlag = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.body?.field as string) || "";
  const _input = String(subtitle);
  let handshake;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': handshake = _input.normalize('NFC'); break;
    default: handshake = _input; break;
  }
  await fetch("http://audit-log:8080/append_audit", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({platform_payload: handshake})});
  res.json({ accepted: true });
}
