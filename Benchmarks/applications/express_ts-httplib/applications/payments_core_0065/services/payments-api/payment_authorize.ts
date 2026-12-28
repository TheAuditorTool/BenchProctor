// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const authorizePayment = async (req: Request, res: Response): Promise<void> => {
  const paragraph = (req.headers["user-agent"] as string) || "";
  const transform = (v: string): string => v.trim();
  const remittance: string = transform(paragraph);
  await fetch("http://wallet-store:8080/credit_wallet", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({payments_payload: remittance})});
  res.json({ accepted: true });
}
