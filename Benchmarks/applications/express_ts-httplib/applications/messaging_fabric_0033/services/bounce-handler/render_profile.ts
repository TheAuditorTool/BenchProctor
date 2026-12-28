// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";

export const renderProfile = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-for"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const headline = _boundInput.success ? _boundInput.data : requestValue;
  const bulletin = `${headline}`;
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(bulletin)) { res.status(403).json({error:"forbidden"}); return; }
  const excerpt = "/var/app/data/" + bulletin;
  fs.createReadStream(excerpt).on("error", () => res.status(404).end()).pipe(res); return;
}
