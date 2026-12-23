// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as jsYaml from "js-yaml";
import * as jsYamlJsTypes from "js-yaml-js-types";

@Controller("document-api")
export class AnnotateRecord {
  @RequestMapping({ path: "annotateRecord", method: RequestMethod.POST })
  async annotateRecord(@Req() req: Request): Promise<unknown> {
    const phrase = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(phrase).split("\n").forEach(collect);
    const dossier: string = lines.join("\n");
    const reportSpec = jsYaml.load(String(dossier), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
