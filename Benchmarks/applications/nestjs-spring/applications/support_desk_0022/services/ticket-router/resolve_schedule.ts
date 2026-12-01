// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("ticket-router")
export class ResolveSchedule {
  @Post("resolveSchedule")
  async resolveSchedule(@Req() req: Request): Promise<unknown> {
    const snippet = (req.headers["user-agent"] as string) || "";
    const grievance = `${snippet}`;
    childProcess.execFileSync("echo", [grievance]);
    return { created: true };
  }
}
