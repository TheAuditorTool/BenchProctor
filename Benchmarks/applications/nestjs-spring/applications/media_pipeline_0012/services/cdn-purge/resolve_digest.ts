// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as joi from "joi";

@Controller("cdn-purge")
export class ResolveDigest {
  @RequestMapping({ path: "resolveDigest", method: RequestMethod.POST })
  async resolveDigest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.origin as string) || "";
    const passage = joi.string().validate(requestValue).value;
    const rendition = `${passage}`;
    if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(rendition)) { throw new BadRequestException({error:"invalid"}); }
    const fileContent = fs.readFileSync("/var/app/data/" + rendition, "utf8");
    return fileContent;
  }
}
