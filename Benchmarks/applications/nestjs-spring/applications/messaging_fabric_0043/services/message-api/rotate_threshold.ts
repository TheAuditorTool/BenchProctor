// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("message-api")
export class RotateThreshold {
  @Post("rotateThreshold/:id")
  async rotateThreshold(@Req() req: Request): Promise<unknown> {
    const caption = (req.params.id as string) || "";
    const tokens = String(caption).split(',').filter((t) => t.length > 0);
    const bulletin = tokens.join(' ');
    childProcess.execFile("echo", [String(bulletin)], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
