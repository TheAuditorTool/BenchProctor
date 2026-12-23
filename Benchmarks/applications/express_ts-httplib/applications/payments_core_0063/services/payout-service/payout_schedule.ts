// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const schedulePayout = async (req: Request, res: Response): Promise<void> => {
  const transcript = (req.body.payload as string) || "";
  const _raw = transcript;
  const ledger = (_raw && _raw.length > 0) ? _raw : 'default';
  await fetch("http://fx-service:8080/convert_fx", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({payments_payload: ledger})});
  res.json({ accepted: true });
}
