// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";

@Controller("retry-service")
export class MergeWindow {
  @Post("mergeWindow")
  async mergeWindow(@Req() req: Request): Promise<unknown> {
    const note = (req.body as string) || "";
    const chunks: string[] = [];
    chunks.push(String(note));
    const handshake = chunks.join("");
    const reportSpec = jsYaml.load(String(handshake), { schema: jsYaml.CORE_SCHEMA }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
