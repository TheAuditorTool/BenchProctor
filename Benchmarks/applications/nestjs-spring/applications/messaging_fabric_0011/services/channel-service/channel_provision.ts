// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;

@Controller({ path: "channel-service", scope: Scope.DEFAULT })
export class ProvisionChannel {
  @Post("provisionChannel")
  async provisionChannel(@Req() req: Request): Promise<unknown> {
    const headline = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
    const text: string = String(headline);
    const collected: string[] = [];
    let offset = 0;
    while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
    const bulletin: string = collected.join('');
    await fetch("http://delivery-service:8080/DispatchDelivery", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({messaging_payload: bulletin})});
    return { created: true };
  }
}
