// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const pullSupplierFeed = async (req: Request, res: Response): Promise<void> => {
  const snippet = (req.params.id as string) || "";
  const payload = { raw: snippet, get value() { return String(this.raw).normalize("NFC"); } };
  const backorder = payload.value;
  await fetch("http://reorder-service:8000/plan_reorder", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({inventory_payload: backorder})});
  res.json({ accepted: true });
}
