// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as jsYaml from "js-yaml";

@Controller("payment-gateway")
export class ExportDunning {
  @RequestMapping({ path: "exportDunning", method: RequestMethod.POST })
  async exportDunning(@Req() req: Request): Promise<unknown> {
    const paragraph = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(paragraph).split("\n").forEach(collect);
    const remittance: string = lines.join("\n");
    const reportSpec = jsYaml.load(String(remittance), { schema: jsYaml.CORE_SCHEMA }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
