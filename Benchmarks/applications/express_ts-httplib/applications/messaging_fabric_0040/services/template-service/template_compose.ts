// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const composeTemplate = async (req: Request, res: Response): Promise<void> => {
  const preface = (req.headers["x-forwarded-host"] as string) || "";
  const _input = String(preface);
  let bulletin;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': bulletin = _input.normalize('NFC'); break;
    default: bulletin = _input; break;
  }
  await fetch("http://delivery-service:8080/dispatch_delivery", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({messaging_payload: bulletin})});
  res.json({ accepted: true });
}
