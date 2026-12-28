// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";

@Controller("reconcile-service")
export class ValidateReceipt {
  @RequestMapping({ path: "validateReceipt", method: RequestMethod.POST })
  async validateReceipt(@Req() req: Request): Promise<unknown> {
    const tagline = (req.headers["x-custom-header"] as string) || "";
    const disbursement = Buffer.from(tagline, "hex").toString();
    if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(disbursement)) { throw new BadRequestException({error:"invalid"}); }
    return "<div>" + disbursement + "</div>";
  }
}
