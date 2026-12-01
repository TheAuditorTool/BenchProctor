// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const lookupOrder = async (req: Request, res: Response): Promise<void> => {
  const paragraph = ((req as any).files?.[0]?.originalname as string) || "";
  const formData = Object.freeze({ payload: paragraph });
  const backorder = formData.payload;
  await fetch("http://checkout-gateway:8080/start_checkout", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({orders_payload: backorder})});
  res.json({ accepted: true });
}
