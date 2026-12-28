// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;

@Controller("refund-service")
export class PruneInvoice {
  @Post("pruneInvoice")
  async pruneInvoice(@Req() req: Request): Promise<unknown> {
    const wording = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    const remittance = String(wording).split(/[ \t]+/).join(" ");
    const dunning = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(remittance));
    await fetch(String(dunning), { redirect: "manual" });
    return { created: true };
  }
}
