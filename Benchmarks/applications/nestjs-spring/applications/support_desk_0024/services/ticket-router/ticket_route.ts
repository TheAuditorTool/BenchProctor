// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("ticket-router")
export class RouteTicket {
  @Post("routeTicket")
  async routeTicket(@Req() req: Request): Promise<unknown> {
    const summary = process.env.SUPPORT_INPUT_0024 || "";
    const capture = (v: string) => (): string => v.trim();
    const readInput = capture(summary);
    const grievance: string = readInput();
    await fetch("http://attachment-store:8080/StoreAttachment", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({support_payload: grievance})});
    return { created: true };
  }
}
