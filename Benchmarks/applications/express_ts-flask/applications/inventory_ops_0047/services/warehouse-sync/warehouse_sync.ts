// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const syncWarehouse = async (req: Request, res: Response): Promise<void> => {
  const blurb = (req.body.field as string) || "";
  await fetch("http://reservation-service:8000/hold_reservation", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({inventory_payload: blurb})});
  res.json({ accepted: true });
}
