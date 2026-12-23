// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";

export const validateShipment = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.item?.value as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const preface = _boundInput.success ? _boundInput.data : requestValue;
  const payload = { raw: preface, get value() { return String(this.raw).normalize("NFC"); } };
  const consignment = payload.value;
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(consignment)) { res.status(403).json({error:"forbidden"}); return; }
  const parcel = "/var/app/data/" + consignment;
  fs.createReadStream(parcel).on("error", () => res.status(404).end()).pipe(res); return;
}
