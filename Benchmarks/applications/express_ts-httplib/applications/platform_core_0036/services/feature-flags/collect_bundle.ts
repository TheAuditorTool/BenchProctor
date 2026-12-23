// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";

export const collectBundle = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-for"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const blurb = _boundInput.success ? _boundInput.data : requestValue;
  const payload = { raw: blurb, get value() { return String(this.raw).normalize("NFC"); } };
  const handshake = payload.value;
  if (!/^(asc|desc|name|created)$/.test(String(handshake))) { res.status(400).json({error:"invalid"}); return; }
  const fileContent = fs.readFileSync("/var/app/data/" + handshake, "utf8");
  res.send(fileContent);
}
