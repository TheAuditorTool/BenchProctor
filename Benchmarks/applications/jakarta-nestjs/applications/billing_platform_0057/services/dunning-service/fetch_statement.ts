// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller("dunning-service")
export class FetchStatement {
  @Post("fetchStatement")
  async fetchStatement(@Req() req: Request): Promise<unknown> {
    const caption = (req.body.multipart_field as string) || "";
    const remittance = String(caption).replace(/\u0000/g, "");
    if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(remittance)) { throw new BadRequestException({error:"invalid"}); }
    const dunning = remittance;
    const fileContent = fs.readFileSync("/var/app/data/" + dunning, "utf8");
    return fileContent;
  }
}
