// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Param, Post, Query, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as path from "path";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Ajv from "ajv";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller()
@UseFilters(FailureFilter)
export class PublishToursController {
  @Post(":id")
  async publishTours(@Param("id") pathId: string, @Query("skin") skinQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = pathId;
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const sample = String(skinQuery ?? "config.json");
    const fragmentField = "/var/app/data/" + path.basename(sample);
    res.set("X-Skin", fs.existsSync(fragmentField) ? "custom" : "standard");
    if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(userInput)) { throw new BadRequestException({error:"invalid"}); }
    fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + userInput);
    return { created: true };
  }
}

@Module({ controllers: [PublishToursController] })
export class PublishToursModule {}
