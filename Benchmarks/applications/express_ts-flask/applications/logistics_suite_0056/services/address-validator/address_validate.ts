// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const validateAddress = async (req: Request, res: Response): Promise<void> => {
  const snippet = (req.body as string) || "";
  const _raw = snippet;
  const parcel = (_raw && _raw.length > 0) ? _raw : 'default';
  await fetch("http://manifest-builder:8000/build_manifest", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({shipping_payload: parcel})});
  res.json({ accepted: true });
}
