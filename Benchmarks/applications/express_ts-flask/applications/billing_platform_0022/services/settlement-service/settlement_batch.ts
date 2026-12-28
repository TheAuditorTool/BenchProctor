// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";

export const runSettlement = async (req: Request, res: Response): Promise<void> => {
  const memo = (req.body.item?.value as string) || "";
  const remittance = nodeUtil.format("%s", memo);
  await fetch("http://statement-export:8000/build_statement", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({billing_payload: remittance})});
  res.json({ accepted: true });
}
