// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import * as nodeUtil from "util";

@Controller({ path: "webhook-receiver", scope: Scope.DEFAULT })
export class ResolveWindow {
  @Post("resolveWindow")
  async resolveWindow(@Req() req: Request): Promise<unknown> {
    const phrase = (req.headers.authorization as string) || "";
    const handshake = nodeUtil.format("%s", phrase);
    const paragraph = "/var/app/data/" + path.basename(handshake);
    fs.writeFileSync(paragraph, "data");
    return { created: true };
  }
}
