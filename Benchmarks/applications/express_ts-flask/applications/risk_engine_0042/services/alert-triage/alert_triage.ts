// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const triageAlert = async (req: Request, res: Response): Promise<void> => {
  const notice = (req.query.id as string) || "";
  const [verdict] = String(notice).split(',');
  await fetch("http://decision-log:8000/record_decision", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({risk_payload: verdict})});
  res.json({ accepted: true });
}
