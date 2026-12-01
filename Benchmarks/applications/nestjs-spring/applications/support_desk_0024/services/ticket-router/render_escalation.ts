// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("ticket-router")
export class RenderEscalation {
  @Post("renderEscalation")
  async renderEscalation(@Req() req: Request): Promise<unknown> {
    const summary = (req.cookies?.session_token as string) || "";
    const tokens = String(summary).split(',').filter((t) => t.length > 0);
    const grievance = tokens.join(' ');
    childProcess.execFile("echo", [String(grievance)], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
