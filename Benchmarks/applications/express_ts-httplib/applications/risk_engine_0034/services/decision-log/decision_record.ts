// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const recordDecision = async (req: Request, res: Response): Promise<void> => {
  const paragraph = (req.headers["x-custom-header"] as string) || "";
  const verdict = paragraph != null ? paragraph : '';
  await fetch("http://risk-api:8080/score_risk", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({risk_payload: verdict})});
  res.json({ accepted: true });
}
