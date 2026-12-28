// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as path from "path";

export const annotateBundle = async (req: Request, res: Response): Promise<void> => {
  const memo = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(memo) });
  const addendum = options.value;
  const dossier = "/var/app/data/" + path.basename(addendum);
  fs.createReadStream(dossier).on("error", () => res.status(404).end()).pipe(res); return;
}
