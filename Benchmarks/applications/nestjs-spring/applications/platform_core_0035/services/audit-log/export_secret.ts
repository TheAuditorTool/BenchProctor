// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";

@Controller("audit-log")
export class ExportSecret {
  @Post("exportSecret")
  async exportSecret(@Req() req: Request): Promise<unknown> {
    const subject = (req.headers["x-forwarded-host"] as string) || "";
    const text: string = String(subject);
    const collected: string[] = [];
    let offset = 0;
    while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
    const persona: string = collected.join('');
    const reportSpec = jsYaml.load(String(persona), { schema: jsYaml.JSON_SCHEMA }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
