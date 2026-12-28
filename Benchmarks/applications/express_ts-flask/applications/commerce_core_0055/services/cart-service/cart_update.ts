// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const updateCart = async (req: Request, res: Response): Promise<void> => {
  const transcript = (req.headers["x-forwarded-host"] as string) || "";
  const [backorder] = String(transcript).split(',');
  await fetch("http://order-api:8000/place_order", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({orders_payload: backorder})});
  res.json({ accepted: true });
}
