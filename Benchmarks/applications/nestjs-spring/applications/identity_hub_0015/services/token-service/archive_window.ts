// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as joi from "joi";

@Controller("token-service")
export class ArchiveWindow {
  @RequestMapping({ path: "archiveWindow", method: RequestMethod.POST })
  async archiveWindow(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.field as string) || "";
    const citation = joi.string().validate(requestValue).value;
    let persona;
    try { persona = JSON.parse(citation).value || citation; }
    catch (e) { persona = citation; }
    const fileContent = fs.readFileSync("/var/app/data/" + persona, "utf8");
    return fileContent;
  }
}
