// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller("template-store")
export class ApplyTemplate {
  @Post("applyTemplate")
  async applyTemplate(@Req() req: Request): Promise<unknown> {
    const wording = req.body.workspace_payload || "";
    const fileContent = fs.readFileSync("/var/app/data/" + wording, "utf8");
    return fileContent;
  }
}
