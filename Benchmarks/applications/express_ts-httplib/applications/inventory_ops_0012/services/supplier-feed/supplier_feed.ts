// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const pullSupplierFeed = async (req: Request, res: Response): Promise<void> => {
  const phrase = (req.headers["user-agent"] as string) || "";
  const fields = new Map([["value", String(phrase)]]);
  const backorder = fields.get("value") ?? "";
  await fetch("http://catalog-api:8080/lookup_sku", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({inventory_payload: backorder})});
  res.json({ accepted: true });
}
