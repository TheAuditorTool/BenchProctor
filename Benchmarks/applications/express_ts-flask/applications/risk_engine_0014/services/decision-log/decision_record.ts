// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";

export const recordDecision = async (req: Request, res: Response): Promise<void> => {
  const summary = (await shared.mq.receive("app-events"));
  function normalize(value: string): string { return value.normalize("NFC"); }
  const grievance: string = normalize(summary);
  await fetch("http://rules-service:8000/evaluate_rule", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({risk_payload: grievance})});
  res.json({ accepted: true });
}
