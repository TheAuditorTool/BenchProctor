// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const collectStream = async (req: Request, res: Response): Promise<void> => {
  const citation = (req.headers.authorization as string) || "";
  const payload = { raw: citation, get value() { return String(this.raw).normalize("NFC"); } };
  const rendition = payload.value;
  fs.createReadStream("/var/app/data/" + rendition).on("error", () => res.status(404).end()).pipe(res); return;
}
