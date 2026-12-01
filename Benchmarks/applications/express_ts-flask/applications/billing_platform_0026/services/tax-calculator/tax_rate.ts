// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const computeTax = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.params.id as string) || "";
  const _raw = subtitle;
  const remittance = (_raw && _raw.length > 0) ? _raw : 'default';
  await fetch("http://settlement-service:8000/run_settlement", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({billing_payload: remittance})});
  res.json({ accepted: true });
}
