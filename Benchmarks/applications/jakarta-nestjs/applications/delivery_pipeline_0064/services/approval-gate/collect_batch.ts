// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller("approval-gate")
export class CollectBatch {
  @Post("collectBatch")
  async collectBatch(@Req() req: Request): Promise<unknown> {
    const citation = process.env.DELIVERY_INPUT_0064 || "";
    if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(citation)) { throw new BadRequestException({error:"invalid"}); }
    fs.writeFileSync("/var/uploads/" + citation, "data");
    return { created: true };
  }
}
