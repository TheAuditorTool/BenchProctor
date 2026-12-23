// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const updateCart = async (req: Request, res: Response): Promise<void> => {
  const citation = (req.body as string) || "";
  const backorder = Buffer.from(citation, "base64").toString();
  await fetch("http://order-history:8080/lookup_order", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({orders_payload: backorder})});
  res.json({ accepted: true });
}
