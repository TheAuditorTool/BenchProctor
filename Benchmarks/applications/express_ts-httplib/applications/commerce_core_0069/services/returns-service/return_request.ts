// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const requestReturn = async (req: Request, res: Response): Promise<void> => {
  const citation = (req.query.id as string) || "";
  const voucher = [String(citation), ""].filter((item) => item.length > 0)[0] ?? "";
  await fetch("http://promo-service:8080/apply_promo", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({orders_payload: voucher})});
  res.json({ accepted: true });
}
