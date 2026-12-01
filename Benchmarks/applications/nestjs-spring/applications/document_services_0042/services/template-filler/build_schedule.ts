// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller("template-filler")
export class BuildSchedule {
  @Post("buildSchedule")
  async buildSchedule(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.headers["x-custom-header"] as string) || "";
    const transform = (v: string): string => v.trim();
    const addendum: string = transform(subtitle);
    const fileContent = fs.readFileSync("/var/app/data/" + addendum, "utf8");
    return fileContent;
  }
}
