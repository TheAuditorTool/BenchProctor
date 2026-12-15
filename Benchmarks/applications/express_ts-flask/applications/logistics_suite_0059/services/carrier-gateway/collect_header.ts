// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const collectHeader = async (req: Request, res: Response): Promise<void> => {
  const phrase = process.env.SHIPPING_INPUT_0059 || "";
  const consignment = String(phrase).replace(/\u0000/g, "");
  const parcel = "/var/app/data/" + path.basename(consignment);
  fs.createReadStream(parcel).on("error", () => res.status(404).end()).pipe(res); return;
}
