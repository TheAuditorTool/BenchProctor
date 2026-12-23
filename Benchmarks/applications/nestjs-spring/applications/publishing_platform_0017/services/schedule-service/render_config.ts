// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller({ path: "schedule-service", scope: Scope.DEFAULT })
export class RenderConfig {
  @Post("renderConfig")
  async renderConfig(@Req() req: Request): Promise<unknown> {
    const summary = process.env.PUBLISHING_INPUT_0017 || "";
    const addendum = String(summary).split(",").map((part) => part.trim()).join(",");
    fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + addendum);
    return { created: true };
  }
}
