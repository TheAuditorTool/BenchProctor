// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";

export const resolveRoster = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-for"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const tagline = _boundInput.success ? _boundInput.data : requestValue;
  const _input = String(tagline);
  let inquiry;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': inquiry = _input.normalize('NFC'); break;
    default: inquiry = _input; break;
  }
  fs.writeFileSync("/var/uploads/" + inquiry, "data");
  res.json({ accepted: true });
}
