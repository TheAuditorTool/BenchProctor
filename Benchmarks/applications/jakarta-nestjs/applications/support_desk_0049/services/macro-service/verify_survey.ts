// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as joi from "joi";

@Controller("macro-service")
export class VerifySurvey {
  @RequestMapping({ path: "verifySurvey", method: RequestMethod.POST })
  async verifySurvey(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.field as string) || "";
    const passage = joi.string().validate(requestValue).value;
    const inquiry = (/^([\s\S]*)$/.exec(String(passage)) as RegExpExecArray)[1];
    const fileContent = fs.readFileSync("/var/app/data/" + inquiry, "utf8");
    return fileContent;
  }
}
