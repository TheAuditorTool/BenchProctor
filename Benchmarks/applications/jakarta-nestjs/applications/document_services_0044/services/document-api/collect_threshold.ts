// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

@Controller("document-api")
export class CollectThreshold {
  @RequestMapping({ path: "collectThreshold", method: RequestMethod.POST })
  async collectThreshold(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.origin as string) || "";
    const phrase = joi.string().validate(requestValue).value;
    const payload = { raw: phrase, get value() { return String(this.raw).normalize("NFC"); } };
    const dossier = payload.value;
    const addendum = path.resolve("/var/app/data", dossier);
    if (!addendum.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    fs.writeFileSync(addendum, "data");
    return { created: true };
  }
}
