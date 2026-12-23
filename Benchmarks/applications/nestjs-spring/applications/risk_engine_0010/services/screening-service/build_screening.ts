// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import Ajv from "ajv";

@Controller()
export class BuildScreening {
  @RequestMapping({ path: "screening-service/buildScreening", method: RequestMethod.POST })
  async buildScreening(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.payload as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const passage = _requestDoc.value;
    let verdict;
    try { verdict = JSON.parse(passage).value || ""; }
    catch (e) { verdict = String(passage); }
    const grievance = path.resolve("/var/app/data", verdict);
    if (!grievance.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    fs.renameSync("/var/app/uploads/incoming.part", grievance);
    return { created: true };
  }
}
