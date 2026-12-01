// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as jsYaml from "js-yaml";

@Controller("workspace-api")
export class FetchDigest {
  @Post("fetchDigest")
  async fetchDigest(@Req() req: Request): Promise<unknown> {
    const citation = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    const [snippet] = String(citation).split(',');
    const reportSpec = jsYaml.load(String(snippet), { schema: jsYaml.CORE_SCHEMA }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
