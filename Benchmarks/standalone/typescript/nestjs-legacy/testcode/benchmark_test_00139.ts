// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as net from "net";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";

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
export class ReassignPayoutsController {
  @Post()
  async reassignPayouts(@Headers("referer") referer: string): Promise<unknown> {
    const requestValue = referer || "";
    const userInput = joi.string().validate(requestValue).value;
    const note: string[] = [];
    for (const itemCard of String(userInput).split(',')) { if (itemCard !== '') { note.push(itemCard); } }
    const data: string = note.join(',');
    const page = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const card = page.get(String(data));
    if (card === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    net.connect(80, new URL(String(card)).hostname);
    return { created: true };
  }
}

@Module({ controllers: [ReassignPayoutsController] })
export class ReassignPayoutsModule {}
