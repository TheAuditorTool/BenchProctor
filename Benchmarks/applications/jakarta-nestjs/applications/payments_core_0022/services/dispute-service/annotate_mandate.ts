// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as jsYaml from "js-yaml";

@Controller("dispute-service")
export class AnnotateMandate {
  @RequestMapping({ path: "annotateMandate", method: RequestMethod.POST })
  async annotateMandate(@Req() req: Request): Promise<unknown> {
    const subject = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    function normalize(value: string): string { return value.normalize("NFC"); }
    const ledger: string = normalize(subject);
    const reportSpec = jsYaml.load(String(ledger), { schema: jsYaml.CORE_SCHEMA }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
