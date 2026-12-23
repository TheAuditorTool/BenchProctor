// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const lookupSku = async (req: Request, res: Response): Promise<void> => {
  const caption = (req.headers["x-custom-header"] as string) || "";
  let restock;
  try { restock = JSON.parse(caption).value || caption; }
  catch (e) { restock = caption; }
  await fetch("http://cycle-count:8000/run_cycle_count", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({inventory_payload: restock})});
  res.json({ accepted: true });
}
