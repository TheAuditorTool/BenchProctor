// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const evaluateRule = async (req: Request, res: Response): Promise<void> => {
  const notice = (req.query.id as string) || "";
  const fields = new Map([["value", String(notice)]]);
  const verdict = fields.get("value") ?? "";
  await fetch("http://screening-service:8080/run_screening", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({risk_payload: verdict})});
  res.json({ accepted: true });
}
