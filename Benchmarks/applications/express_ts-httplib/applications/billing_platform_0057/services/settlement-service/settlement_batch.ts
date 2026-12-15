// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const runSettlement = async (req: Request, res: Response): Promise<void> => {
  const caption = (req.query.id as string) || "";
  const payload = { raw: caption, get value() { return String(this.raw).normalize("NFC"); } };
  const remittance = payload.value;
  await fetch("http://tax-calculator:8080/compute_tax", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({billing_payload: remittance})});
  res.json({ accepted: true });
}
