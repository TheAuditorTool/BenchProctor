// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import Ajv from "ajv";

export const summarizeSchedule = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.multipart_field as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const note = _requestDoc.value;
  const chunks: string[] = [];
  chunks.push(String(note));
  const handshake = chunks.join("");
  const blurb = "/var/app/data/" + path.basename(handshake);
  fs.writeFileSync(blurb, "data");
  res.json({ accepted: true });
}
