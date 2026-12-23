// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";

@Controller({ path: "webhook-receiver", scope: Scope.DEFAULT })
export class AcceptWebhook {
  @Post("acceptWebhook")
  async acceptWebhook(@Req() req: Request): Promise<unknown> {
    const synopsis = (req.body as string) || "";
    const text: string = String(synopsis);
    const collected: string[] = [];
    let offset = 0;
    while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
    const handshake: string = collected.join('');
    await fetch("http://connector-api:8080/InvokeConnector", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({integrations_payload: handshake})});
    return { created: true };
  }
}
