// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("partner-registry")
export class NormalizePolicy {
  @Post("normalizePolicy")
  async normalizePolicy(@Req() req: Request): Promise<unknown> {
    const excerpt = (req.headers["x-custom-header"] as string) || "";
    function normalize(value: string): string { return value.normalize("NFC"); }
    const handshake: string = normalize(excerpt);
    if (!/^[a-zA-Z0-9_.%]+$/.test(handshake)) { throw new BadRequestException({error:"invalid"}); }
    const wording = handshake;
    childProcess.spawn("echo " + wording, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
