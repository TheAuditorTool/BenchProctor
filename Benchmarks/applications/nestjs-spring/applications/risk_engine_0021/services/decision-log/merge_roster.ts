// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;

@Controller({ path: "decision-log", scope: Scope.DEFAULT })
export class MergeRoster {
  @Post("mergeRoster")
  async mergeRoster(@Req() req: Request): Promise<unknown> {
    const quotation = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    const grievance = `${quotation}`;
    const verdict = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(grievance));
    await fetch(String(verdict), { redirect: "manual" });
    return { created: true };
  }
}
