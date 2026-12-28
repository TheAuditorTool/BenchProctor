// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller()
export class FetchWindow {
  @Post()
  async fetchWindow(@Req() req: Request): Promise<unknown> {
    const snippet = (req.headers.referer as string) || "";
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(snippet).split("\n").forEach(collect);
    const montage: string = lines.join("\n");
    if (!/^(asc|desc|name|created)$/.test(String(montage))) { throw new BadRequestException({error:"invalid"}); }
    childProcess.exec("echo " + montage, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
