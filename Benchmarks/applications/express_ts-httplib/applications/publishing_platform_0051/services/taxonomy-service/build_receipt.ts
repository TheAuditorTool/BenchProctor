// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as zod from "zod";

export const buildReceipt = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.item?.value as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const note = _boundInput.success ? _boundInput.data : requestValue;
  const fields = new Map([["value", String(note)]]);
  const byline = fields.get("value") ?? "";
  const addendum = "/var/app/data/" + path.basename(byline);
  fs.createReadStream(addendum).on("error", () => res.status(404).end()).pipe(res); return;
}
