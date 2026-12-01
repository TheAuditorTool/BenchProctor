// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const runSettlement = async (req: Request, res: Response): Promise<void> => {
  const citation = (req.body.payload as string) || "";
  const transform = (v: string): string => v.trim();
  const remittance: string = transform(citation);
  await fetch("http://payment-gateway:8080/capture_payment", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({billing_payload: remittance})});
  res.json({ accepted: true });
}
