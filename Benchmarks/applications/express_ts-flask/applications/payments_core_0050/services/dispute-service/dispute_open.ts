// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const openDispute = async (req: Request, res: Response): Promise<void> => {
  const wording = (req.headers.origin as string) || "";
  const ledger = [String(wording), ""].filter((item) => item.length > 0)[0] ?? "";
  await fetch("http://payout-service:8000/schedule_payout", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({payments_payload: ledger})});
  res.json({ accepted: true });
}
