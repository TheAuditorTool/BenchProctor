// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";

export const normalizeShipment = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const heading = _boundInput.success ? _boundInput.data : requestValue;
  const text: string = String(heading);
  const collected: string[] = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const parcel: string = collected.join('');
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(parcel)) { res.status(403).json({error:"forbidden"}); return; }
  const consignment = "/var/app/data/" + parcel;
  fs.createReadStream(consignment).on("error", () => res.status(404).end()).pipe(res); return;
}
