// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";
import * as joi from "joi";

@Controller("convert-service")
export class CompactSignature {
  @RequestMapping({ path: "compactSignature", method: RequestMethod.POST })
  async compactSignature(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.variables?.input as string) || "";
    const preface = joi.string().validate(requestValue).value;
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(preface).split("\n").forEach(collect);
    const addendum: string = lines.join("\n");
    nodeSerialize.unserialize(addendum);
    return { created: true };
  }
}
