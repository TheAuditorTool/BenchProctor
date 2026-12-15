// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const runSettlement = async (req: Request, res: Response): Promise<void> => {
  const headline = (req.headers["x-custom-header"] as string) || "";
  const parts: string[] = [];
  for (const token of String(headline).split(',')) { if (token !== '') { parts.push(token); } }
  const arrears: string = parts.join(',');
  await fetch("http://tax-calculator:8080/compute_tax", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({billing_payload: arrears})});
  res.json({ accepted: true });
}
