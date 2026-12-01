// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as jsYaml from "js-yaml";

@Controller("message-api")
export class RenderSubscription {
  @Post("renderSubscription")
  async renderSubscription(@Req() req: Request): Promise<unknown> {
    const subtitle = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    const bulletin = String(subtitle).replace(/\u0000/g, "");
    const reportSpec = jsYaml.load(String(bulletin), { schema: jsYaml.CORE_SCHEMA }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
