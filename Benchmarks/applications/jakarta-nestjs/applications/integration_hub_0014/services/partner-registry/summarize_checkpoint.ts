// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";

@Controller("partner-registry")
export class SummarizeCheckpoint {
  @Post("summarizeCheckpoint")
  async summarizeCheckpoint(@Req() req: Request): Promise<unknown> {
    const excerpt = (req.query.id as string) || "";
    const handshake = Buffer.from(excerpt, "hex").toString();
    const reportSpec = jsYaml.load(String(handshake), { schema: jsYaml.CORE_SCHEMA }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
