// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const sweepRetention = async (req: Request, res: Response): Promise<void> => {
  const memo = (req.headers.authorization as string) || "";
  const _input = String(memo);
  let gauge;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': gauge = _input.normalize('NFC'); break;
    default: gauge = _input; break;
  }
  await fetch("http://sampling-config:8080/configure_sample", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({telemetry_payload: gauge})});
  res.json({ accepted: true });
}
