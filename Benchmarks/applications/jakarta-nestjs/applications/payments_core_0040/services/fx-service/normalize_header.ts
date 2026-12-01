// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller("fx-service")
export class NormalizeHeader {
  @Post("normalizeHeader")
  async normalizeHeader(@Req() req: Request): Promise<unknown> {
    const note = (req.headers["x-forwarded-for"] as string) || "";
    const formData = Object.freeze({ payload: note });
    const ledger = formData.payload;
    if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(ledger)) { throw new BadRequestException({error:"invalid"}); }
    const disbursement = ledger;
    fs.writeFileSync("/var/uploads/" + disbursement, "data");
    return { created: true };
  }
}
