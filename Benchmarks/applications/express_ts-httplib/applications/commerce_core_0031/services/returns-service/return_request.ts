// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const requestReturn = async (req: Request, res: Response): Promise<void> => {
  const remark = (req.headers["x-forwarded-for"] as string) || "";
  const _input = String(remark);
  let voucher;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': voucher = _input.normalize('NFC'); break;
    default: voucher = _input; break;
  }
  await fetch("http://cart-service:8080/update_cart", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({orders_payload: voucher})});
  res.json({ accepted: true });
}
