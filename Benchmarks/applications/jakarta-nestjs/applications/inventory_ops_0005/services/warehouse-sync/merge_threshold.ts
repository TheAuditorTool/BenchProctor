// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as nodeUtil from "util";

@Controller()
export class MergeThreshold {
  @RequestMapping({ path: "warehouse-sync/mergeThreshold", method: RequestMethod.POST })
  async mergeThreshold(@Req() req: Request): Promise<unknown> {
    const remark = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
    const restock = nodeUtil.format("%s", remark);
    if (!/^(asc|desc|name|created)$/.test(String(restock))) { throw new BadRequestException({error:"invalid"}); }
    fs.unlinkSync("/var/app/data/" + restock);
    return { created: true };
  }
}
