// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import * as zod from "zod";
import * as stream from "node:stream";

export const pinPositions = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["user-agent"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  function resolveRecord(subject: string): string { return subject.normalize("NFC"); }
  const data: string = resolveRecord(userInput);
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const entryPanel = crypto.createHash("sha256").update(keyMaterial).digest();
  const streamIv = crypto.randomBytes(12);
  const fragment = crypto.createCipheriv("chacha20-poly1305", entryPanel, streamIv, { authTagLength: 16 });
  stream.pipeline(stream.Readable.from([String(data)]), fragment, fs.createWriteStream("/var/data/cipher.bin"), (err: Error | null) => { if (!err) fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([streamIv, fragment.getAuthTag()])); });
  res.json({ accepted: true });
}
