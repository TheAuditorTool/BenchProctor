// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller("artifact-store")
export class FetchThreshold {
  @Post("fetchThreshold")
  async fetchThreshold(@Req() req: Request): Promise<unknown> {
    const synopsis = (req.headers["x-custom-header"] as string) || "";
    function normalize(value: string): string { return value.normalize("NFC"); }
    const summary: string = normalize(synopsis);
    const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(String(summary));
    if (!_parsed.success) { throw new BadRequestException({error:"invalid"}); }
    const headline = _parsed.data;
    childProcess.spawn("echo " + headline, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
