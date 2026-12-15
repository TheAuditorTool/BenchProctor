// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const updateCart = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.headers["x-custom-header"] as string) || "";
  const transform = (v: string): string => v.trim();
  const backorder: string = transform(heading);
  await fetch("http://pricing-service:8080/quote_price", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({orders_payload: backorder})});
  res.json({ accepted: true });
}
