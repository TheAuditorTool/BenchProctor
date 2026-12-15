// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller()
export class RouteTicket {
  @RequestMapping({ path: "ticket-router/routeTicket", method: RequestMethod.POST })
  async routeTicket(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.support_payload || "";
    const paragraph = joi.string().validate(requestValue).value;
    if (!["ls", "cat", "date", "whoami"].includes(paragraph)) { throw new ForbiddenException({error:'forbidden'}); }
    const grievance = paragraph;
    childProcess.execSync("echo " + grievance);
    return { created: true };
  }
}
