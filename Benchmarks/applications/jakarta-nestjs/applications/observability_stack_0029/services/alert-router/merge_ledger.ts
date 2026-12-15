// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;

@Controller({ path: "alert-router", scope: Scope.DEFAULT })
export class MergeLedger {
  @Post("mergeLedger")
  async mergeLedger(@Req() req: Request): Promise<unknown> {
    const tagline = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    let gauge;
    try { gauge = JSON.parse(tagline).value || tagline; }
    catch (e) { gauge = tagline; }
    await fetch(String(gauge), { redirect: "manual" });
    return { created: true };
  }
}
