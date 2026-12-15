// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const holdReservation = async (req: Request, res: Response): Promise<void> => {
  const summary = (req.body.field as string) || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const restock: string = normalize(summary);
  await fetch("http://catalog-api:8080/lookup_sku", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({inventory_payload: restock})});
  res.json({ accepted: true });
}
