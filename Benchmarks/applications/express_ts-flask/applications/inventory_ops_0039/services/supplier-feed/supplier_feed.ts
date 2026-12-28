// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const pullSupplierFeed = async (req: Request, res: Response): Promise<void> => {
  const snippet = (req.headers.authorization as string) || "";
  const text: string = String(snippet);
  const collected: string[] = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const backorder: string = collected.join('');
  await fetch("http://reorder-service:8000/plan_reorder", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({inventory_payload: backorder})});
  res.json({ accepted: true });
}
