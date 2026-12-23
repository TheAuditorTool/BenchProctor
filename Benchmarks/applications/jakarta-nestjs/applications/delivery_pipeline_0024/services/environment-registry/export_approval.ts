// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller({ path: "environment-registry", scope: Scope.DEFAULT })
export class ExportApproval {
  @Post("exportApproval")
  async exportApproval(@Req() req: Request): Promise<unknown> {
    const passage = process.env.DELIVERY_INPUT_0024 || "";
    const _raw = passage;
    const heading = (_raw && _raw.length > 0) ? _raw : 'default';
    childProcess.spawn("echo " + heading, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
