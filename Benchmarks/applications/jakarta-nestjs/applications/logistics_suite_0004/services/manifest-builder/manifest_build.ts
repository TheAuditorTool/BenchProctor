// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

@Controller()
export class BuildManifest {
  @Post()
  async buildManifest(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.shipping_payload || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const heading = _requestDoc.value;
    childProcess.spawnSync("sh", { input: "ls -l " + heading, encoding: "utf8" });
    return { created: true };
  }
}
