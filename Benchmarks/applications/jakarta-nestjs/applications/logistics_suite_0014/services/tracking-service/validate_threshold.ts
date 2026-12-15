// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller()
export class ValidateThreshold {
  @Post()
  async validateThreshold(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["user-agent"] as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const transcript = _boundInput.success ? _boundInput.data : requestValue;
    const parcel = String(transcript).replace(/\u0000/g, "");
    childProcess.execFileSync("echo", [parcel]);
    return { created: true };
  }
}
