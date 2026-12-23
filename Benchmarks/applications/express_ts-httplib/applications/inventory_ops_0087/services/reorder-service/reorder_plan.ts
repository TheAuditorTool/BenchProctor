// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const planReorder = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.body as string) || "";
  const transform = (v: string): string => v.trim();
  const restock: string = transform(heading);
  await fetch("http://warehouse-sync:8080/sync_warehouse", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({inventory_payload: restock})});
  res.json({ accepted: true });
}
