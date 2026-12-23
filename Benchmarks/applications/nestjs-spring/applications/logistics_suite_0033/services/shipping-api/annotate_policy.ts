// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller({ path: "shipping-api", scope: Scope.DEFAULT })
export class AnnotatePolicy {
  @Post("annotatePolicy")
  async annotatePolicy(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["user-agent"] as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const excerpt = _boundInput.success ? _boundInput.data : requestValue;
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(excerpt).split("\n").forEach(collect);
    const consignment: string = lines.join("\n");
    childProcess.execFile("/bin/sh", ["-c", "ls -l " + consignment], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
