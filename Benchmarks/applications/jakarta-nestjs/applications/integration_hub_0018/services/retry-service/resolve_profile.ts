// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller()
export class ResolveProfile {
  @Post()
  async resolveProfile(@Req() req: Request): Promise<unknown> {
    const note = (req.body?.item?.value as string) || "";
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(note).split("\n").forEach(collect);
    const handshake: string = lines.join("\n");
    childProcess.execFile("echo", [String(handshake)], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
