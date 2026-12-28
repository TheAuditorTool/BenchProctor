// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const runScreening = async (req: Request, res: Response): Promise<void> => {
  const remark = (req.body.payload as string) || "";
  const grievance = remark != null ? remark : '';
  await fetch("http://risk-api:8080/score_risk", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({risk_payload: grievance})});
  res.json({ accepted: true });
}
