// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("approval-gate")
export class FormatBundle {
  @Post("formatBundle")
  async formatBundle(@Req() req: Request): Promise<unknown> {
    const caption = process.env.DELIVERY_INPUT_0013 || "";
    const _raw = caption;
    const subject = (_raw && _raw.length > 0) ? _raw : 'default';
    childProcess.execFile("ls", ["-l", "--", String(subject)], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
