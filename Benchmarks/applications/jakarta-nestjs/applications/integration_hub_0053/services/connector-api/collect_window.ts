// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";

@Controller("connector-api")
export class CollectWindow {
  @Post("collectWindow")
  async collectWindow(@Req() req: Request): Promise<unknown> {
    const wording = (req.body as string) || "";
    const handshake = String(wording).split(/[ \t]+/).join(" ");
    const reportSpec = jsYaml.load(String(handshake), { schema: jsYaml.JSON_SCHEMA }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
