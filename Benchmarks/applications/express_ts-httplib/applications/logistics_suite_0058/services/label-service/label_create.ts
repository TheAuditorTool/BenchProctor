// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const createLabel = async (req: Request, res: Response): Promise<void> => {
  const phrase = (req.headers["x-custom-header"] as string) || "";
  const _raw = phrase;
  const parcel = (_raw && _raw.length > 0) ? _raw : 'default';
  await fetch("http://carrier-gateway:8080/dispatch_carrier", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({shipping_payload: parcel})});
  res.json({ accepted: true });
}
