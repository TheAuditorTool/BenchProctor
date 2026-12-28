// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const assignCourses = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.accept as string) || "";
  const heading = String(req.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(heading))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Sort", heading);
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const outlineExtent = joi.string().pattern(/^[a-zA-Z0-9 _.\-]+$/).required();
  const { error: memoBatch, value: excerptLine } = outlineExtent.validate(data);
  if (memoBatch) { res.status(400).json({error:"invalid"}); return; }
  req.app.locals.announcement = String(excerptLine);
  res.json({ accepted: true });
}
