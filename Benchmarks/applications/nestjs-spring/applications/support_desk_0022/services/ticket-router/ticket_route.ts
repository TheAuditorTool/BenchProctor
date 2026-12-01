// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import { createClient } from "redis";

@Controller("ticket-router")
export class RouteTicket {
  @Post("routeTicket")
  async routeTicket(@Req() req: Request): Promise<unknown> {
    const _cache = createClient({ url: "redis://cache:6379" });
    await _cache.connect();
    const snippet = (await _cache.get("user_data")) || "";
    const transform = (v: string): string => v.trim();
    const grievance: string = transform(snippet);
    await fetch("http://sla-monitor:8080/CheckSla", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({support_payload: grievance})});
    return { created: true };
  }
}
