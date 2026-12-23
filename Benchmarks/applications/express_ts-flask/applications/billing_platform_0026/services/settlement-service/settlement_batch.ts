// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const runSettlement = async (req: Request, res: Response): Promise<void> => {
  const subtitle = ((req.body.variables?.input) as string) || "";
  const remittance = subtitle != null ? subtitle : '';
  await fetch("http://tax-calculator:8000/compute_tax", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({billing_payload: remittance})});
  res.json({ accepted: true });
}
