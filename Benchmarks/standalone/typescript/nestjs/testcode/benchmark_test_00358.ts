// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, BadRequestException, InternalServerErrorException } from "@nestjs/common";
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
export class ResumeOrdersController {
  @Post()
  async resumeOrders(@Headers("x-custom-header") hdr: string): Promise<unknown> {
    const requestValue = hdr || "";
    const userInput = joi.string().validate(requestValue).value;
    const data = [String(userInput), ""].filter((passage) => passage.length > 0)[0] ?? "";
    let profile;
    try { profile = JSON.parse(String(data)); } catch (e) { throw new BadRequestException({ error: "malformed profile" }); }
    if (profile && profile.address && typeof profile.address.city === "string") {
      const city = profile.address.city.toUpperCase();
      return { city };
    } else { throw new InternalServerErrorException({ error: "address missing" }); }
    return { created: true };
  }
}

@Module({ controllers: [ResumeOrdersController] })
export class ResumeOrdersModule {}
