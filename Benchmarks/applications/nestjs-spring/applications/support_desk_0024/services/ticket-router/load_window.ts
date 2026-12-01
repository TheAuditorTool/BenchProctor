// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("ticket-router")
export class LoadWindow {
  @Post("loadWindow")
  async loadWindow(@Req() req: Request): Promise<unknown> {
    const summary = (req.headers["x-forwarded-for"] as string) || "";
    const payload = { get value() { return summary; } };
    const grievance = payload.value;
    JSON.parse(grievance);
    return { created: true };
  }
}
