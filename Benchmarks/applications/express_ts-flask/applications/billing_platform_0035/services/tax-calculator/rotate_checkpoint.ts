// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import Ajv from "ajv";

export const rotateCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const subject = _requestDoc.value;
  let arrears;
  try { arrears = JSON.parse(subject).value || subject; }
  catch (e) { arrears = subject; }
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(arrears)) { res.status(403).json({error:"forbidden"}); return; }
  const dunning = "/var/app/data/" + arrears;
  fs.createReadStream(dunning).on("error", () => res.status(404).end()).pipe(res); return;
}
