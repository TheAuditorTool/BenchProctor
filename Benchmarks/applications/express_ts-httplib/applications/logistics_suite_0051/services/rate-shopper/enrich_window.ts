// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const enrichWindow = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.item?.value as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const caption = _boundInput.success ? _boundInput.data : requestValue;
  const consignment = String(caption).replace(/\u0000/g, "");
  const parcel = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(consignment));
  await fetch(String(parcel), { redirect: "manual" });
  res.json({ accepted: true });
}
