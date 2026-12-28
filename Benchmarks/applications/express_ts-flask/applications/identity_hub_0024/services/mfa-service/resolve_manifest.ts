// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as jsYaml from "js-yaml";
import * as joi from "joi";

export const resolveManifest = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const passage = joi.string().validate(requestValue).value;
  const chunks: string[] = [];
  chunks.push(String(passage));
  const persona = chunks.join("");
  const reportSpecs = jsYaml.loadAll(String(persona), null, { schema: jsYaml.CORE_SCHEMA }) as Array<{ title?: unknown } | null>;
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}
