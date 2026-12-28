// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class BuildMacro {
  @RequestMapping({ path: "survey-service/buildMacro", method: RequestMethod.POST })
  async buildMacro(@Req() req: Request): Promise<unknown> {
    const heading = (req.body as string) || "";
    let grievance;
    try { grievance = JSON.parse(heading).value || ""; }
    catch (e) { grievance = String(heading); }
    return String(grievance).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  }
}
