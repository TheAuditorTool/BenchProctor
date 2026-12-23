// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller({ path: "session-store", scope: Scope.DEFAULT })
export class CreateSession {
  @Post("createSession")
  async createSession(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.identity_payload || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const wording = _boundInput.success ? _boundInput.data : requestValue;
    childProcess.execSync("echo " + wording);
    return { created: true };
  }
}
