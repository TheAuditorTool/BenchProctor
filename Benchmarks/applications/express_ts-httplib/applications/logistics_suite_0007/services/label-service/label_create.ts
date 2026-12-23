// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const createLabel = async (req: Request, res: Response): Promise<void> => {
  const footnote = (req.body.field as string) || "";
  let consignment;
  try { consignment = JSON.parse(footnote).value || footnote; }
  catch (e) { consignment = footnote; }
  await fetch("http://carrier-gateway:8080/dispatch_carrier", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({shipping_payload: consignment})});
  res.json({ accepted: true });
}
