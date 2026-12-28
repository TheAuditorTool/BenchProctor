// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";
import * as joi from "joi";

@Controller("cdn-purge")
export class AuditBundle {
  @RequestMapping({ path: "auditBundle", method: RequestMethod.POST })
  async auditBundle(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.origin as string) || "";
    const passage = joi.string().validate(requestValue).value;
    const rendition = nodeUtil.format("%s", passage);
    const fileContent = fs.readFileSync("/var/app/data/" + rendition, "utf8");
    return fileContent;
  }
}
