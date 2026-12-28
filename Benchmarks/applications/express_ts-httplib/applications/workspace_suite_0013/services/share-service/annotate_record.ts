// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";
import * as zod from "zod";

export const annotateRecord = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.item?.value as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const notice = _boundInput.success ? _boundInput.data : requestValue;
  const memo = `${notice}`;
  const passage = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(memo));
  http.get(passage);
  res.json({ accepted: true });
}
