// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("billing-api")
export class FetchDigest {
  @Post("fetchDigest")
  async fetchDigest(@Req() req: Request): Promise<unknown> {
    const snippet = (req.body.payload as string) || "";
    function normalize(value: string): string { return value.normalize("NFC"); }
    const arrears: string = normalize(snippet);
    if (!/^(asc|desc|name|created)$/.test(String(arrears))) { throw new BadRequestException({error:"invalid"}); }
    const remittance = arrears;
    childProcess.execSync("echo " + remittance);
    return { created: true };
  }
}
