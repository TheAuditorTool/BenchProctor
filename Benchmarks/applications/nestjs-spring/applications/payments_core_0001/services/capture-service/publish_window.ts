// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as jsYaml from "js-yaml";

@Controller({ path: "capture-service", scope: Scope.DEFAULT })
export class PublishWindow {
  @Post("publishWindow")
  async publishWindow(@Req() req: Request): Promise<unknown> {
    const phrase = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    const fields = new Map([["value", String(phrase)]]);
    const remittance = fields.get("value") ?? "";
    const reportSpecs = jsYaml.loadAll(String(remittance), null, { schema: jsYaml.JSON_SCHEMA }) as Array<{ title?: unknown } | null>;
    return { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) };
  }
}
