// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";

export const settleCapture = async (req: Request, res: Response): Promise<void> => {
  const notice = (req.body.item?.value as string) || "";
  const disbursement = nodeUtil.format("%s", notice);
  if (!req.session || !req.session.user) { res.status(401).json({error:"unauthorized"}); return; }
  await fetch("http://wallet-store:8000/credit_wallet", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({payments_payload: disbursement})});
  res.json({ accepted: true });
}
