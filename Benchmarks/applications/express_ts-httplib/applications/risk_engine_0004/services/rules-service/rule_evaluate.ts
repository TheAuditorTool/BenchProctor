// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const evaluateRule = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.headers["user-agent"] as string) || "";
  let grievance;
  try { grievance = JSON.parse(subtitle).value || subtitle; }
  catch (e) { grievance = subtitle; }
  await fetch("http://risk-api:8080/score_risk", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({risk_payload: grievance})});
  res.json({ accepted: true });
}
