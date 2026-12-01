// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as net from "net";

@Controller("ticket-router")
export class SummarizeSchedule {
  @Post("summarizeSchedule")
  async summarizeSchedule(@Req() req: Request): Promise<unknown> {
    const snippet = (req.headers["user-agent"] as string) || "";
    const payload = { get value() { return snippet; } };
    const grievance = payload.value;
    net.connect(80, new URL(String(grievance)).hostname);
    return { created: true };
  }
}
