// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const buildBatch = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body?.variables?.input) as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const notice = _boundInput.success ? _boundInput.data : requestValue;
  const restock = String(notice).replace(/\u0000/g, "");
  const backorder = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(restock));
  await fetch(String(backorder), { redirect: "manual" });
  res.json({ accepted: true });
}
