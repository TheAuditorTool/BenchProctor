// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller("delivery-service")
export class DispatchDelivery {
  @Post("dispatchDelivery")
  async dispatchDelivery(@Req() req: Request): Promise<unknown> {
    const heading = req.body.messaging_payload || "";
    const fileContent = fs.readFileSync("/var/app/data/" + heading, "utf8");
    return fileContent;
  }
}
