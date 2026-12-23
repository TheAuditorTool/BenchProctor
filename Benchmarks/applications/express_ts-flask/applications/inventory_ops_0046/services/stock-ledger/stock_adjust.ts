// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const adjustStock = async (req: Request, res: Response): Promise<void> => {
  const snippet = (req.headers["x-forwarded-host"] as string) || "";
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(snippet).split("\n").forEach(collect);
  const restock: string = lines.join("\n");
  await fetch("http://reservation-service:8000/hold_reservation", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({inventory_payload: restock})});
  res.json({ accepted: true });
}
