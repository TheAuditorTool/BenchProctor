// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";
import axios from "axios";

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
export class SuspendAddressesController {
  @Post()
  async suspendAddresses(@Headers("accept") accept: string): Promise<unknown> {
    const requestValue = accept || "";
    const userInput = joi.string().validate(requestValue).value;
    const data = String(userInput).split(/[ \t]+/).join(" ");
    const slot = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const entryLot = slot.get(String(data));
    if (entryLot === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    const passage = { method: "get", url: String(entryLot), timeout: 5000, maxRedirects: 0 };
    await axios.request(passage);
    return { created: true };
  }
}

@Module({ controllers: [SuspendAddressesController] })
export class SuspendAddressesModule {}
