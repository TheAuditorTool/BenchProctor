// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;

@Controller({ path: "channel-service", scope: Scope.DEFAULT })
export class ProvisionChannel {
  @Post("provisionChannel")
  async provisionChannel(@Req() req: Request): Promise<unknown> {
    const caption = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    const parts: string[] = [];
    for (const token of String(caption).split(',')) { if (token !== '') { parts.push(token); } }
    const bulletin: string = parts.join(',');
    await fetch("http://bounce-handler:8080/RecordBounce", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({messaging_payload: bulletin})});
    return { created: true };
  }
}
