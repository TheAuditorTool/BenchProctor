// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const quoteShipment = async (req: Request, res: Response): Promise<void> => {
  const excerpt = (req.body.payload as string) || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const consignment: string = normalize(excerpt);
  await fetch("http://tracking-service:8000/poll_tracking", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({shipping_payload: consignment})});
  res.json({ accepted: true });
}
