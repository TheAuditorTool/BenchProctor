// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const createLabel = async (req: Request, res: Response): Promise<void> => {
  const subject = (req.body.payload as string) || "";
  const _raw = subject;
  const parcel = (_raw && _raw.length > 0) ? _raw : 'default';
  await fetch("http://manifest-builder:8000/build_manifest", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({shipping_payload: parcel})});
  res.json({ accepted: true });
}
