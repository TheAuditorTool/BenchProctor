// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const pullSupplierFeed = async (req: Request, res: Response): Promise<void> => {
  const snippet = (req.headers["user-agent"] as string) || "";
  const formText = String(snippet);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const backorder = formData.payload;
  await fetch("http://reorder-service:8080/plan_reorder", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({inventory_payload: backorder})});
  res.json({ accepted: true });
}
