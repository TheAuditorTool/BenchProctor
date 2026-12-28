// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const settleCapture = async (req: Request, res: Response): Promise<void> => {
  const notice = (req.body?.payload as string) || "";
  const disbursement = String(notice).replace(/\u0000/g, "");
  await fetch("http://wallet-store:8080/credit_wallet", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({payments_payload: disbursement})});
  res.json({ accepted: true });
}
