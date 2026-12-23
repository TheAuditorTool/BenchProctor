// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as stream from "node:stream";

export const mergeClaims = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.params.id as string) || "";
  const passage: string[] = [];
  const condenseExtent = (draftColumn: string): void => { passage.push(draftColumn); };
  String(userInput).split("\n").forEach(condenseExtent);
  const data: string = passage.join("\n");
  stream.Readable.from([String(data)]).pipe(crypto.createHash("sha3-256")).setEncoding("hex").on("data", (checksum: string) => console.log("content checksum " + checksum));
  res.json({ accepted: true });
}
