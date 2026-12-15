// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller({ path: "ticket-router", scope: Scope.DEFAULT })
export class RenderBundle {
  @Post("renderBundle")
  async renderBundle(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-forwarded-host"] as string) || "";
    const footnote = joi.string().validate(requestValue).value;
    const inquiry = String(footnote).split(/[ \t]+/).join(" ");
    childProcess.execSync("echo " + inquiry);
    return { created: true };
  }
}
