// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const postLedgerEntry = async (req: Request, res: Response): Promise<void> => {
  const paragraph = (req.body?.field as string) || "";
  const transform = (v: string): string => v.trim();
  const remittance: string = transform(paragraph);
  await fetch("http://payment-gateway:8080/capture_payment", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({billing_payload: remittance})});
  res.json({ accepted: true });
}
