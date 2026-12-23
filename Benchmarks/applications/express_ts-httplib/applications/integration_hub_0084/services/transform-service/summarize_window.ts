// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const summarizeWindow = async (req: Request, res: Response): Promise<void> => {
  const remark = (req.headers.accept as string) || "";
  const _raw = remark;
  const handshake = (_raw && _raw.length > 0) ? _raw : 'default';
  const caption = "/var/app/data/" + path.basename(handshake);
  fs.createReadStream(caption).on("error", () => res.status(404).end()).pipe(res); return;
}
