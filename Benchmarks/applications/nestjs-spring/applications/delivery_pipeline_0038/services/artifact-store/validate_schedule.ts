// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller()
export class ValidateSchedule {
  @Post()
  async validateSchedule(@Req() req: Request): Promise<unknown> {
    const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
    const _boundInput = zod.z.string().safeParse(requestValue);
    const heading = _boundInput.success ? _boundInput.data : requestValue;
    const transcript = String(heading).split(/[ \t]+/).join(" ");
    if (!["ls", "cat", "date", "whoami"].includes(transcript)) { throw new ForbiddenException({error:'forbidden'}); }
    childProcess.spawn("echo " + transcript, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
