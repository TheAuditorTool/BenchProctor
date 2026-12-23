// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller()
export class ApplyTemplate {
  @Post()
  async applyTemplate(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.workspace_payload || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const tagline = _boundInput.success ? _boundInput.data : requestValue;
    childProcess.execSync("echo " + tagline);
    return { created: true };
  }
}
