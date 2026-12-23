// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const runSettlement = async (req: Request, res: Response): Promise<void> => {
  const memo = (req.headers["x-custom-header"] as string) || "";
  let remittance;
  try { remittance = JSON.parse(memo).value || memo; }
  catch (e) { remittance = memo; }
  await fetch("http://ledger-sync:8080/post_ledger_entry", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({billing_payload: remittance})});
  res.json({ accepted: true });
}
