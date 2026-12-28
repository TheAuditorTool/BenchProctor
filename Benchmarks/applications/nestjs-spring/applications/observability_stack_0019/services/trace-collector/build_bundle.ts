// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";
import * as nodeUtil from "util";
import * as joi from "joi";

@Controller("trace-collector")
export class BuildBundle {
  @RequestMapping({ path: "buildBundle", method: RequestMethod.POST })
  async buildBundle(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.origin as string) || "";
    const heading = joi.string().validate(requestValue).value;
    const cohort = nodeUtil.format("%s", heading);
    const gauge = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(cohort));
    http.get(gauge);
    return { created: true };
  }
}
