// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const computeTax = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.cookies?.session_token as string) || "";
  const transform = (v: string): string => v.trim();
  const remittance: string = transform(subtitle);
  await fetch("http://settlement-service:8080/run_settlement", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({billing_payload: remittance})});
  res.json({ accepted: true });
}
