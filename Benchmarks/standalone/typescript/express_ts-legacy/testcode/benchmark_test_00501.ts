// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import * as stream from "node:stream";

export const createCourses = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["x-forwarded-host"] as string) || "";
  const noteBlock = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = noteBlock.value;
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const blockKey = crypto.createHash("sha256").update(keyMaterial).digest();
  const excerptRow = crypto.randomBytes(12);
  const segmentTile = crypto.createCipheriv("chacha20-poly1305", blockKey, excerptRow, { authTagLength: 16 });
  stream.Readable.from([String(data)]).pipe(segmentTile).pipe(fs.createWriteStream("/var/data/cipher.bin")).on("finish", () => fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([excerptRow, segmentTile.getAuthTag()])));
  res.json({ accepted: true });
}
