// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const adjustStock = async (req: Request, res: Response): Promise<void> => {
  const remark = (req.body as string) || "";
  const restock = String(remark).split(",").map((part) => part.trim()).join(",");
  await fetch("http://warehouse-sync:8000/sync_warehouse", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({inventory_payload: restock})});
  res.json({ accepted: true });
}
