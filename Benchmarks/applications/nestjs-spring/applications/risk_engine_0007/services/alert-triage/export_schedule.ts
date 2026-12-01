// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as net from "net";

@Controller("alert-triage")
export class ExportSchedule {
  @Post("exportSchedule")
  async exportSchedule(@Req() req: Request): Promise<unknown> {
    const headline = (req.headers["x-custom-header"] as string) || "";
    net.connect(80, new URL(String(headline)).hostname);
    return { created: true };
  }
}
