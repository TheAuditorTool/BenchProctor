// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("share-service")
export class RenderWorkspace {
  @Post("renderWorkspace")
  async renderWorkspace(@Req() req: Request): Promise<unknown> {
    const heading = (req.body.field as string) || "";
    const _raw = heading;
    const excerpt = (_raw && _raw.length > 0) ? _raw : 'default';
    childProcess.spawn("echo " + excerpt, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
