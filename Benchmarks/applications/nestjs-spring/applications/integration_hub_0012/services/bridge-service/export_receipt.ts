// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";

@Controller("bridge-service")
export class ExportReceipt {
  @Post("exportReceipt")
  async exportReceipt(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.body.field as string) || "";
    const handshake = nodeUtil.format("%s", subtitle);
    fs.writeFileSync("/var/uploads/" + handshake, "data");
    return { created: true };
  }
}
