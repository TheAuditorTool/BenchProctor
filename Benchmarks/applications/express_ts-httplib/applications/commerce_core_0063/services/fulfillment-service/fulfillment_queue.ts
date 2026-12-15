// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const queueFulfillment = async (req: Request, res: Response): Promise<void> => {
  const snippet = (req.headers["user-agent"] as string) || "";
  const payload = { raw: snippet, get value() { return String(this.raw).normalize("NFC"); } };
  const voucher = payload.value;
  await fetch("http://cart-service:8080/update_cart", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({orders_payload: voucher})});
  res.json({ accepted: true });
}
