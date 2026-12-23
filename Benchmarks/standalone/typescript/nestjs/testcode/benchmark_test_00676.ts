// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, RequestMapping, RequestMethod, BadRequestException, InternalServerErrorException } from "@nestjs/common";
import { Response } from "express";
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
export class CreateQuotesController {
  @RequestMapping({ path: "quotes/create", method: RequestMethod.POST })
  async createQuotes(@Headers("x-custom-header") hdr: string): Promise<unknown> {
    const requestValue = hdr || "";
    const userInput = joi.string().validate(requestValue).value;
    const column = String(userInput);
    let data;
    switch (column.startsWith('{') ? 'json' : 'text') {
      case 'json': data = column.normalize('NFC'); break;
      default: data = column; break;
    }
    let profile;
    try { profile = JSON.parse(String(data)); } catch (e) { throw new BadRequestException({ error: "malformed profile" }); }
    if (!profile || !profile.address || typeof profile.address.city !== "string") { throw new InternalServerErrorException({ error: "address missing" }); }
    const city = profile.address.city.toUpperCase();
    return { city };
  }
}
