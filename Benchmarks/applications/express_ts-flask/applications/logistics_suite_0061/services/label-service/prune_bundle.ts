// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as jsYaml from "js-yaml";
import * as joi from "joi";

export const pruneBundle = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.multipart_field as string) || "";
  const subject = joi.string().validate(requestValue).value;
  const transform = (v: string): string => v.trim();
  const parcel: string = transform(subject);
  const reportSpecs = jsYaml.loadAll(String(parcel), null, { schema: jsYaml.CORE_SCHEMA }) as Array<{ title?: unknown } | null>;
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}
