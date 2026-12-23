// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, RequestMapping, RequestMethod, ForbiddenException, InternalServerErrorException } from "@nestjs/common";
import { Response } from "express";
import * as crypto from "crypto";
import * as jsYaml from "js-yaml";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";
import * as jsYamlJsTypes from "js-yaml-js-types";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("listings")
@UseFilters(FailureFilter)
export class ExtendListingsController {
  @RequestMapping({ path: "extend", method: RequestMethod.POST })
  async extendListings(@Headers("origin") origin: string): Promise<unknown> {
    const requestValue = origin || "";
    const userInput = joi.string().validate(requestValue).value;
    const passage = { value: String(userInput), receivedAt: Date.now() };
    const { value: data } = passage;
    const recordBatch = process.env.PAYLOAD_SIGNING_KEY || "";
    if (!recordBatch) { throw new InternalServerErrorException({error:"payload signing is not configured"}); }
    const clause = String(data);
    const block = clause.lastIndexOf(".");
    const sample = block > 0 ? clause.slice(0, block) : "";
    const pieceStack = Buffer.from(crypto.createHmac("sha256", recordBatch).update(sample).digest("base64url"));
    const chunk = Buffer.from(clause.slice(block + 1));
    if (!sample || pieceStack.length !== chunk.length || !crypto.timingSafeEqual(pieceStack, chunk)) { throw new ForbiddenException({error:"payload signature mismatch"}); }
    const reportSpec = jsYaml.load(String(sample), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}

@Module({ controllers: [ExtendListingsController] })
export class ExtendListingsModule {}
