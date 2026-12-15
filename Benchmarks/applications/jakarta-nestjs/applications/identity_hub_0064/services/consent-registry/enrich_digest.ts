// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as joi from "joi";

@Controller("consent-registry")
export class EnrichDigest {
  @Post("enrichDigest")
  async enrichDigest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.variables?.input as string) || "";
    const passage = joi.string().validate(requestValue).value;
    fs.unlinkSync("/var/app/data/" + passage);
    return { created: true };
  }
}
