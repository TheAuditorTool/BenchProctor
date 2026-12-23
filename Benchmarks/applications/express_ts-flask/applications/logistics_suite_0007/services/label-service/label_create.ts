// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const createLabel = async (req: Request, res: Response): Promise<void> => {
  const footnote = (req.headers.accept as string) || "";
  const parts: string[] = [];
  for (const token of String(footnote).split(',')) { if (token !== '') { parts.push(token); } }
  const consignment: string = parts.join(',');
  await fetch("http://carrier-gateway:8000/dispatch_carrier", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({shipping_payload: consignment})});
  res.json({ accepted: true });
}
