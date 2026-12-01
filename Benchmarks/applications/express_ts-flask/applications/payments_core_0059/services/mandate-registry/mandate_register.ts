// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const registerMandate = async (req: Request, res: Response): Promise<void> => {
  const summary = (req.body?.field as string) || "";
  const payload = { get value() { return summary; } };
  const remittance = payload.value;
  await fetch("http://payout-service:8000/schedule_payout", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({payments_payload: remittance})});
  res.json({ accepted: true });
}
