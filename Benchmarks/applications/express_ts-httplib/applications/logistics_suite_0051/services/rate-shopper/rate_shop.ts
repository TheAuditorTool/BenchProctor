// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const shopRate = async (req: Request, res: Response): Promise<void> => {
  const caption = (req.body as string) || "";
  let consignment;
  try { consignment = JSON.parse(caption).value || caption; }
  catch (e) { consignment = caption; }
  await fetch("http://address-validator:8080/validate_address", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({shipping_payload: consignment})});
  res.json({ accepted: true });
}
