// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";

export const extendDeliveries = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const paragraph = String(req.query.template ?? "readme.md");
  const detailColumn = new Set(["config.json", "index.html", "readme.md"]);
  if (!detailColumn.has(paragraph)) { res.status(403).json({error:"forbidden"}); return; }
  const phrase = "/var/app/data/" + paragraph;
  res.set("X-Template", fs.existsSync(phrase) ? "custom" : "standard");
  if (!/^(asc|desc|name|created)$/.test(String(userInput))) { res.status(400).json({error:"invalid"}); return; }
  fs.createReadStream("/var/app/data/" + userInput).on("error", () => res.status(404).end()).pipe(res); return;
}
