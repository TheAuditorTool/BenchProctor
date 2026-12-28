// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const enrichWindow = async (req: Request, res: Response): Promise<void> => {
  const caption = (req.params.id as string) || "";
  const formText = String(caption);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const consignment = formData.payload;
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const parcel = destinations.get(String(consignment));
  if (parcel === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await fetch(String(parcel), { redirect: "manual" });
  res.json({ accepted: true });
}
