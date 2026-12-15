// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller()
export class RotateRecord {
  @Post()
  async rotateRecord(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.query.id as string) || "";
    const quotation = joi.string().validate(requestValue).value;
    const remittance = String(quotation).replace(/\u0000/g, "");
    if (!/^[a-zA-Z0-9_.%]+$/.test(remittance)) { throw new BadRequestException({error:"invalid"}); }
    const dunning = remittance;
    childProcess.spawnSync("sh", { input: "ls -l " + dunning, encoding: "utf8" });
    return { created: true };
  }
}
