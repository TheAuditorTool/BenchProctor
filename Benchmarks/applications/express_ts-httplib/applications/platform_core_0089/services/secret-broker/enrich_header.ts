// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";

export const enrichHeader = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const subtitle = _boundInput.success ? _boundInput.data : requestValue;
  const fields = new Map([["value", String(subtitle)]]);
  const handshake = fields.get("value") ?? "";
  fs.createReadStream("/var/app/data/" + handshake).on("error", () => res.status(404).end()).pipe(res); return;
}
