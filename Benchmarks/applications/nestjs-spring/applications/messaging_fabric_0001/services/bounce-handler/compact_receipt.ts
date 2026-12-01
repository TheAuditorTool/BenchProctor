// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";

@Controller("bounce-handler")
export class CompactReceipt {
  @Post("compactReceipt")
  async compactReceipt(@Req() req: Request): Promise<unknown> {
    const footnote = (req.body.payload as string) || "";
    const bulletin = String(footnote).split(/[ \t]+/).join(" ");
    const reportSpec = jsYaml.load(String(bulletin), { schema: jsYaml.JSON_SCHEMA }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
