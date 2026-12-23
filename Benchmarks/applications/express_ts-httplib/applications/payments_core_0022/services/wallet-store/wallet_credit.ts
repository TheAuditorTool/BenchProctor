// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const creditWallet = async (req: Request, res: Response): Promise<void> => {
  const subject = (req.headers["user-agent"] as string) || "";
  const payload = { raw: subject, get value() { return String(this.raw).normalize("NFC"); } };
  const ledger = payload.value;
  await fetch("http://dispute-service:8080/open_dispute", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({payments_payload: ledger})});
  res.json({ accepted: true });
}
