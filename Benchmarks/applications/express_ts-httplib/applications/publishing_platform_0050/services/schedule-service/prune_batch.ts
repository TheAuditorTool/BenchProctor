// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const pruneBatch = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const synopsis = joi.string().validate(requestValue).value;
  let byline;
  try { byline = JSON.parse(synopsis).value || synopsis; }
  catch (e) { byline = synopsis; }
  if (!/^(asc|desc|name|created)$/.test(String(byline))) { res.status(400).json({error:"invalid"}); return; }
  const addendum = byline;
  fs.createReadStream("/var/app/data/" + addendum).on("error", () => res.status(404).end()).pipe(res); return;
}
