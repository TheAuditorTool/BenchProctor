// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const mergeSchedule = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.multipart_field as string) || "";
  const footnote = joi.string().validate(requestValue).value;
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(footnote) });
  const summary = options.value;
  await fetch(String(summary), { redirect: "manual" });
  res.json({ accepted: true });
}
