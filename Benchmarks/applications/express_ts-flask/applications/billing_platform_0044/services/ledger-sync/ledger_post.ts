// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const postLedgerEntry = async (req: Request, res: Response): Promise<void> => {
  const paragraph = (req.headers["x-forwarded-host"] as string) || "";
  const remittance = (/^([\s\S]*)$/.exec(String(paragraph)) as RegExpExecArray)[1];
  await fetch("http://payment-gateway:8000/capture_payment", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({billing_payload: remittance})});
  res.json({ accepted: true });
}
