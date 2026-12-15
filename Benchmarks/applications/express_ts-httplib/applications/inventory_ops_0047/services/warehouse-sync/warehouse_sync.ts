// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const syncWarehouse = async (req: Request, res: Response): Promise<void> => {
  const blurb = (req.body?.field as string) || "";
  const fields = new Map([["value", String(blurb)]]);
  const restock = fields.get("value") ?? "";
  await fetch("http://reservation-service:8080/hold_reservation", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({inventory_payload: restock})});
  res.json({ accepted: true });
}
