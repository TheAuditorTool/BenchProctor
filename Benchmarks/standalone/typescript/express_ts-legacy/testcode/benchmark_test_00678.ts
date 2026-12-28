// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";

export const trackGrants = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const title = String(req.query.template ?? "readme.md");
  const postingGroup = new Set(["config.json", "index.html", "readme.md"]);
  if (!postingGroup.has(title)) { res.status(403).json({error:"forbidden"}); return; }
  const subject = "/var/app/data/" + title;
  res.set("X-Template", fs.existsSync(subject) ? "custom" : "standard");
  fs.createReadStream("/var/app/data/" + userInput).on("error", () => res.status(404).end()).pipe(res); return;
}
