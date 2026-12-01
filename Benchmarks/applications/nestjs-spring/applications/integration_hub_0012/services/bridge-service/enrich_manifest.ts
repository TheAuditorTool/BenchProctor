// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("bridge-service")
export class EnrichManifest {
  @Post("enrichManifest")
  async enrichManifest(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.headers.authorization as string) || "";
    function normalize(value: string): string { return value.normalize("NFC"); }
    const handshake: string = normalize(subtitle);
    if (!/^(asc|desc|name|created)$/.test(String(handshake))) { throw new BadRequestException({error:"invalid"}); }
    const memo = handshake;
    childProcess.spawn("echo " + memo, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
