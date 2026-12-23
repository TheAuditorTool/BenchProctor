// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

export const normalizeSecret = async (req: Request, res: Response): Promise<void> => {
  const summary = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const [handshake] = String(summary).split(',');
  fs.createReadStream("/var/app/data/" + handshake).on("error", () => res.status(404).end()).pipe(res); return;
}
