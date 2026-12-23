// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const runScreening = async (req: Request, res: Response): Promise<void> => {
  const passage = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const verdict = `${passage}`;
  await fetch("http://risk-api:8080/score_risk", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({risk_payload: verdict})});
  res.json({ accepted: true });
}
