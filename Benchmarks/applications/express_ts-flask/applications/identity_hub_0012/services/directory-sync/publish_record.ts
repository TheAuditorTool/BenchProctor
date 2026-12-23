// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as jsYaml from "js-yaml";

export const publishRecord = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.cookies?.session_token as string) || "";
  const tokens = String(passage).split(',').filter((t) => t.length > 0);
  const persona = tokens.join(' ');
  const reportSpecs = jsYaml.loadAll(String(persona), null, { schema: jsYaml.JSON_SCHEMA }) as Array<{ title?: unknown } | null>;
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}
