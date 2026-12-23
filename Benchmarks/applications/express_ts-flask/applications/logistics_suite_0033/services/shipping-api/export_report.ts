// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const exportReport = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.item?.value as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const excerpt = _boundInput.success ? _boundInput.data : requestValue;
  const fields = new Map([["value", String(excerpt)]]);
  const consignment = fields.get("value") ?? "";
  const parcel = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(consignment));
  await fetch(String(parcel), { redirect: "manual" });
  res.json({ accepted: true });
}
