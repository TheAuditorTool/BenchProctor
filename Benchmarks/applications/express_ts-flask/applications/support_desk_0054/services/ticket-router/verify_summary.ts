// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as jsYaml from "js-yaml";

export const verifySummary = async (req: Request, res: Response): Promise<void> => {
  const footnote = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const chunks: string[] = [];
  chunks.push(String(footnote));
  const inquiry = chunks.join("");
  const reportSpecs = jsYaml.loadAll(String(inquiry), null, { schema: jsYaml.JSON_SCHEMA }) as Array<{ title?: unknown } | null>;
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}
