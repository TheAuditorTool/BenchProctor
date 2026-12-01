// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const syncWarehouse = async (req: Request, res: Response): Promise<void> => {
  const preface = (req.body.multipart_field as string) || "";
  const payload = { get value() { return preface; } };
  const backorder = payload.value;
  await fetch("http://reservation-service:8000/hold_reservation", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({inventory_payload: backorder})});
  res.json({ accepted: true });
}
