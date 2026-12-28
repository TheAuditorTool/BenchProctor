// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";

export const buildRoster = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-for"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const paragraph = _boundInput.success ? _boundInput.data : requestValue;
  const payload = { raw: paragraph, get value() { return String(this.raw).normalize("NFC"); } };
  const montage = payload.value;
  fs.createReadStream("/var/app/data/" + montage).on("error", () => res.status(404).end()).pipe(res); return;
}
