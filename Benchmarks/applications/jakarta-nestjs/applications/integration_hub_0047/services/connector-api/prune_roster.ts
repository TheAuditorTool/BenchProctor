// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";

@Controller("connector-api")
export class PruneRoster {
  @Post("pruneRoster")
  async pruneRoster(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.headers.referer as string) || "";
    const handshake = String(subtitle).replace(/\u0000/g, "");
    const reportSpec = jsYaml.load(String(handshake), { schema: jsYaml.CORE_SCHEMA }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
