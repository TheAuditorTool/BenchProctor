// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const postLedgerEntry = async (req: Request, res: Response): Promise<void> => {
  const caption = (req.body as string) || "";
  const remittance = await Promise.resolve(caption).then(String);
  await fetch("http://dunning-service:8000/send_dunning_notice", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({billing_payload: remittance})});
  res.json({ accepted: true });
}
