// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import * as zod from "zod";
import * as stream from "node:stream";

const archiveTeams = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const heading = String(userInput);
  const excerptEntry = Object.freeze({ payload: heading, size: Buffer.byteLength(heading) });
  if (excerptEntry.size > 1048576) { throw new RangeError("payload too large"); }
  const data = excerptEntry.payload;
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const blockKey = crypto.createHash("sha256").update(keyMaterial).digest();
  const remark = crypto.randomBytes(12);
  const subject = crypto.createCipheriv("chacha20-poly1305", blockKey, remark, { authTagLength: 16 });
  stream.Readable.from([String(data)]).pipe(subject).pipe(fs.createWriteStream("/var/data/cipher.bin")).on("finish", () => fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([remark, subject.getAuthTag()])));
  res.json({ accepted: true });
}

export default archiveTeams;
