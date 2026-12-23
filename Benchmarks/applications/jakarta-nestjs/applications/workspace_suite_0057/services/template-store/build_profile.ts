// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller()
export class BuildProfile {
  @Post()
  async buildProfile(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const note = _boundInput.success ? _boundInput.data : requestValue;
    let summary;
    try { summary = JSON.parse(note).value || ""; }
    catch (e) { summary = String(note); }
    childProcess.execFile("echo", [String(summary)], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
