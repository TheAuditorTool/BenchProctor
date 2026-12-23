// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const adjustStock = async (req: Request, res: Response): Promise<void> => {
  const snippet = (req.body?.payload as string) || "";
  const transform = (v: string): string => v.trim();
  const restock: string = transform(snippet);
  await fetch("http://reservation-service:8080/hold_reservation", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({inventory_payload: restock})});
  res.json({ accepted: true });
}
