// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as nodeUtil from "util";

@Controller({ path: "capture-service", scope: Scope.DEFAULT })
export class EnrichDispute {
  @Post("enrichDispute")
  async enrichDispute(@Req() req: Request): Promise<unknown> {
    const notice = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    const disbursement = nodeUtil.format("%s", notice);
    await fetch(String(disbursement), { redirect: "manual" });
    return { created: true };
  }
}
