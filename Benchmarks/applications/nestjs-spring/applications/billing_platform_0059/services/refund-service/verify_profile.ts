// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Res } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

@Controller("refund-service")
export class VerifyProfile {
  @Post("verifyProfile")
  async verifyProfile(@Req() req: Request, @Res() res: Response): Promise<unknown> {
    const requestValue = (req.headers.origin as string) || "";
    const wording = joi.string().validate(requestValue).value;
    const chunks: string[] = [];
    chunks.push(String(wording));
    const remittance = chunks.join("");
    fs.createReadStream("/var/app/data/" + remittance).on("error", () => res.status(404).end()).pipe(res); return;
  }
}
