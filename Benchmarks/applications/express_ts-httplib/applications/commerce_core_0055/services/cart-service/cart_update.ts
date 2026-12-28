// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const updateCart = async (req: Request, res: Response): Promise<void> => {
  const transcript = (req.body?.field as string) || "";
  await fetch("http://order-api:8080/place_order", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({orders_payload: transcript})});
  res.json({ accepted: true });
}
