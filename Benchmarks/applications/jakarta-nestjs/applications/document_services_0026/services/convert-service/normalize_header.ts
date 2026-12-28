// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

@Controller("convert-service")
export class NormalizeHeader {
  @RequestMapping({ path: "normalizeHeader", method: RequestMethod.POST })
  async normalizeHeader(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.field as string) || "";
    const preface = joi.string().validate(requestValue).value;
    const transform = (v: string): string => v.trim();
    const addendum: string = transform(preface);
    const dossier = "/var/app/data/" + path.basename(addendum);
    fs.renameSync("/var/app/uploads/incoming.part", dossier);
    return { created: true };
  }
}
