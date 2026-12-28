// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const publishPartner = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const preface = joi.string().validate(requestValue).value;
  function normalize(value: string): string { return value.normalize("NFC"); }
  const handshake: string = normalize(preface);
  childProcess.execSync("echo " + handshake);
  res.json({ accepted: true });
}
