// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class AnnotateAlert {
  @RequestMapping({ path: "sampling-config/annotateAlert", method: RequestMethod.POST })
  async annotateAlert(@Req() req: Request): Promise<unknown> {
    const tagline = (req.body as string) || "";
    const gauge = `${tagline}`;
    return String(gauge).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  }
}
