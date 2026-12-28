// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const adjustStock = async (req: Request, res: Response): Promise<void> => {
  const remark = (req.headers["x-forwarded-host"] as string) || "";
  const [restock] = String(remark).split(',');
  if (!req.session || !req.session.user) { res.status(401).json({error:"unauthorized"}); return; }
  await fetch("http://warehouse-sync:8080/sync_warehouse", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({inventory_payload: restock})});
  res.json({ accepted: true });
}
