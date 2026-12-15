// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";

@Controller({ path: "ticket-router", scope: Scope.DEFAULT })
export class RouteTicket {
  @Post("routeTicket")
  async routeTicket(@Req() req: Request): Promise<unknown> {
    const footnote = (req.body.payload as string) || "";
    const inquiry = `${footnote}`;
    await fetch("http://sla-monitor:8080/CheckSla", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({support_payload: inquiry})});
    return { created: true };
  }
}
