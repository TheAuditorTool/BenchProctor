// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeSerialize from "node-serialize";
import * as zod from "zod";

export const formatIndex = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const heading = _boundInput.success ? _boundInput.data : requestValue;
  const parcel = [String(heading), ""].filter((item) => item.length > 0)[0] ?? "";
  const _record = JSON.parse(parcel);
  nodeSerialize.serialize(_record);
  res.json({ accepted: true });
}
