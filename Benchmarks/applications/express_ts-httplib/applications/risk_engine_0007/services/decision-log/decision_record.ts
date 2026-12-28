// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const recordDecision = async (req: Request, res: Response): Promise<void> => {
  const headline = (req.body?.field as string) || "";
  const _input = String(headline);
  let verdict;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': verdict = _input.normalize('NFC'); break;
    default: verdict = _input; break;
  }
  await fetch("http://screening-service:8080/run_screening", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({risk_payload: verdict})});
  res.json({ accepted: true });
}
