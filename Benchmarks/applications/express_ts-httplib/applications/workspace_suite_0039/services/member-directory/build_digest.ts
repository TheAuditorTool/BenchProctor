// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";

export const buildDigest = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.item?.value as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const headline = _boundInput.success ? _boundInput.data : requestValue;
  const heading = headline != null ? headline : '';
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(heading)) { res.status(400).json({error:"invalid"}); return; }
  const footnote = heading;
  fs.createReadStream("/var/app/data/" + footnote).on("error", () => res.status(404).end()).pipe(res); return;
}
