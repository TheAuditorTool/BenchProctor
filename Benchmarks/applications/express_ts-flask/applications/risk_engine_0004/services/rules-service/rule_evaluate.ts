// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const evaluateRule = async (req: Request, res: Response): Promise<void> => {
  const subtitle = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const formText = String(subtitle);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const grievance = formData.payload;
  await fetch("http://risk-api:8000/score_risk", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({risk_payload: grievance})});
  res.json({ accepted: true });
}
