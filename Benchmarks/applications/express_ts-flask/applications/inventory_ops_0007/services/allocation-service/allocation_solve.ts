// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const solveAllocation = async (req: Request, res: Response): Promise<void> => {
  const notice = (req.body?.item?.value as string) || "";
  const tokens = String(notice).split(',').filter((t) => t.length > 0);
  const backorder = tokens.join(' ');
  await fetch("http://catalog-api:8000/lookup_sku", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({inventory_payload: backorder})});
  res.json({ accepted: true });
}
