// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const queueFulfillment = async (req: Request, res: Response): Promise<void> => {
  const snippet = (req.headers["x-custom-header"] as string) || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const voucher: string = normalize(snippet);
  await fetch("http://cart-service:8000/update_cart", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({orders_payload: voucher})});
  res.json({ accepted: true });
}
