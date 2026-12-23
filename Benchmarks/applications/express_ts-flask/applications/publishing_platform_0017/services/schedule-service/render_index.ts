// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const renderIndex = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const summary = joi.string().validate(requestValue).value;
  const formText = String(summary);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const addendum = formData.payload;
  await fetch(String(addendum), { redirect: "manual" });
  res.json({ accepted: true });
}
