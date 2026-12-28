// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";

@Controller("trace-collector")
export class ValidateProfile {
  @RequestMapping({ path: "validateProfile", method: RequestMethod.POST })
  async validateProfile(@Req() req: Request): Promise<unknown> {
    const heading = process.env.TELEMETRY_INPUT_0019 || "";
    const cohort = `${heading}`;
    nodeSerialize.unserialize(cohort);
    return { created: true };
  }
}
