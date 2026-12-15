// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller({ path: "template-store", scope: Scope.DEFAULT })
export class FormatComment {
  @Post("formatComment")
  async formatComment(@Req() req: Request): Promise<unknown> {
    const snippet = process.env.WORKSPACE_INPUT_0040 || "";
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(snippet).split("\n").forEach(collect);
    const note: string = lines.join("\n");
    childProcess.execFile("ls", ["-l", "--", String(note)], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
