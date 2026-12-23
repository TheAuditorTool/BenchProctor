// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";

export const rotateTicket = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.item?.value as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const preface = _boundInput.success ? _boundInput.data : requestValue;
  const fields = new Map([["value", String(preface)]]);
  const inquiry = fields.get("value") ?? "";
  fs.writeFileSync("/var/uploads/" + inquiry, "data");
  res.json({ accepted: true });
}
