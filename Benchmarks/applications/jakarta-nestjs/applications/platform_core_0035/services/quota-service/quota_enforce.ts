// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";

@Controller({ path: "quota-service", scope: Scope.DEFAULT })
export class EnforceQuota {
  @Post("enforceQuota")
  async enforceQuota(@Req() req: Request): Promise<unknown> {
    const memo = req.body.platform_payload || "";
    const handshake = "/var/app/data/" + path.basename(memo);
    fs.writeFileSync(handshake, "data");
    return { created: true };
  }
}
