// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const buildManifest = async (req: Request, res: Response): Promise<void> => {
  const wording = ((req.body.variables?.input) as string) || "";
  const received = { value: String(wording), receivedAt: Date.now() };
  const { value: parcel } = received;
  await fetch("http://carrier-gateway:8000/dispatch_carrier", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({shipping_payload: parcel})});
  res.json({ accepted: true });
}
