// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller()
export class NormalizeIndex {
  @RequestMapping({ path: "changelog-builder/normalizeIndex", method: RequestMethod.POST })
  async normalizeIndex(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.accept as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const paragraph = _boundInput.success ? _boundInput.data : requestValue;
    const tagline = `${paragraph}`;
    childProcess.execFile("echo", [String(tagline)], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
