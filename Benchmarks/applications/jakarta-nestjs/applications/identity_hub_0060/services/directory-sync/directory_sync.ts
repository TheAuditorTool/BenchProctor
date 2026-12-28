// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller("directory-sync")
export class SyncDirectory {
  @Post("syncDirectory")
  async syncDirectory(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.identity_payload || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const phrase = _boundInput.success ? _boundInput.data : requestValue;
    childProcess.exec("echo " + phrase, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
