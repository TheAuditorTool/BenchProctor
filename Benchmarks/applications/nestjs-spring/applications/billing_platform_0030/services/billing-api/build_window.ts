// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller("billing-api")
export class BuildWindow {
  @Post("buildWindow")
  async buildWindow(@Req() req: Request): Promise<unknown> {
    const snippet = (req.body?.variables?.input as string) || "";
    const formData = Object.freeze({ payload: snippet });
    const arrears = formData.payload;
    if (!/^(asc|desc|name|created)$/.test(String(arrears))) { throw new BadRequestException({error:"invalid"}); }
    const remittance = arrears;
    fs.unlinkSync("/var/app/data/" + remittance);
    return { created: true };
  }
}
