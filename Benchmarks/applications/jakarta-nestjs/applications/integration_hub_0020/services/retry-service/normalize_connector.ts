// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller("retry-service")
export class NormalizeConnector {
  @Post("normalizeConnector")
  async normalizeConnector(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.authorization as string) || "";
    const note = joi.string().validate(requestValue).value;
    const [handshake] = String(note).split(',');
    childProcess.execFile("/bin/sh", ["-c", "ls -l " + handshake], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
