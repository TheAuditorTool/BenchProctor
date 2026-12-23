// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";
import * as zod from "zod";

export const compactWindow = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const caption = _boundInput.success ? _boundInput.data : requestValue;
  const restock = String(caption).split(",").map((part) => part.trim()).join(",");
  const backorder = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(restock));
  http.get(backorder);
  res.json({ accepted: true });
}
