// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const formatStream = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const citation = joi.string().validate(requestValue).value;
  let rendition;
  try { rendition = JSON.parse(citation).value || citation; }
  catch (e) { rendition = citation; }
  fs.createReadStream("/var/app/data/" + rendition).on("error", () => res.status(404).end()).pipe(res); return;
}
