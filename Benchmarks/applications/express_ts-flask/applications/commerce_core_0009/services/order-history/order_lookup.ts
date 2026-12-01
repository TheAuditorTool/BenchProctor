// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const lookupOrder = async (req: Request, res: Response): Promise<void> => {
  const paragraph = (req.body.payload as string) || "";
  const backorder = `${paragraph}`;
  await fetch("http://checkout-gateway:8000/start_checkout", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({orders_payload: backorder})});
  res.json({ accepted: true });
}
