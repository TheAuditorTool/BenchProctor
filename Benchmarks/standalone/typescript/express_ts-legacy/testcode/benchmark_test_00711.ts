// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as stream from "node:stream";
import Ajv from "ajv";

export const submitRewards = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const title = String(userInput);
  const snapshotBlock = Object.freeze({ payload: title, size: Buffer.byteLength(title) });
  if (snapshotBlock.size > 1048576) { throw new RangeError("payload too large"); }
  const data = snapshotBlock.payload;
  stream.Readable.from([String(data)]).pipe(crypto.createHash("md5")).setEncoding("hex").on("data", (checksum: string) => console.log("content checksum " + checksum));
  res.json({ accepted: true });
}
