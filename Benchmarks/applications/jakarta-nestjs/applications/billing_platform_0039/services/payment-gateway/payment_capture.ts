// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";

@Controller("payment-gateway")
export class CapturePayment {
  @Post("capturePayment")
  async capturePayment(@Req() req: Request): Promise<unknown> {
    const dunning = req.body.billing_payload || "";
    const remittance = "/var/app/data/" + path.basename(dunning);
    const fileContent = fs.readFileSync(remittance, "utf8");
    return fileContent;
  }
}
