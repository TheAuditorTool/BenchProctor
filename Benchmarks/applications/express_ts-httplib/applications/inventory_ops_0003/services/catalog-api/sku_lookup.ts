// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const lookupSku = async (req: Request, res: Response): Promise<void> => {
  const notice = (req.params.id as string) || "";
  const restock = notice != null ? notice : '';
  await fetch("http://stock-ledger:8080/adjust_stock", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({inventory_payload: restock})});
  res.json({ accepted: true });
}
