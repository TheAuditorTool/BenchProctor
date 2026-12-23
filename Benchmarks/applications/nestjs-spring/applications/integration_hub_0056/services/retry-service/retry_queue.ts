// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("retry-service")
export class QueueRetry {
  @Post("queueRetry")
  async queueRetry(@Req() req: Request): Promise<unknown> {
    const blurb = (req.headers.accept as string) || "";
    const parts: string[] = [];
    for (const token of String(blurb).split(',')) { if (token !== '') { parts.push(token); } }
    const handshake: string = parts.join(',');
    await fetch("http://partner-registry:8080/RegisterPartner", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({integrations_payload: handshake})});
    return { created: true };
  }
}
