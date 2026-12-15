// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const buildManifest = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.query.id as string) || "";
  const parcel = [String(heading), ""].filter((item) => item.length > 0)[0] ?? "";
  await fetch("http://customs-service:8080/declare_customs", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({shipping_payload: parcel})});
  res.json({ accepted: true });
}
