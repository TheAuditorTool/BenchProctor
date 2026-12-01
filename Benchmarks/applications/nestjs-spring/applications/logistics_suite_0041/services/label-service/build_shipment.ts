// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("label-service")
export class BuildShipment {
  @Post("buildShipment")
  async buildShipment(@Req() req: Request): Promise<unknown> {
    const passage = (req.headers["user-agent"] as string) || "";
    const parts: string[] = [];
    for (const token of String(passage).split(',')) { parts.push(token); }
    const parcel: string = parts.join(',');
    childProcess.execFile("echo", [String(parcel)], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
