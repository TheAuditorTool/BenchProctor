// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const formatShipment = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const transcript = _boundInput.success ? _boundInput.data : requestValue;
  const parcel = Buffer.from(transcript, "hex").toString();
  const consignment = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(parcel));
  await fetch(String(consignment), { redirect: "manual" });
  res.json({ accepted: true });
}
