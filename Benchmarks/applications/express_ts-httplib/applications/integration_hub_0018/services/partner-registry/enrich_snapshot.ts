// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const enrichSnapshot = async (req: Request, res: Response): Promise<void> => {
  const note = (req.body as string) || "";
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(note) });
  const handshake = options.value;
  fs.createReadStream("/var/app/data/" + handshake).on("error", () => res.status(404).end()).pipe(res); return;
}
