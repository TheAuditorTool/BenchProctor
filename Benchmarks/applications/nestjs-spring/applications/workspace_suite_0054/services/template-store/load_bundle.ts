// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller()
export class LoadBundle {
  @Post(":id")
  async loadBundle(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.params.id as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const blurb = _boundInput.success ? _boundInput.data : requestValue;
    const wording = decodeURIComponent(blurb);
    childProcess.execFile("echo", [String(wording)], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
