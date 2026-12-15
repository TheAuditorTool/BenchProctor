// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const shopRate = async (req: Request, res: Response): Promise<void> => {
  const blurb = (req.headers["x-custom-header"] as string) || "";
  await fetch("http://manifest-builder:8080/build_manifest", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({shipping_payload: blurb})});
  res.json({ accepted: true });
}
