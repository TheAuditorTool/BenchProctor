// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";

export const creditWallet = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.body?.item?.value as string) || "";
  const ledger = nodeUtil.format("%s", heading);
  await fetch("http://reconcile-service:8080/run_reconciliation", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({payments_payload: ledger})});
  res.json({ accepted: true });
}
