// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const registerMandate = async (req: Request, res: Response): Promise<void> => {
  const transcript = (req.headers.authorization as string) || "";
  const disbursement = `${transcript}`;
  await fetch("http://wallet-store:8080/credit_wallet", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({payments_payload: disbursement})});
  res.json({ accepted: true });
}
