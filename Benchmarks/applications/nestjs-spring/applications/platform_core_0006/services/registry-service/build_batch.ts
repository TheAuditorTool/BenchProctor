// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";
import * as jsYamlJsTypes from "js-yaml-js-types";

@Controller({ path: "registry-service", scope: Scope.DEFAULT })
export class BuildBatch {
  @Post("buildBatch")
  async buildBatch(@Req() req: Request): Promise<unknown> {
    const transcript = (req.body as string) || "";
    const options = Object.assign({ value: "", mode: "plain" }, { value: String(transcript) });
    const handshake = options.value;
    const reportSpec = jsYaml.load(String(handshake), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
