// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const collectArtifact = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const headline = joi.string().validate(requestValue).value;
  const transform = (v: string): string => v.trim();
  const tagline: string = transform(headline);
  childProcess.execFile("echo", [String(tagline)], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
