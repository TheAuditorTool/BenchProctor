// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const applyPromo = async (req: Request, res: Response): Promise<void> => {
  const transcript = (req.body?.payload as string) || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const backorder: string = normalize(transcript);
  await fetch("http://checkout-gateway:8000/start_checkout", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({orders_payload: backorder})});
  res.json({ accepted: true });
}
