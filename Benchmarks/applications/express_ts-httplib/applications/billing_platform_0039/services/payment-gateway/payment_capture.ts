// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const capturePayment = async (req: Request, res: Response): Promise<void> => {
  const paragraph = (req.body?.payload as string) || "";
  const _raw = paragraph;
  const arrears = (_raw && _raw.length > 0) ? _raw : 'default';
  await fetch("http://ledger-sync:8080/post_ledger_entry", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({billing_payload: arrears})});
  res.json({ accepted: true });
}
