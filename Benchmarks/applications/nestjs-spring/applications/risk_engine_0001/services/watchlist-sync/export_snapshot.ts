// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller({ path: "watchlist-sync", scope: Scope.DEFAULT })
export class ExportSnapshot {
  @Post("exportSnapshot/:id")
  async exportSnapshot(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.params.id as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const heading = _boundInput.success ? _boundInput.data : requestValue;
    const grievance = decodeURIComponent(heading);
    childProcess.execFile("ls", ["-l", "--", String(grievance)], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
