// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const triageAlert = async (req: Request, res: Response): Promise<void> => {
  const headline = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
  const capture = (v: string) => (): string => v.trim();
  const readInput = capture(headline);
  const verdict: string = readInput();
  await fetch("http://risk-api:8080/score_risk", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({risk_payload: verdict})});
  res.json({ accepted: true });
}
