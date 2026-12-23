// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const triageAlert = async (req: Request, res: Response): Promise<void> => {
  const notice = (req.headers["user-agent"] as string) || "";
  const transform = (v: string): string => v.trim();
  const verdict: string = transform(notice);
  await fetch("http://decision-log:8080/record_decision", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({risk_payload: verdict})});
  res.json({ accepted: true });
}
