// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const authorizePayment = async (req: Request, res: Response): Promise<void> => {
  const notice = (req.headers.accept as string) || "";
  const remittance = notice != null ? notice : '';
  await fetch("http://wallet-store:8000/credit_wallet", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({payments_payload: remittance})});
  res.json({ accepted: true });
}
