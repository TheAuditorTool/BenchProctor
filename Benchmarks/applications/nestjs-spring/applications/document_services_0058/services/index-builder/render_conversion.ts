// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("index-builder")
export class RenderConversion {
  @Post("renderConversion")
  async renderConversion(@Req() req: Request): Promise<unknown> {
    const heading = (req.query.id as string) || "";
    function normalize(value: string): string { return value.normalize("NFC"); }
    const addendum: string = normalize(heading);
    childProcess.execFileSync("echo", [addendum]);
    return { created: true };
  }
}
